import { icon } from './icons';
import type { EditorEngine } from '../core/editor-engine';
import type { ImageSeoData, ImageAlign } from '../core/types';
import { createDefaultImageSeoData } from '../core/types';

export class ImagePanelManager {
  private root: ShadowRoot;
  private engine: EditorEngine;
  private container: HTMLElement | null = null;
  private isOpen = false;
  private selectedImage: HTMLImageElement | null = null;
  private seoData: ImageSeoData = createDefaultImageSeoData();
  private onCloseCallback: (() => void) | null = null;

  constructor(root: ShadowRoot, engine: EditorEngine) {
    this.root = root;
    this.engine = engine;
  }

  open(img: HTMLImageElement, onClose?: () => void): void {
    this.selectedImage = img;
    this.onCloseCallback = onClose || null;
    this.seoData = {
      alt: img.alt || '',
      title: img.title || '',
      caption: img.closest('figure')?.querySelector('figcaption')?.textContent || '',
      description: img.getAttribute('data-description') || '',
      align: this.detectAlign(img),
      size: this.detectSize(img),
      linkUrl: (img.parentElement?.tagName === 'A' ? (img.parentElement as HTMLAnchorElement).href : '') || '',
    };
    this.isOpen = true;
    this.render();
  }

  close(): void {
    this.isOpen = false;
    this.selectedImage = null;
    if (this.container) {
      this.container.remove();
      this.container = null;
    }
    this.onCloseCallback?.();
  }

  getIsOpen(): boolean {
    return this.isOpen;
  }

  private detectAlign(img: HTMLImageElement): ImageAlign {
    const figure = img.closest('figure') as HTMLElement | null;
    if (!figure) return 'center';
    const ta = figure.style.textAlign;
    if (ta === 'left') return 'left';
    if (ta === 'right') return 'right';
    return 'center';
  }

  private detectSize(img: HTMLImageElement): number {
    const mw = img.style.maxWidth;
    if (mw) {
      const val = parseInt(mw, 10);
      if (!isNaN(val)) return val;
    }
    return 100;
  }

  private render(): void {
    if (!this.isOpen || !this.selectedImage) return;

    if (!this.container) {
      this.container = document.createElement('div');
      this.container.className = 'image-panel';
      this.root.querySelector('.editor-body')?.appendChild(this.container);
    }

    const d = this.seoData;
    const checks = this.computeSeoChecks(d);

    this.container.innerHTML = `
      <div class="ip-header">
        <span class="ip-title">${icon('Image', 16)} Image Settings</span>
        <button class="icon-btn" data-action="close">${icon('X', 16)}</button>
      </div>
      <div class="ip-body">
        <div class="ip-section">
          <label class="ip-label">${icon('TextAlignLeft', 12)} Alt Text <span style="color:var(--danger)">*</span></label>
          <input class="ip-input" data-field="alt" placeholder="Describe this image..." value="${this.esc(d.alt)}">
        </div>
        <div class="ip-section">
          <label class="ip-label">Title</label>
          <input class="ip-input" data-field="title" placeholder="Image title" value="${this.esc(d.title)}">
        </div>
        <div class="ip-section">
          <label class="ip-label">Caption</label>
          <input class="ip-input" data-field="caption" placeholder="Caption text" value="${this.esc(d.caption)}">
        </div>
        <div class="ip-section">
          <label class="ip-label">Description</label>
          <textarea class="ip-textarea" data-field="description" placeholder="Long description for accessibility">${this.esc(d.description)}</textarea>
        </div>
        <div class="ip-section">
          <label class="ip-label">${icon('Link', 12)} Link URL</label>
          <input class="ip-input" data-field="linkUrl" placeholder="https://..." value="${this.esc(d.linkUrl)}">
        </div>
        <div class="ip-section">
          <label class="ip-label">Alignment</label>
          <div class="ip-align-row">
            <button class="ip-align-btn${d.align === 'left' ? ' active' : ''}" data-align="left">${icon('TextAlignLeft', 14)} Left</button>
            <button class="ip-align-btn${d.align === 'center' ? ' active' : ''}" data-align="center">${icon('TextAlignCenter', 14)} Center</button>
            <button class="ip-align-btn${d.align === 'right' ? ' active' : ''}" data-align="right">${icon('TextAlignRight', 14)} Right</button>
            <button class="ip-align-btn${d.align === 'full' ? ' active' : ''}" data-align="full">${icon('ArrowsOutSimple', 14)} Full</button>
          </div>
        </div>
        <div class="ip-section">
          <label class="ip-label">Size</label>
          <div class="ip-size-row">
            <button class="ip-size-btn${d.size === 25 ? ' active' : ''}" data-size="25">25%</button>
            <button class="ip-size-btn${d.size === 50 ? ' active' : ''}" data-size="50">50%</button>
            <button class="ip-size-btn${d.size === 75 ? ' active' : ''}" data-size="75">75%</button>
            <button class="ip-size-btn${d.size === 100 ? ' active' : ''}" data-size="100">100%</button>
          </div>
        </div>
        <div class="ip-section">
          <div class="ip-seo">
            <div class="ip-seo-title">${icon('MagnifyingGlass', 12)} SEO Checklist</div>
            ${checks.map(c => `
              <div class="seo-check">
                <span class="${c.pass ? 'pass' : 'warn'}">${c.pass ? icon('CheckCircle', 14) : icon('Warning', 14)}</span>
                ${c.label}
              </div>
            `).join('')}
          </div>
        </div>
      </div>
      <div class="ip-footer">
        <button class="ip-save" data-action="save">${icon('FloppyDisk', 14)} Save</button>
        <button class="ip-delete" data-action="delete">${icon('Trash', 14)} Remove</button>
      </div>
    `;

    this.bindEvents();
  }

