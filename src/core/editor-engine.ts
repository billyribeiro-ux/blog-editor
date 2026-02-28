import type { BlockType, SelectionState, TextAlign, ImageSeoData } from './types';
import { createDefaultSelectionState } from './types';
import { HistoryManager } from './history';
import { detectMarkdownShortcut, applyMarkdownBlock } from './markdown-shortcuts';
import { matchKeyboardShortcut, isTabInCodeBlock, handleTabInCode } from './keyboard';

export type EngineChangeCallback = () => void;

export class EditorEngine {
  private editorEl: HTMLDivElement | null = null;
  private shadowRoot: ShadowRoot;
  private history: HistoryManager;
  private isComposing = false;
  private changeCallbacks: EngineChangeCallback[] = [];
  private selectionState: SelectionState = createDefaultSelectionState();

  public onLinkTrigger: (() => void) | null = null;
  public onSlashTrigger: ((x: number, y: number) => void) | null = null;
  public onSlashClose: (() => void) | null = null;
  public onSave: (() => void) | null = null;
  public onSavePublish: (() => void) | null = null;
  public onImageClick: ((img: HTMLImageElement) => void) | null = null;

  constructor(shadowRoot: ShadowRoot) {
    this.shadowRoot = shadowRoot;
    this.history = new HistoryManager();
  }

  attach(el: HTMLDivElement): void {
    this.editorEl = el;
    this.bindEvents();
    this.history.initialize(el.innerHTML);
  }

  detach(): void {
    this.editorEl = null;
    this.changeCallbacks = [];
  }

  onChange(cb: EngineChangeCallback): void {
    this.changeCallbacks.push(cb);
  }

  private emitChange(): void {
    for (const cb of this.changeCallbacks) {
      cb();
    }
  }

  getHTML(): string {
    return this.editorEl?.innerHTML ?? '';
  }

  setHTML(html: string): void {
    if (this.editorEl) {
      this.editorEl.innerHTML = html;
      this.snapshot();
      this.emitChange();
    }
  }

  focus(): void {
    this.editorEl?.focus();
  }

  getSelection(): SelectionState {
    return { ...this.selectionState };
  }

  // ── Selection ──────────────────────────────────────────────────────

  private getSel(): Selection | null {
    const sr = this.shadowRoot as unknown as Record<string, unknown>;
    if (typeof sr.getSelection === 'function') {
      return (sr as unknown as { getSelection(): Selection }).getSelection();
    }
    return document.getSelection();
  }

  private execCmd(cmd: string, value?: string): void {
    document.execCommand(cmd, false, value);
  }

  updateSelectionState(): void {
    const sel = this.getSel();
    if (!sel || sel.rangeCount === 0) {
      this.selectionState = createDefaultSelectionState();
      return;
    }

    const range = sel.getRangeAt(0);
    const node = range.commonAncestorContainer;

    if (this.editorEl && !this.editorEl.contains(node)) {
      return;
    }

    this.selectionState = {
      isBold: document.queryCommandState('bold'),
      isItalic: document.queryCommandState('italic'),
      isUnderline: document.queryCommandState('underline'),
      isStrikethrough: document.queryCommandState('strikethrough'),
      isCode: this.isInlineTag(node, 'CODE'),
      isHighlight: this.isInlineTag(node, 'MARK'),
      isSuperscript: document.queryCommandState('superscript'),
      isSubscript: document.queryCommandState('subscript'),
      isLink: this.isInsideTag(node, 'A'),
      linkUrl: this.getLinkUrl(node),
      blockType: this.detectBlockType(node),
      textAlign: this.detectTextAlign(node),
      hasSelection: !sel.isCollapsed,
    };
  }

  private isInlineTag(node: Node, tag: string): boolean {
    let current: Node | null = node;
    while (current && current !== this.editorEl) {
      if (current instanceof HTMLElement && current.tagName === tag) return true;
      current = current.parentNode;
    }
    return false;
  }

  private isInsideTag(node: Node, tag: string): boolean {
    let current: Node | null = node;
    while (current && current !== this.editorEl) {
      if (current instanceof HTMLElement && current.tagName === tag) return true;
      current = current.parentNode;
    }
    return false;
  }

