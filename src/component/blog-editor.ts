import { EDITOR_STYLES } from './styles';
import { EditorEngine } from '../core/editor-engine';
import { renderToolbar } from './toolbar';
import { SlashMenuManager } from './slash-menu';
import { LinkEditorManager } from './link-editor';
import { ImagePanelManager } from './image-panel';
import { renderSidebar } from './sidebar';
import { renderTopBar } from './top-bar';
import { renderStatusBar } from './status-bar';
import type {
  EditorState,
  EditorAdapter,
  EditorConfig,
  PostDocument,
  PostStatus,
  ViewMode,
} from '../core/types';
import {
  createDefaultEditorState,
  slugify,
  computeWordCount,
  computeCharCount,
  computeReadingTime,
} from '../core/types';
import { MemoryAdapter } from '../adapters/memory';

const GOOGLE_FONTS_URL =
  'https://fonts.googleapis.com/css2?family=DM+Sans:ital,wght@0,400;0,500;0,600;0,700;1,400&family=EB+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Instrument+Serif:ital@0;1&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Lora:ital,wght@0,400;0,600;0,700;1,400&family=Merriweather:ital,wght@0,400;0,700;1,400&family=Open+Sans:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=Roboto:wght@400;500;700&family=Source+Code+Pro:wght@400;500;600&display=swap';

export class BlogEditorElement extends HTMLElement {
  static get observedAttributes(): string[] {
    return ['theme', 'autosave', 'placeholder', 'readonly'];
  }

  private shadow: ShadowRoot;
  private engine!: EditorEngine;
  private state!: EditorState;
  private adapter: EditorAdapter;
  private autosaveTimer: ReturnType<typeof setTimeout> | null = null;
  private autosaveMs = 0;
  private editorContentEl: HTMLDivElement | null = null;
  private htmlTextarea: HTMLTextAreaElement | null = null;
  private slashMenu!: SlashMenuManager;
  private linkEditor!: LinkEditorManager;
  private imagePanel!: ImagePanelManager;
  private fileInput: HTMLInputElement | null = null;
  private featuredFileInput: HTMLInputElement | null = null;
  private renderScheduled = false;

  constructor() {
    super();
    this.shadow = this.attachShadow({ mode: 'open' });
    this.adapter = new MemoryAdapter();
  }

  connectedCallback(): void {
    this.injectGoogleFonts();

    const config: EditorConfig = {
      theme: (this.getAttribute('theme') as 'dark' | 'light') || 'dark',
      autosave: parseInt(this.getAttribute('autosave') || '0', 10),
      placeholder: this.getAttribute('placeholder') || 'Start writing, or type / for commands...',
      readonly: this.hasAttribute('readonly'),
    };

    this.autosaveMs = config.autosave ?? 0;
    this.state = createDefaultEditorState(config);

    this.buildShell(config);

    this.engine = new EditorEngine(this.shadow);
    this.slashMenu = new SlashMenuManager(this.shadow, this.engine, () => this.triggerImageUpload());
    this.linkEditor = new LinkEditorManager(this.shadow, this.engine);
    this.imagePanel = new ImagePanelManager(this.shadow, this.engine);

    if (this.editorContentEl) {
      this.engine.attach(this.editorContentEl);
    }

    this.engine.onLinkTrigger = () => {
      const sel = this.getSelection();
      if (!sel || sel.rangeCount === 0) return;
      const range = sel.getRangeAt(0);
      const rect = range.getBoundingClientRect();
      const bodyRect = this.shadow.querySelector('.editor-body')?.getBoundingClientRect();
      if (bodyRect) {
        this.linkEditor.open(
          rect.left - bodyRect.left,
          rect.bottom - bodyRect.top + 4,
          this.state.selection.linkUrl
        );
      }
    };

    this.engine.onSlashTrigger = (x: number, y: number) => {
      this.slashMenu.open(x, y);
    };

    this.engine.onSlashClose = () => {
      if (this.slashMenu.getIsOpen()) {
        this.slashMenu.close();
      }
    };

    this.engine.onSave = () => {
      this.save();
    };

    this.engine.onSavePublish = () => {
      this.state.document.status = 'published';
      this.save();
    };

    this.engine.onImageClick = (img: HTMLImageElement) => {
      this.imagePanel.open(img, () => {
        this.scheduleRender();
      });
    };

    this.engine.onChange(() => {
      this.syncContentToState();
      this.scheduleRender();
      this.emitEvent('blog-editor:change', {
        content: this.state.document.content,
        wordCount: this.state.wordCount,
        charCount: this.state.charCount,
      });
      this.scheduleAutosave();
    });

    this.renderAll();

    this.emitEvent('blog-editor:ready', {});
  }