  private bindEvents(): void {
    if (!this.container) return;

    this.container.querySelectorAll('.ip-input, .ip-textarea').forEach(el => {
      el.addEventListener('input', () => {
        const field = el.getAttribute('data-field') as keyof ImageSeoData;
        if (field) {
          (this.seoData as unknown as Record<string, string | number>)[field] = (el as HTMLInputElement).value;
          this.updateSeoChecks();
        }
      });
    });

    this.container.querySelectorAll('.ip-align-btn').forEach(btn => {
      btn.addEventListener('mousedown', (e) => {
        e.preventDefault();
        const align = btn.getAttribute('data-align') as ImageAlign;
        this.seoData.align = align;
        this.container?.querySelectorAll('.ip-align-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
      });
    });

    this.container.querySelectorAll('.ip-size-btn').forEach(btn => {
      btn.addEventListener('mousedown', (e) => {
        e.preventDefault();
        const size = parseInt(btn.getAttribute('data-size') || '100', 10);
        this.seoData.size = size;
        this.container?.querySelectorAll('.ip-size-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
      });
    });

    this.container.querySelector('[data-action="close"]')?.addEventListener('click', () => this.close());

    this.container.querySelector('[data-action="save"]')?.addEventListener('mousedown', (e) => {
      e.preventDefault();
      if (this.selectedImage) {
        this.engine.updateImage(this.selectedImage, this.seoData);
      }
      this.close();
    });

    this.container.querySelector('[data-action="delete"]')?.addEventListener('mousedown', (e) => {
      e.preventDefault();
      if (this.selectedImage) {
        this.engine.deleteImage(this.selectedImage);
      }
      this.close();
    });
  }

  private computeSeoChecks(d: ImageSeoData): { label: string; pass: boolean }[] {
    const isExternal = d.linkUrl ? !d.linkUrl.startsWith('data:') : true;
    return [
      { label: 'Alt text is set', pass: d.alt.trim().length > 0 },
      { label: 'Alt text is descriptive (10+ chars)', pass: d.alt.trim().length >= 10 },
      { label: 'Title attribute is set', pass: d.title.trim().length > 0 },
      { label: 'Caption is provided', pass: d.caption.trim().length > 0 },
      { label: 'Description is provided', pass: d.description.trim().length > 0 },
      { label: 'External URL (not base64)', pass: isExternal },
    ];
  }

  private updateSeoChecks(): void {
    const seoContainer = this.container?.querySelector('.ip-seo');
    if (!seoContainer) return;
    const titleEl = seoContainer.querySelector('.ip-seo-title');
    const checks = this.computeSeoChecks(this.seoData);
    if (titleEl) {
      seoContainer.innerHTML = `
        <div class="ip-seo-title">${icon('MagnifyingGlass', 12)} SEO Checklist</div>
        ${checks.map(c => `
          <div class="seo-check">
            <span class="${c.pass ? 'pass' : 'warn'}">${c.pass ? icon('CheckCircle', 14) : icon('Warning', 14)}</span>
            ${c.label}
          </div>
        `).join('')}
      `;
    }
  }

  private esc(str: string): string {
    return str.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
}