  private getLinkUrl(node: Node): string | null {
    let current: Node | null = node;
    while (current && current !== this.editorEl) {
      if (current instanceof HTMLAnchorElement) return current.href;
      current = current.parentNode;
    }
    return null;
  }

  private detectBlockType(node: Node): BlockType {
    let current: Node | null = node;
    while (current && current !== this.editorEl) {
      if (current instanceof HTMLElement) {
        const tag = current.tagName;
        switch (tag) {
          case 'H1': return 'h1';
          case 'H2': return 'h2';
          case 'H3': return 'h3';
          case 'H4': return 'h4';
          case 'BLOCKQUOTE': return 'blockquote';
          case 'PRE': return 'code';
          case 'UL': return 'ul';
          case 'OL': return 'ol';
          case 'HR': return 'hr';
        }
        if (current.classList.contains('callout-info')) return 'callout-info';
        if (current.classList.contains('callout-warning')) return 'callout-warning';
        if (current.classList.contains('callout-success')) return 'callout-success';
      }
      current = current.parentNode;
    }
    return 'paragraph';
  }

  private detectTextAlign(node: Node): TextAlign {
    let current: Node | null = node;
    while (current && current !== this.editorEl) {
      if (current instanceof HTMLElement) {
        const align = current.style.textAlign;
        if (align === 'center' || align === 'right' || align === 'justify') return align;
        const computed = window.getComputedStyle(current).textAlign;
        if (computed === 'center') return 'center';
        if (computed === 'right' || computed === 'end') return 'right';
        if (computed === 'justify') return 'justify';
      }
      current = current.parentNode;
    }
    return 'left';
  }

  // ── Inline Formatting ──────────────────────────────────────────────

  bold(): void {
    this.execCmd('bold');
    this.snapshot();
    this.emitChange();
  }

  italic(): void {
    this.execCmd('italic');
    this.snapshot();
    this.emitChange();
  }

  underline(): void {
    this.execCmd('underline');
    this.snapshot();
    this.emitChange();
  }

  strikethrough(): void {
    this.execCmd('strikethrough');
    this.snapshot();
    this.emitChange();
  }

  superscript(): void {
    this.execCmd('superscript');
    this.snapshot();
    this.emitChange();
  }

  subscript(): void {
    this.execCmd('subscript');
    this.snapshot();
    this.emitChange();
  }

  inlineCode(): void {
    const sel = this.getSel();
    if (!sel || sel.rangeCount === 0) return;
    const range = sel.getRangeAt(0);

    if (this.selectionState.isCode) {
      const codeEl = this.findParentTag(range.commonAncestorContainer, 'CODE');
      if (codeEl && codeEl.parentNode) {
        const textNode = document.createTextNode(codeEl.textContent || '');
        codeEl.parentNode.replaceChild(textNode, codeEl);
        const newRange = document.createRange();
        newRange.selectNodeContents(textNode);
        sel.removeAllRanges();
        sel.addRange(newRange);
      }
    } else if (!sel.isCollapsed) {
      const code = document.createElement('code');
      try {
        range.surroundContents(code);
      } catch {
        const fragment = range.extractContents();
        code.appendChild(fragment);
        range.insertNode(code);
      }
      const newRange = document.createRange();
      newRange.selectNodeContents(code);
      sel.removeAllRanges();
      sel.addRange(newRange);
    }
    this.snapshot();
    this.emitChange();
  }

  highlight(): void {
    const sel = this.getSel();
    if (!sel || sel.rangeCount === 0) return;
    const range = sel.getRangeAt(0);

    if (this.selectionState.isHighlight) {
      const markEl = this.findParentTag(range.commonAncestorContainer, 'MARK');
      if (markEl && markEl.parentNode) {
        const textNode = document.createTextNode(markEl.textContent || '');
        markEl.parentNode.replaceChild(textNode, markEl);
        const newRange = document.createRange();
        newRange.selectNodeContents(textNode);
        sel.removeAllRanges();
        sel.addRange(newRange);
      }
    } else if (!sel.isCollapsed) {
      const mark = document.createElement('mark');
      try {
        range.surroundContents(mark);
      } catch {
        const fragment = range.extractContents();
        mark.appendChild(fragment);
        range.insertNode(mark);
      }
      const newRange = document.createRange();
      newRange.selectNodeContents(mark);
      sel.removeAllRanges();
      sel.addRange(newRange);
    }
    this.snapshot();
    this.emitChange();
  }