  disconnectedCallback(): void {
    this.engine?.detach();
    if (this.autosaveTimer) clearTimeout(this.autosaveTimer);
  }

  attributeChangedCallback(name: string, _oldVal: string | null, newVal: string | null): void {
    if (!this.state) return;

    switch (name) {
      case 'theme':
        this.setTheme((newVal as 'dark' | 'light') || 'dark');
        break;
      case 'autosave':
        this.autosaveMs = parseInt(newVal || '0', 10);
        break;
      case 'placeholder':
        if (this.editorContentEl) {
          this.editorContentEl.setAttribute('data-placeholder', newVal || '');
        }
        break;
      case 'readonly':
        if (this.editorContentEl) {
          this.editorContentEl.contentEditable = newVal !== null ? 'false' : 'true';
        }
        break;
    }
  }

  // ── Public API ──────────────────────────────────────────

  getContent(): string {
    return this.engine?.getHTML() ?? '';
  }

  setContent(html: string): void {
    this.engine?.setHTML(html);
    this.syncContentToState();
    this.scheduleRender();
  }

  getDocument(): PostDocument {
    return { ...this.state.document };
  }

  setDocument(doc: PostDocument): void {
    this.state.document = { ...doc };
    if (this.editorContentEl && doc.content) {
      this.editorContentEl.innerHTML = doc.content;
    }
    this.syncContentToState();
    this.renderAll();
  }

  setAdapter(adapter: EditorAdapter): void {
    this.adapter = adapter;
  }

  async save(): Promise<PostDocument> {
    this.state.document.content = this.engine?.getHTML() ?? '';
    this.state.document.updatedAt = new Date();
    this.state.saveState = 'saving';
    this.scheduleRender();

    try {
      const saved = await this.adapter.savePost(this.state.document);
      this.state.document = saved;
      this.state.saveState = 'saved';
      this.state.lastSaved = new Date();
      this.emitEvent('blog-editor:save-success', { document: saved });
      this.emitEvent('blog-editor:save', { document: saved });
    } catch (err) {
      this.state.saveState = 'error';
      this.emitEvent('blog-editor:save-error', { error: err });
    }

    this.scheduleRender();
    return this.state.document;
  }

  focus(): void {
    this.engine?.focus();
  }

  setTheme(theme: 'dark' | 'light'): void {
    this.state.theme = theme;
    this.setAttribute('theme', theme);
    this.emitEvent('blog-editor:theme-change', { theme });
    this.scheduleRender();
  }

  // ── Internal ────────────────────────────────────────────

