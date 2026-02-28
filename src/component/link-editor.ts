import { icon } from './icons';
import type { EditorEngine } from '../core/editor-engine';

export class LinkEditorManager {
  private root: ShadowRoot;
  private engine: EditorEngine;
  private container: HTMLElement | null = null;
  private isOpen = false;
  private position = { x: 0, y: 0 };
  private currentUrl = '';
  private hasExistingLink = false;
  private clickOutsideHandler: ((e: Event) => void) | null = null;

  constructor(root: ShadowRoot, engine: EditorEngine) {
    this.root = root;
    this.engine = engine;
  }

  open(x: number, y: number, existingUrl: string | null): void {
    this.position = { x, y };
    this.currentUrl = existingUrl || '';
    this.hasExistingLink = !!existingUrl;
    this.isOpen = true;
    this.render();
    this.bindClickOutside();

    setTimeout(() => {
      const input = this.container?.querySelector('.link-input') as HTMLInputElement;
      input?.focus();
      if (input && this.currentUrl) {
        input.select();
      }
    }, 0);
  }

  close(): void {
    this.isOpen = false;
    this.unbindClickOutside();
    if (this.container) {
      this.container.remove();
      this.container = null;
    }
  }

  getIsOpen(): boolean {
    return this.isOpen;
  }

  private render(): void {
    if (!this.isOpen) return;

    if (!this.container) {
      this.container = document.createElement('div');
      this.container.className = 'link-editor';
      this.root.querySelector('.editor-body')?.appendChild(this.container);
    }

    const editorBody = this.root.querySelector('.editor-body');
    if (editorBody) {
      const bodyRect = editorBody.getBoundingClientRect();
      const leftPos = Math.min(this.position.x, bodyRect.width - 320);
      this.container.style.left = Math.max(0, leftPos) + 'px';
      this.container.style.top = this.position.y + 'px';
    }

    this.container.innerHTML = `
      <div class="link-row">
        ${icon('Globe', 14)}
        <input class="link-input" type="url" placeholder="https://example.com" value="${this.escapeAttr(this.currentUrl)}">
        <button class="link-apply" title="Apply">${icon('Check', 14)}</button>
        ${this.hasExistingLink ? `<button class="link-unlink" title="Remove Link">${icon('LinkBreak', 14)}</button>` : ''}
      </div>
    `;

    const input = this.container.querySelector('.link-input') as HTMLInputElement;
    const applyBtn = this.container.querySelector('.link-apply') as HTMLButtonElement;
    const unlinkBtn = this.container.querySelector('.link-unlink') as HTMLButtonElement | null;

    const applyLink = () => {
      let url = input.value.trim();
      if (!url) return;
      if (!url.startsWith('http://') && !url.startsWith('https://') && !url.startsWith('mailto:')) {
        url = 'https://' + url;
      }
      this.engine.focus();
      this.engine.link(url);
      this.close();
    };

    applyBtn?.addEventListener('mousedown', (e) => {
      e.preventDefault();
      applyLink();
    });

    input?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        applyLink();
      } else if (e.key === 'Escape') {
        e.preventDefault();
        this.close();
        this.engine.focus();
      }
    });

    unlinkBtn?.addEventListener('mousedown', (e) => {
      e.preventDefault();
      this.engine.focus();
      this.engine.unlink();
      this.close();
    });
  }

  private bindClickOutside(): void {
    this.clickOutsideHandler = (e: Event) => {
      if (this.container && !this.container.contains(e.target as Node)) {
        this.close();
      }
    };
    setTimeout(() => {
      this.root.addEventListener('mousedown', this.clickOutsideHandler!);
    }, 0);
  }

  private unbindClickOutside(): void {
    if (this.clickOutsideHandler) {
      this.root.removeEventListener('mousedown', this.clickOutsideHandler);
      this.clickOutsideHandler = null;
    }
  }

  private escapeAttr(str: string): string {
    return str.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
}