  private findParentTag(node: Node, tag: string): HTMLElement | null {
    let current: Node | null = node;
    while (current && current !== this.editorEl) {
      if (current instanceof HTMLElement && current.tagName === tag) return current;
      current = current.parentNode;
    }
    return null;
  }

  // ── Link ───────────────────────────────────────────────────────────

  link(url: string): void {
    const sel = this.getSel();
    if (!sel || sel.rangeCount === 0) return;

    if (sel.isCollapsed) {
      const a = document.createElement('a');
      a.href = url;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.textContent = url;
      const range = sel.getRangeAt(0);
      range.insertNode(a);
      const newRange = document.createRange();
      newRange.setStartAfter(a);
      newRange.collapse(true);
      sel.removeAllRanges();
      sel.addRange(newRange);
    } else {
      this.execCmd('createLink', url);
      const range = sel.getRangeAt(0);
      const container = range.commonAncestorContainer;
      const links = container instanceof HTMLElement
        ? container.querySelectorAll('a[href]')
        : (container.parentElement?.querySelectorAll('a[href]') ?? []);
      links.forEach(link => {
        const anchor = link as HTMLAnchorElement;
        if (anchor.href === url || anchor.getAttribute('href') === url) {
          anchor.target = '_blank';
          anchor.rel = 'noopener noreferrer';
        }
      });
    }
    this.snapshot();
    this.emitChange();
  }

  unlink(): void {
    this.execCmd('unlink');
    this.snapshot();
    this.emitChange();
  }

  // ── Text Color & Font ─────────────────────────────────────────────

  textColor(color: string): void {
    this.execCmd('foreColor', color);
    this.snapshot();
    this.emitChange();
  }

  bgColor(color: string): void {
    this.execCmd('hiliteColor', color);
    this.snapshot();
    this.emitChange();
  }

  fontFamily(value: string): void {
    this.execCmd('fontName', value);
    this.snapshot();
    this.emitChange();
  }

  fontSize(value: string): void {
    this.execCmd('fontSize', value);
    this.snapshot();
    this.emitChange();
  }

  clearFormat(): void {
    this.execCmd('removeFormat');
    this.snapshot();
    this.emitChange();
  }

  // ── Alignment ──────────────────────────────────────────────────────

  setAlign(align: TextAlign): void {
    switch (align) {
      case 'left': this.execCmd('justifyLeft'); break;
      case 'center': this.execCmd('justifyCenter'); break;
      case 'right': this.execCmd('justifyRight'); break;
      case 'justify': this.execCmd('justifyFull'); break;
    }
    this.snapshot();
    this.emitChange();
  }

  indent(): void {
    this.execCmd('indent');
    this.snapshot();
    this.emitChange();
  }

  outdent(): void {
    this.execCmd('outdent');
    this.snapshot();
    this.emitChange();
  }

  // ── Block Commands ─────────────────────────────────────────────────

  setBlockType(type: BlockType): void {
    switch (type) {
      case 'paragraph': this.execCmd('formatBlock', 'P'); break;
      case 'h1': this.execCmd('formatBlock', 'H1'); break;
      case 'h2': this.execCmd('formatBlock', 'H2'); break;
      case 'h3': this.execCmd('formatBlock', 'H3'); break;
      case 'h4': this.execCmd('formatBlock', 'H4'); break;
      case 'blockquote': this.execCmd('formatBlock', 'BLOCKQUOTE'); break;
      case 'ul': this.execCmd('insertUnorderedList'); break;
      case 'ol': this.execCmd('insertOrderedList'); break;
      case 'hr': this.insertHR(); return;
      case 'code': this.insertCodeBlock(); return;
      case 'callout-info':
      case 'callout-warning':
      case 'callout-success':
        this.insertCallout(type);
        return;
    }
    this.snapshot();
    this.emitChange();
  }

  insertHR(): void {
    const sel = this.getSel();
    if (!sel || sel.rangeCount === 0) return;

    const range = sel.getRangeAt(0);
    const hr = document.createElement('hr');
    const p = document.createElement('p');
    p.innerHTML = '<br>';

    range.deleteContents();
    range.insertNode(p);
    range.insertNode(hr);

    const newRange = document.createRange();
    newRange.setStart(p, 0);
    newRange.collapse(true);
    sel.removeAllRanges();
    sel.addRange(newRange);

    this.snapshot();
    this.emitChange();
  }

