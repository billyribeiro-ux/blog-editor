import { icon } from './icons';
import type { EditorEngine } from '../core/editor-engine';
import type { BlockType } from '../core/types';

interface SlashCommand {
  label: string;
  desc: string;
  iconName: string;
  type: BlockType | 'image' | 'table';
}

const SLASH_COMMANDS: SlashCommand[] = [
  { label: 'Paragraph', desc: 'Plain text', iconName: 'Paragraph', type: 'paragraph' },
  { label: 'Heading 1', desc: 'Large heading', iconName: 'TextHOne', type: 'h1' },
  { label: 'Heading 2', desc: 'Medium heading', iconName: 'TextHTwo', type: 'h2' },
  { label: 'Heading 3', desc: 'Small heading', iconName: 'TextHThree', type: 'h3' },
  { label: 'Blockquote', desc: 'Quote block', iconName: 'Quotes', type: 'blockquote' },
  { label: 'Code Block', desc: 'Fenced code', iconName: 'CodeBlock', type: 'code' },
  { label: 'Bullet List', desc: 'Unordered list', iconName: 'ListBullets', type: 'ul' },
  { label: 'Numbered List', desc: 'Ordered list', iconName: 'ListNumbers', type: 'ol' },
  { label: 'Divider', desc: 'Horizontal rule', iconName: 'Minus', type: 'hr' },
  { label: 'Info Callout', desc: 'Info box', iconName: 'Info', type: 'callout-info' },
  { label: 'Warning', desc: 'Warning callout', iconName: 'Warning', type: 'callout-warning' },
  { label: 'Success', desc: 'Success callout', iconName: 'CheckCircle', type: 'callout-success' },
  { label: 'Image', desc: 'Upload image', iconName: 'Image', type: 'image' },
  { label: 'Table', desc: '3×3 table', iconName: 'Table', type: 'table' },
];

export class SlashMenuManager {
  private root: ShadowRoot;
  private engine: EditorEngine;
  private onInsertImage: () => void;
  private container: HTMLElement | null = null;
  private isOpen = false;
  private filter = '';
  private activeIndex = 0;
  private position = { x: 0, y: 0 };
  private keydownHandler: ((e: KeyboardEvent) => void) | null = null;
  private clickOutsideHandler: ((e: Event) => void) | null = null;

  constructor(root: ShadowRoot, engine: EditorEngine, onInsertImage: () => void) {
    this.root = root;
    this.engine = engine;
    this.onInsertImage = onInsertImage;
  }

  open(x: number, y: number): void {
    this.position = { x, y };
    this.filter = '';
    this.activeIndex = 0;
    this.isOpen = true;
    this.render();
    this.bindGlobalEvents();

    setTimeout(() => {
      const input = this.container?.querySelector('.slash-input') as HTMLInputElement;
      input?.focus();
    }, 0);
  }

  close(): void {
    this.isOpen = false;
    this.unbindGlobalEvents();
    if (this.container) {
      this.container.remove();
      this.container = null;
    }
  }

  getIsOpen(): boolean {
    return this.isOpen;
  }

  private getFiltered(): SlashCommand[] {
    if (!this.filter) return SLASH_COMMANDS;
    const q = this.filter.toLowerCase();
    return SLASH_COMMANDS.filter(c => c.label.toLowerCase().includes(q));
  }

