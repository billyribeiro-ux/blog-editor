import { icon } from './icons';
import type { EditorState, PostDocument, PostVisibility } from '../core/types';
import { slugify } from '../core/types';

export interface SidebarCallbacks {
  onClose: () => void;
  onUpdateDoc: (updates: Partial<PostDocument>) => void;
  onAddTag: (tag: string) => void;
  onRemoveTag: (tag: string) => void;
  onFeaturedImageUpload: () => void;
  onRemoveFeaturedImage: () => void;
  onTabChange: (tab: 'general' | 'seo') => void;
}

export function renderSidebar(
  root: ShadowRoot,
  state: EditorState,
  callbacks: SidebarCallbacks
): void {
  let container = root.querySelector('.sidebar') as HTMLElement;

  if (!state.sidebarOpen) {
    if (container) container.remove();
    return;
  }

  if (!container) {
    container = document.createElement('aside');
    container.className = 'sidebar';
    root.querySelector('.editor-body')?.appendChild(container);
  }

  const doc = state.document;
  const tab = state.sidebarTab;
  const displaySlug = doc.slug || slugify(doc.title) || 'post-title';
  const metaTitleLen = (doc.metaTitle || doc.title || '').length;
  const metaDescLen = (doc.metaDescription || doc.excerpt || '').length;
  const metaTitlePct = Math.min(100, Math.round((metaTitleLen / 60) * 100));
  const metaDescPct = Math.min(100, Math.round((metaDescLen / 160) * 100));
  const metaTitleColor = metaTitleLen > 60 ? 'var(--danger)' : metaTitleLen > 45 ? 'var(--warning)' : 'var(--success)';
  const metaDescColor = metaDescLen > 160 ? 'var(--danger)' : metaDescLen > 120 ? 'var(--warning)' : 'var(--success)';

  container.innerHTML = `
    <div class="sb-header">
      <span class="sb-header-title">Post Settings</span>
      <button class="icon-btn" data-action="close-sidebar">${icon('X', 16)}</button>
    </div>
    <div class="sb-tabs">
      <button class="sb-tab${tab === 'general' ? ' active' : ''}" data-tab="general">General</button>
      <button class="sb-tab${tab === 'seo' ? ' active' : ''}" data-tab="seo">SEO</button>
    </div>
    <div class="sb-body">
      ${tab === 'general' ? renderGeneralTab(doc, displaySlug) : renderSeoTab(doc, displaySlug, metaTitleLen, metaTitlePct, metaTitleColor, metaDescLen, metaDescPct, metaDescColor)}
    </div>
  `;

  bindSidebarEvents(container, state, callbacks);
}

function renderGeneralTab(doc: PostDocument, displaySlug: string): string {
  return `
    <div class="sb-section">
      <label class="sb-label">${icon('Link', 12)} Permalink</label>
      <div class="sb-slug">
        <span class="sb-slug-prefix">/blog/</span>
        <input class="sb-slug-input" data-field="slug" value="${esc(displaySlug)}" placeholder="post-title">
      </div>
    </div>
    <div class="sb-section">
      <label class="sb-label">${icon('Folder', 12)} Category</label>
      <input class="sb-input" data-field="category" value="${esc(doc.category)}" placeholder="e.g. Trading Strategies">
    </div>
    <div class="sb-section">
      <label class="sb-label">${icon('Tag', 12)} Tags</label>
      <div class="sb-tags">
        ${doc.tags.map(t => `
          <span class="sb-tag">${esc(t)}<button data-remove-tag="${esc(t)}">${icon('X', 10)}</button></span>
        `).join('')}
      </div>
      <div class="sb-tag-add">
        <input placeholder="Add tag..." data-tag-input>
        <button data-action="add-tag">${icon('Plus', 14)}</button>
      </div>
    </div>
    <div class="sb-section">
      <label class="sb-label">${icon('TextAlignLeft', 12)} Excerpt</label>
      <textarea class="sb-textarea" data-field="excerpt" rows="3" placeholder="Brief summary for search results...">${esc(doc.excerpt)}</textarea>
    </div>
    <div class="sb-section">
      <label class="sb-label">${icon('Eye', 12)} Visibility</label>
      <select class="sb-select" data-field="visibility">
        <option value="public"${doc.visibility === 'public' ? ' selected' : ''}>Public</option>
        <option value="private"${doc.visibility === 'private' ? ' selected' : ''}>Private</option>
        <option value="password"${doc.visibility === 'password' ? ' selected' : ''}>Password Protected</option>
      </select>
    </div>
    <div class="sb-section">
      <label class="sb-label">${icon('Image', 12)} Featured Image</label>
      ${doc.featuredImage
        ? `<div class="sb-featured">
            <img src="${esc(doc.featuredImage)}" alt="Featured">
            <button class="sb-feat-remove" data-action="remove-featured">${icon('Trash', 12)} Remove</button>
          </div>`
        : `<button class="sb-upload-btn" data-action="upload-featured">${icon('Image', 16)} Upload Featured Image</button>`
      }
    </div>
  `;
}