  insertCodeBlock(): void {
    const sel = this.getSel();
    if (!sel || sel.rangeCount === 0) return;

    const range = sel.getRangeAt(0);
    const pre = document.createElement('pre');
    const code = document.createElement('code');

    const selectedText = range.toString();
    code.textContent = selectedText || '\n';
    pre.appendChild(code);

    this.insertBlock(pre, range);
    this.placeCaret(code, 0);
    this.snapshot();
    this.emitChange();
  }

  insertCallout(type: string): void {
    const sel = this.getSel();
    if (!sel || sel.rangeCount === 0) return;

    const variant = type.replace('callout-', '');
    const emojis: Record<string, string> = { info: 'ℹ️', warning: '⚠️', success: '✅' };
    const callout = document.createElement('div');
    callout.className = `callout callout-${variant}`;
    callout.innerHTML = `<span>${emojis[variant] || 'ℹ️'}</span><span contenteditable="true">Type your message here</span>`;

    this.insertBlock(callout, sel.getRangeAt(0));
    this.snapshot();
    this.emitChange();
  }

  insertTable(rows = 3, cols = 3): void {
    const sel = this.getSel();
    if (!sel || sel.rangeCount === 0) return;

    const table = document.createElement('table');
    const thead = document.createElement('thead');
    const headerRow = document.createElement('tr');

    for (let c = 0; c < cols; c++) {
      const th = document.createElement('th');
      th.textContent = `Header ${c + 1}`;
      headerRow.appendChild(th);
    }
    thead.appendChild(headerRow);
    table.appendChild(thead);

    const tbody = document.createElement('tbody');
    for (let r = 0; r < rows - 1; r++) {
      const tr = document.createElement('tr');
      for (let c = 0; c < cols; c++) {
        const td = document.createElement('td');
        td.innerHTML = '<br>';
        tr.appendChild(td);
      }
      tbody.appendChild(tr);
    }
    table.appendChild(tbody);

    this.insertBlock(table, sel.getRangeAt(0));
    this.snapshot();
    this.emitChange();
  }

  // ── Image ──────────────────────────────────────────────────────────

  insertImage(src: string, seo: Partial<ImageSeoData> = {}): HTMLImageElement | null {
    const figure = document.createElement('figure');
    figure.setAttribute('data-type', 'image');
    figure.style.textAlign = seo.align === 'full' ? 'center' : (seo.align || 'center');
    figure.style.margin = '1.5rem 0';

    const img = document.createElement('img');
    img.src = src;
    img.alt = seo.alt || '';
    if (seo.title) img.title = seo.title;
    if (seo.description) img.setAttribute('data-description', seo.description);
    img.style.maxWidth = (seo.size || 100) + '%';
    img.style.borderRadius = '8px';
    img.style.cursor = 'pointer';
    figure.appendChild(img);

    if (seo.caption) {
      const figcaption = document.createElement('figcaption');
      figcaption.textContent = seo.caption;
      figure.appendChild(figcaption);
    }

    if (seo.linkUrl) {
      const a = document.createElement('a');
      a.href = seo.linkUrl;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      figure.insertBefore(a, img);
      a.appendChild(img);
    }

    const sel = this.getSel();
    if (sel && sel.rangeCount > 0 && this.editorEl?.contains(sel.anchorNode)) {
      this.insertBlock(figure, sel.getRangeAt(0));
    } else {
      const p = document.createElement('p');
      p.innerHTML = '<br>';
      this.editorEl?.appendChild(figure);
      this.editorEl?.appendChild(p);
    }

    this.snapshot();
    this.emitChange();
    return img;
  }