  private buildShell(config: EditorConfig): void {
    const style = document.createElement('style');
    style.textContent = EDITOR_STYLES;
    this.shadow.appendChild(style);

    const shell = document.createElement('div');
    shell.className = 'editor-shell';
    this.shadow.appendChild(shell);

    // Editor body
    const body = document.createElement('div');
    body.className = 'editor-body';
    shell.appendChild(body);

    // Visual pane
    const visualPane = document.createElement('div');
    visualPane.className = 'editor-pane visual';
    body.appendChild(visualPane);

    const content = document.createElement('div');
    content.className = 'editor-content';
    content.contentEditable = config.readonly ? 'false' : 'true';
    content.setAttribute('spellcheck', 'true');
    content.setAttribute('data-placeholder', config.placeholder || 'Start writing, or type / for commands...');
    visualPane.appendChild(content);
    this.editorContentEl = content;

    // Code pane (hidden by default)
    const codePane = document.createElement('div');
    codePane.className = 'editor-pane code hidden';
    body.appendChild(codePane);

    const textarea = document.createElement('textarea');
    textarea.className = 'code-view';
    textarea.spellcheck = false;
    codePane.appendChild(textarea);
    this.htmlTextarea = textarea;

    textarea.addEventListener('input', () => {
      if (this.state.viewMode === 'html' || this.state.viewMode === 'split') {
        this.engine?.setHTML(textarea.value);
      }
    });

    // Hidden file inputs
    this.fileInput = document.createElement('input');
    this.fileInput.type = 'file';
    this.fileInput.accept = 'image/*';
    this.fileInput.style.display = 'none';
    shell.appendChild(this.fileInput);

    this.fileInput.addEventListener('change', () => {
      const file = this.fileInput?.files?.[0];
      if (!file) return;
      this.handleImageFile(file);
      this.fileInput!.value = '';
    });

    this.featuredFileInput = document.createElement('input');
    this.featuredFileInput.type = 'file';
    this.featuredFileInput.accept = 'image/*';
    this.featuredFileInput.style.display = 'none';
    shell.appendChild(this.featuredFileInput);

    this.featuredFileInput.addEventListener('change', () => {
      const file = this.featuredFileInput?.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        const result = ev.target?.result as string;
        if (result) {
          this.state.document.featuredImage = result;
          this.scheduleRender();
        }
      };
      reader.readAsDataURL(file);
      this.featuredFileInput!.value = '';
    });
  }

  private handleImageFile(file: File): void {
    this.emitEvent('blog-editor:image-upload', { file });

    const reader = new FileReader();
    reader.onload = (ev) => {
      const result = ev.target?.result as string;
      if (result) {
        const img = this.engine.insertImage(result, {
          alt: file.name.replace(/\.[^.]+$/, ''),
        });
        if (img) {
          this.imagePanel.open(img);
        }
      }
    };
    reader.readAsDataURL(file);
  }

  private triggerImageUpload(): void {
    this.fileInput?.click();
  }

  private syncContentToState(): void {
    const html = this.engine?.getHTML() ?? '';
    this.state.document.content = html;
    this.state.wordCount = computeWordCount(html);
    this.state.charCount = computeCharCount(html);
    this.state.readingTime = computeReadingTime(this.state.wordCount);
    this.state.selection = this.engine?.getSelection() ?? this.state.selection;

    if (this.htmlTextarea && (this.state.viewMode === 'html' || this.state.viewMode === 'split')) {
      if (document.activeElement !== this.htmlTextarea && this.shadow.activeElement !== this.htmlTextarea) {
        this.htmlTextarea.value = html;
      }
    }
  }

  private scheduleRender(): void {
    if (this.renderScheduled) return;
    this.renderScheduled = true;
    requestAnimationFrame(() => {
      this.renderScheduled = false;
      this.renderAll();
    });
  }

  private renderAll(): void {
    this.engine?.updateSelectionState();
    this.state.selection = this.engine?.getSelection() ?? this.state.selection;

    renderTopBar(this.shadow, this.state, {
      onTitleChange: (title) => {
        this.state.document.title = title;
        this.state.document.slug = slugify(title);
        this.scheduleRender();
      },
      onStatusChange: (status: PostStatus) => {
        this.state.document.status = status;
        this.scheduleRender();
      },
      onThemeToggle: () => {
        this.setTheme(this.state.theme === 'dark' ? 'light' : 'dark');
      },
      onPreview: () => {
        const w = window.open('', '_blank');
        if (w) {
          w.document.write(`<!DOCTYPE html><html><head><title>${this.state.document.title || 'Preview'}</title>
            <link href="${GOOGLE_FONTS_URL}" rel="stylesheet">
            <style>body{font-family:'Instrument Serif',Georgia,serif;max-width:740px;margin:0 auto;padding:40px;font-size:18px;line-height:1.75;color:#1a1a1a;}h1,h2,h3,h4{font-family:'DM Sans',sans-serif;}pre{background:#f5f5f5;padding:16px;border-radius:8px;overflow-x:auto;font-family:'JetBrains Mono',monospace;font-size:14px;}code{background:#f5f5f5;padding:2px 6px;border-radius:3px;font-family:'JetBrains Mono',monospace;font-size:0.875em;}blockquote{border-left:4px solid #6366f1;padding:0.75em 1.25em;margin:1em 0;font-style:italic;color:#666;}table{width:100%;border-collapse:collapse;}th,td{border:1px solid #e5e7eb;padding:8px 12px;text-align:left;}th{background:#f9fafb;font-weight:600;}img{max-width:100%;height:auto;border-radius:8px;}figure{margin:1.5rem 0;}figcaption{text-align:center;font-size:13px;color:#999;margin-top:8px;font-style:italic;}</style></head><body>${this.state.document.content}</body></html>`);
          w.document.close();
        }
      },
      onToggleSidebar: () => {
        this.state.sidebarOpen = !this.state.sidebarOpen;
        this.scheduleRender();
      },
    });

    renderToolbar(this.shadow, this.state.selection, this.engine, () => this.triggerImageUpload());

    // View mode handling
    this.updateViewPanes();

    renderSidebar(this.shadow, this.state, {
      onClose: () => {
        this.state.sidebarOpen = false;
        this.scheduleRender();
      },
      onUpdateDoc: (updates) => {
        Object.assign(this.state.document, updates);
        this.scheduleRender();
      },
      onAddTag: (tag) => {
        if (!this.state.document.tags.includes(tag)) {
          this.state.document.tags = [...this.state.document.tags, tag];
          this.scheduleRender();
        }
      },
      onRemoveTag: (tag) => {
        this.state.document.tags = this.state.document.tags.filter(t => t !== tag);
        this.scheduleRender();
      },
      onFeaturedImageUpload: () => {
        this.featuredFileInput?.click();
      },
      onRemoveFeaturedImage: () => {
        this.state.document.featuredImage = null;
        this.scheduleRender();
      },
      onTabChange: (tab) => {
        this.state.sidebarTab = tab;
        this.scheduleRender();
      },
    });

    renderStatusBar(this.shadow, this.state, {
      onViewModeChange: (mode: ViewMode) => {
        this.state.viewMode = mode;
        this.syncContentToState();
        this.scheduleRender();
      },
    });
  }

  private updateViewPanes(): void {
    const visualPane = this.shadow.querySelector('.editor-pane.visual') as HTMLElement;
    const codePane = this.shadow.querySelector('.editor-pane.code') as HTMLElement;
    const body = this.shadow.querySelector('.editor-body') as HTMLElement;

    if (!visualPane || !codePane || !body) return;

    const mode = this.state.viewMode;

    visualPane.classList.toggle('hidden', mode === 'html' || mode === 'markdown');
    codePane.classList.toggle('hidden', mode === 'visual');
    body.classList.toggle('split', mode === 'split');

    if (mode === 'html' || mode === 'split') {
      if (this.htmlTextarea) {
        this.htmlTextarea.value = this.engine?.getHTML() ?? '';
        this.htmlTextarea.readOnly = false;
      }
    } else if (mode === 'markdown') {
      if (this.htmlTextarea) {
        this.htmlTextarea.value = this.htmlToMarkdown(this.engine?.getHTML() ?? '');
        this.htmlTextarea.readOnly = true;
      }
    }
  }

  private htmlToMarkdown(html: string): string {
    let md = html;
    md = md.replace(/<h1[^>]*>(.*?)<\/h1>/gi, '# $1\n\n');
    md = md.replace(/<h2[^>]*>(.*?)<\/h2>/gi, '## $1\n\n');
    md = md.replace(/<h3[^>]*>(.*?)<\/h3>/gi, '### $1\n\n');
    md = md.replace(/<h4[^>]*>(.*?)<\/h4>/gi, '#### $1\n\n');
    md = md.replace(/<p[^>]*>(.*?)<\/p>/gi, '$1\n\n');
    md = md.replace(/<strong[^>]*>(.*?)<\/strong>/gi, '**$1**');
    md = md.replace(/<b[^>]*>(.*?)<\/b>/gi, '**$1**');
    md = md.replace(/<em[^>]*>(.*?)<\/em>/gi, '*$1*');
    md = md.replace(/<i[^>]*>(.*?)<\/i>/gi, '*$1*');
    md = md.replace(/<u[^>]*>(.*?)<\/u>/gi, '__$1__');
    md = md.replace(/<s[^>]*>(.*?)<\/s>/gi, '~~$1~~');
    md = md.replace(/<strike[^>]*>(.*?)<\/strike>/gi, '~~$1~~');
    md = md.replace(/<code[^>]*>(.*?)<\/code>/gi, '`$1`');
    md = md.replace(/<a[^>]*href="([^"]*)"[^>]*>(.*?)<\/a>/gi, '[$2]($1)');
    md = md.replace(/<img[^>]*src="([^"]*)"[^>]*alt="([^"]*)"[^>]*\/?>/gi, '![$2]($1)');
    md = md.replace(/<blockquote[^>]*>(.*?)<\/blockquote>/gi, '> $1\n\n');
    md = md.replace(/<hr[^>]*\/?>/gi, '---\n\n');
    md = md.replace(/<br[^>]*\/?>/gi, '\n');
    md = md.replace(/<li[^>]*>(.*?)<\/li>/gi, '- $1\n');
    md = md.replace(/<\/?(ul|ol|li|div|span|figure|figcaption|pre|table|thead|tbody|tr|th|td|mark|sup|sub)[^>]*>/gi, '');
    md = md.replace(/\n{3,}/g, '\n\n');
    return md.trim();
  }

  private scheduleAutosave(): void {
    if (this.autosaveMs <= 0) return;
    if (this.autosaveTimer) clearTimeout(this.autosaveTimer);
    this.autosaveTimer = setTimeout(() => {
      this.save();
    }, this.autosaveMs);
  }

  private injectGoogleFonts(): void {
    if (document.querySelector(`link[href*="fonts.googleapis.com"][data-blog-editor]`)) return;
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = GOOGLE_FONTS_URL;
    link.setAttribute('data-blog-editor', '');
    document.head.appendChild(link);
  }

  private getSelection(): Selection | null {
    const sr = this.shadow as unknown as Record<string, unknown>;
    if (typeof sr.getSelection === 'function') {
      return (sr as unknown as { getSelection(): Selection }).getSelection();
    }
    return document.getSelection();
  }

  private emitEvent(name: string, detail: Record<string, unknown>): void {
    this.dispatchEvent(new CustomEvent(name, {
      detail,
      bubbles: true,
      composed: true,
    }));
  }
}