function renderSeoTab(
  doc: PostDocument,
  displaySlug: string,
  metaTitleLen: number,
  metaTitlePct: number,
  metaTitleColor: string,
  metaDescLen: number,
  metaDescPct: number,
  metaDescColor: string
): string {
  const previewTitle = doc.metaTitle || doc.title || 'Post Title';
  const previewDesc = doc.metaDescription || doc.excerpt || 'Add a meta description for search engine previews...';
  const previewUrl = `yourdomain.com/blog/${displaySlug}`;

  return `
    <div class="sb-section">
      <label class="sb-label">${icon('MagnifyingGlass', 12)} Google Preview</label>
      <div class="seo-preview">
        <div class="seo-url">${esc(previewUrl)}</div>
        <div class="seo-title">${esc(previewTitle)}</div>
        <div class="seo-desc">${esc(previewDesc)}</div>
      </div>
    </div>
    <div class="sb-section">
      <label class="sb-label">Meta Title</label>
      <input class="sb-input" data-field="metaTitle" value="${esc(doc.metaTitle)}" placeholder="${esc(doc.title || 'Enter meta title...')}">
      <div class="sb-char-count">${metaTitleLen}/60</div>
      <div class="sb-meta-bar"><div class="sb-meta-fill" style="width:${metaTitlePct}%;background:${metaTitleColor}"></div></div>
    </div>
    <div class="sb-section">
      <label class="sb-label">Meta Description</label>
      <textarea class="sb-textarea" data-field="metaDescription" rows="3" placeholder="Enter meta description...">${esc(doc.metaDescription)}</textarea>
      <div class="sb-char-count">${metaDescLen}/160</div>
      <div class="sb-meta-bar"><div class="sb-meta-fill" style="width:${metaDescPct}%;background:${metaDescColor}"></div></div>
    </div>
  `;
}

function bindSidebarEvents(container: HTMLElement, state: EditorState, callbacks: SidebarCallbacks): void {
  container.querySelector('[data-action="close-sidebar"]')?.addEventListener('click', () => callbacks.onClose());

  container.querySelectorAll('.sb-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      const tabName = tab.getAttribute('data-tab') as 'general' | 'seo';
      callbacks.onTabChange(tabName);
    });
  });

  container.querySelectorAll('.sb-input, .sb-textarea, .sb-select, .sb-slug-input').forEach(el => {
    const handler = () => {
      const field = el.getAttribute('data-field');
      if (!field) return;
      const value = (el as HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement).value;
      if (field === 'visibility') {
        callbacks.onUpdateDoc({ visibility: value as PostVisibility });
      } else if (field === 'slug') {
        callbacks.onUpdateDoc({ slug: slugify(value) });
      } else {
        callbacks.onUpdateDoc({ [field]: value } as Partial<PostDocument>);
      }
    };
    el.addEventListener('input', handler);
    el.addEventListener('change', handler);
  });

  container.querySelectorAll('[data-remove-tag]').forEach(btn => {
    btn.addEventListener('click', () => {
      const tag = btn.getAttribute('data-remove-tag');
      if (tag) callbacks.onRemoveTag(tag);
    });
  });

  const tagInput = container.querySelector('[data-tag-input]') as HTMLInputElement | null;
  const addTagBtn = container.querySelector('[data-action="add-tag"]');

  const doAddTag = () => {
    if (!tagInput) return;
    const tag = tagInput.value.trim();
    if (tag && !state.document.tags.includes(tag)) {
      callbacks.onAddTag(tag);
    }
    tagInput.value = '';
  };

  addTagBtn?.addEventListener('click', doAddTag);
  tagInput?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      doAddTag();
    }
  });

  container.querySelector('[data-action="upload-featured"]')?.addEventListener('click', () => callbacks.onFeaturedImageUpload());
  container.querySelector('[data-action="remove-featured"]')?.addEventListener('click', () => callbacks.onRemoveFeaturedImage());
}

function esc(str: string): string {
  return str.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