  updateImage(img: HTMLImageElement, seo: ImageSeoData): void {
    img.alt = seo.alt;
    if (seo.title) img.title = seo.title;
    else img.removeAttribute('title');
    if (seo.description) img.setAttribute('data-description', seo.description);
    else img.removeAttribute('data-description');
    img.style.maxWidth = seo.size + '%';

    const figure = img.closest('figure');
    if (figure) {
      figure.style.textAlign = seo.align === 'full' ? 'center' : seo.align;

      let figcaption = figure.querySelector('figcaption');
      if (seo.caption) {
        if (!figcaption) {
          figcaption = document.createElement('figcaption');
          figure.appendChild(figcaption);
        }
        figcaption.textContent = seo.caption;
      } else if (figcaption) {
        figcaption.remove();
      }

      const existingLink = figure.querySelector('a');
      if (seo.linkUrl) {
        if (existingLink) {
          existingLink.href = seo.linkUrl;
        } else {
          const a = document.createElement('a');
          a.href = seo.linkUrl;
          a.target = '_blank';
          a.rel = 'noopener noreferrer';
          figure.insertBefore(a, img);
          a.appendChild(img);
        }
      } else if (existingLink) {
        figure.insertBefore(img, existingLink);
        existingLink.remove();
      }
    }

    this.snapshot();
    this.emitChange();
  }

  deleteImage(img: HTMLImageElement): void {
    const figure = img.closest('figure');
    if (figure) {
      figure.remove();
    } else {
      img.remove();
    }
    this.snapshot();
    this.emitChange();
  }

  // ── Block Helpers ──────────────────────────────────────────────────

  private insertBlock(block: HTMLElement, range: Range): void {
    let target: Node | null = range.startContainer;
    while (target && target !== this.editorEl && target.parentNode !== this.editorEl) {
      target = target.parentNode;
    }

    if (target && target.parentNode === this.editorEl) {
      this.editorEl!.insertBefore(block, target.nextSibling);
    } else {
      this.editorEl?.appendChild(block);
    }

    const p = document.createElement('p');
    p.innerHTML = '<br>';
    block.parentNode?.insertBefore(p, block.nextSibling);
  }

  private placeCaret(node: Node, offset: number): void {
    const sel = this.getSel();
    if (!sel) return;
    const range = document.createRange();
    range.setStart(node, offset);
    range.collapse(true);
    sel.removeAllRanges();
    sel.addRange(range);
  }

  // ── Undo/Redo ──────────────────────────────────────────────────────

  snapshot(): void {
    if (!this.editorEl) return;
    this.history.snapshot(this.editorEl.innerHTML);
  }

  doUndo(): void {
    if (!this.editorEl) return;
    const html = this.history.undo(this.editorEl.innerHTML);
    if (html !== null) {
      this.editorEl.innerHTML = html;
      this.emitChange();
    }
  }

  doRedo(): void {
    if (!this.editorEl) return;
    const html = this.history.redo();
    if (html !== null) {
      this.editorEl.innerHTML = html;
      this.emitChange();
    }
  }

  // ── Event Binding ──────────────────────────────────────────────────

  private bindEvents(): void {
    if (!this.editorEl) return;

    this.editorEl.addEventListener('input', () => this.handleInput());
    this.editorEl.addEventListener('keydown', (e) => this.handleKeydown(e));
    this.editorEl.addEventListener('mouseup', () => this.handleSelectionChange());
    this.editorEl.addEventListener('keyup', () => this.handleSelectionChange());
    this.editorEl.addEventListener('compositionstart', () => {
      this.isComposing = true;
      this.history.setComposing(true);
    });
    this.editorEl.addEventListener('compositionend', () => {
      this.isComposing = false;
      this.history.setComposing(false);
    });
    this.editorEl.addEventListener('paste', (e) => this.handlePaste(e));
    this.editorEl.addEventListener('drop', (e) => this.handleDrop(e));
    this.editorEl.addEventListener('click', (e) => this.handleClick(e));
  }

  private handleInput(): void {
    if (this.isComposing) return;

    const sel = this.getSel();
    if (sel && sel.rangeCount > 0) {
      const node = sel.getRangeAt(0).startContainer;
      if (node.nodeType === Node.TEXT_NODE && node.textContent) {
        const text = node.textContent;

        // Slash menu detection
        if (text === '/' || text.endsWith('/')) {
          const lineStart = text.lastIndexOf('\n') + 1;
          const lineText = text.substring(lineStart).trim();
          if (lineText === '/') {
            const range = sel.getRangeAt(0);
            const rect = range.getBoundingClientRect();
            const editorRect = this.editorEl?.getBoundingClientRect();
            if (editorRect) {
              this.onSlashTrigger?.(
                rect.left - editorRect.left,
                rect.bottom - editorRect.top + 4
              );
            }
          }
        } else {
          this.onSlashClose?.();
        }

        // Markdown shortcuts on space
        if (text.endsWith(' ') || text.endsWith('\u00A0')) {
          const match = detectMarkdownShortcut(text);
          if (match) {
            applyMarkdownBlock(this.shadowRoot, match, (cmd, val) => this.execCmd(cmd, val));
            this.snapshot();
            this.emitChange();
            return;
          }
        }
      }
    }

    this.snapshot();
    this.emitChange();
  }