  private render(): void {
    if (!this.isOpen) return;

    if (!this.container) {
      this.container = document.createElement('div');
      this.container.className = 'slash-menu';
      this.root.querySelector('.editor-body')?.appendChild(this.container);
    }

    this.container.style.left = this.position.x + 'px';
    this.container.style.top = this.position.y + 'px';

    const filtered = this.getFiltered();

    this.container.innerHTML = `
      <div class="slash-search">
        ${icon('MagnifyingGlass', 14)}
        <input class="slash-input" placeholder="Filter..." value="${this.escapeHtml(this.filter)}">
      </div>
      <div class="slash-list">
        ${filtered.length === 0 ? '<div class="slash-empty">No results</div>' : ''}
        ${filtered.map((cmd, i) => `
          <button class="slash-item${i === this.activeIndex ? ' active' : ''}" data-idx="${i}" data-type="${cmd.type}">
            <span class="slash-icon">${icon(cmd.iconName, 18)}</span>
            <span class="slash-text">
              <span class="slash-label">${cmd.label}</span>
              <span class="slash-desc">${cmd.desc}</span>
            </span>
          </button>
        `).join('')}
      </div>
    `;

    const input = this.container.querySelector('.slash-input') as HTMLInputElement;
    if (input) {
      input.addEventListener('input', () => {
        this.filter = input.value;
        this.activeIndex = 0;
        this.render();
        const newInput = this.container?.querySelector('.slash-input') as HTMLInputElement;
        newInput?.focus();
        if (newInput) {
          newInput.selectionStart = newInput.selectionEnd = newInput.value.length;
        }
      });
    }

    this.container.querySelectorAll('.slash-item').forEach(item => {
      item.addEventListener('mouseenter', () => {
        const idx = parseInt(item.getAttribute('data-idx') || '0', 10);
        this.activeIndex = idx;
        this.updateActiveHighlight();
      });
      item.addEventListener('mousedown', (e) => {
        e.preventDefault();
        const type = item.getAttribute('data-type') as string;
        this.executeCommand(type);
      });
    });
  }

  private updateActiveHighlight(): void {
    if (!this.container) return;
    this.container.querySelectorAll('.slash-item').forEach((item, i) => {
      item.classList.toggle('active', i === this.activeIndex);
    });
  }

  private executeCommand(type: string): void {
    this.close();
    this.engine.focus();

    this.removeSlashChar();

    if (type === 'image') {
      this.onInsertImage();
      return;
    }
    if (type === 'table') {
      this.engine.insertTable();
      return;
    }
    this.engine.setBlockType(type as BlockType);
    this.engine.focus();
  }

  private removeSlashChar(): void {
    const getSel = (): Selection | null => {
      const sr = this.root as unknown as Record<string, unknown>;
      if (typeof sr.getSelection === 'function') {
        return (sr as unknown as { getSelection(): Selection }).getSelection();
      }
      return document.getSelection();
    };

    const sel = getSel();
    if (!sel || sel.rangeCount === 0) return;
    const range = sel.getRangeAt(0);
    const node = range.startContainer;

    if (node instanceof Text && node.textContent) {
      const slashIdx = node.textContent.lastIndexOf('/');
      if (slashIdx >= 0) {
        node.textContent = node.textContent.slice(0, slashIdx) + node.textContent.slice(slashIdx + 1);
        const offset = Math.min(slashIdx, node.textContent.length);
        range.setStart(node, offset);
        range.collapse(true);
        sel.removeAllRanges();
        sel.addRange(range);
      }
    }
  }

  private bindGlobalEvents(): void {
    this.keydownHandler = (e: KeyboardEvent) => {
      if (!this.isOpen) return;
      const filtered = this.getFiltered();

      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        this.close();
        this.engine.focus();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        e.stopPropagation();
        this.activeIndex = Math.min(this.activeIndex + 1, filtered.length - 1);
        this.updateActiveHighlight();
        this.scrollActiveIntoView();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        e.stopPropagation();
        this.activeIndex = Math.max(this.activeIndex - 1, 0);
        this.updateActiveHighlight();
        this.scrollActiveIntoView();
      } else if (e.key === 'Enter') {
        e.preventDefault();
        e.stopPropagation();
        if (filtered[this.activeIndex]) {
          this.executeCommand(filtered[this.activeIndex].type);
        }
      }
    };

    this.clickOutsideHandler = (e: Event) => {
      if (this.container && !this.container.contains(e.target as Node)) {
        this.close();
      }
    };

    document.addEventListener('keydown', this.keydownHandler, true);
    this.root.addEventListener('mousedown', this.clickOutsideHandler);
  }

  private unbindGlobalEvents(): void {
    if (this.keydownHandler) {
      document.removeEventListener('keydown', this.keydownHandler, true);
      this.keydownHandler = null;
    }
    if (this.clickOutsideHandler) {
      this.root.removeEventListener('mousedown', this.clickOutsideHandler);
      this.clickOutsideHandler = null;
    }
  }

  private scrollActiveIntoView(): void {
    const activeItem = this.container?.querySelector('.slash-item.active');
    activeItem?.scrollIntoView({ block: 'nearest' });
  }

  private escapeHtml(str: string): string {
    return str.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
}