  private handleKeydown(e: KeyboardEvent): void {
    // Tab in code blocks
    const sel = this.getSel();
    if (sel && sel.rangeCount > 0) {
      const node = sel.getRangeAt(0).startContainer;
      if (isTabInCodeBlock(e, node)) {
        handleTabInCode(e, this.shadowRoot);
        this.snapshot();
        this.emitChange();
        return;
      }
    }

    // Empty list item handling — Enter in empty LI exits list
    if (e.key === 'Enter' && !e.shiftKey) {
      if (sel && sel.rangeCount > 0) {
        const node = sel.getRangeAt(0).startContainer;
        const li = this.findParentTag(node, 'LI');
        if (li && (li.textContent || '').trim() === '') {
          e.preventDefault();
          const list = li.parentElement;
          if (list) {
            const p = document.createElement('p');
            p.innerHTML = '<br>';
            list.parentNode?.insertBefore(p, list.nextSibling);
            li.remove();
            if (list.children.length === 0) list.remove();
            this.placeCaret(p, 0);
            this.snapshot();
            this.emitChange();
          }
          return;
        }
      }
    }

    // Keyboard shortcuts
    const action = matchKeyboardShortcut(e);
    if (action) {
      e.preventDefault();
      this.executeAction(action);
      return;
    }
  }

  private executeAction(action: string): void {
    switch (action) {
      case 'bold': this.bold(); break;
      case 'italic': this.italic(); break;
      case 'underline': this.underline(); break;
      case 'link': this.onLinkTrigger?.(); break;
      case 'undo': this.doUndo(); break;
      case 'redo': this.doRedo(); break;
      case 'save': this.onSave?.(); break;
      case 'savePublish': this.onSavePublish?.(); break;
      case 'inlineCode': this.inlineCode(); break;
      case 'highlight': this.highlight(); break;
      case 'strikethrough': this.strikethrough(); break;
      case 'alignLeft': this.setAlign('left'); break;
      case 'alignRight': this.setAlign('right'); break;
      case 'alignJustify': this.setAlign('justify'); break;
      case 'indent': this.indent(); break;
      case 'outdent': this.outdent(); break;
      case 'orderedList': this.setBlockType('ol'); break;
      case 'unorderedList': this.setBlockType('ul'); break;
    }
    this.updateSelectionState();
  }

  private handleSelectionChange(): void {
    this.updateSelectionState();
    this.emitChange();
  }

  private handleClick(e: Event): void {
    const target = e.target as HTMLElement;
    if (target.tagName === 'IMG') {
      this.onImageClick?.(target as HTMLImageElement);
    }
    this.updateSelectionState();
    this.emitChange();
  }

  private handlePaste(e: ClipboardEvent): void {
    const items = e.clipboardData?.items;
    if (!items) return;

    for (let i = 0; i < items.length; i++) {
      if (items[i].type.startsWith('image/')) {
        e.preventDefault();
        const file = items[i].getAsFile();
        if (file) {
          this.insertImageFromFile(file);
        }
        return;
      }
    }
  }

  private handleDrop(e: DragEvent): void {
    const files = e.dataTransfer?.files;
    if (!files) return;

    for (let i = 0; i < files.length; i++) {
      if (files[i].type.startsWith('image/')) {
        e.preventDefault();
        this.insertImageFromFile(files[i]);
        return;
      }
    }
  }

  private insertImageFromFile(file: File): void {
    const reader = new FileReader();
    reader.onload = (ev) => {
      const result = ev.target?.result as string;
      if (result) {
        this.insertImage(result, {
          alt: file.name.replace(/\.[^.]+$/, ''),
        });
      }
    };
    reader.readAsDataURL(file);
  }
}
