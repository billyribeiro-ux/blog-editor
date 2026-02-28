import { icon } from './icons';
import type { EditorState, PostStatus, SaveState } from '../core/types';

export interface TopBarCallbacks {
  onTitleChange: (title: string) => void;
  onStatusChange: (status: PostStatus) => void;
  onThemeToggle: () => void;
  onPreview: () => void;
  onToggleSidebar: () => void;
}

export function renderTopBar(
  root: ShadowRoot,
  state: EditorState,
  callbacks: TopBarCallbacks
): void {
  let container = root.querySelector('.topbar') as HTMLElement;
  if (!container) {
    container = document.createElement('div');
    container.className = 'topbar';
    const shell = root.querySelector('.editor-shell');
    if (shell) shell.prepend(container);
  }

  const doc = state.document;
  const saveIcon = getSaveIcon(state.saveState);
  const saveText = getSaveText(state.saveState, state.lastSaved);
  const saveClass = getSaveClass(state.saveState);
  const themeIcon = state.theme === 'dark' ? icon('Sun', 16) : icon('Moon', 16);

  container.innerHTML = `
    <div class="topbar-left">
      <input class="title-input" type="text" placeholder="Post title..." value="${esc(doc.title)}" data-title-input>
      <span class="topbar-stat">${icon('Clock', 12)} ${state.wordCount} words · ${state.readingTime} min read</span>
    </div>
    <div class="topbar-right">
      <span class="save-status">
        <span class="${saveClass}">${saveIcon}</span>
        <span class="${saveClass}">${saveText}</span>
      </span>
      <div class="status-dropdown">
        <button class="status-btn" data-toggle-status>
          <span class="status-dot ${doc.status}"></span>
          ${capitalize(doc.status)}
          ${icon('CaretDown', 10)}
        </button>
        <div class="status-menu hidden" data-status-menu>
          <button class="status-menu-item" data-status="draft"><span class="status-dot draft"></span> Draft</button>
          <button class="status-menu-item" data-status="published"><span class="status-dot published"></span> Published</button>
          <button class="status-menu-item" data-status="scheduled"><span class="status-dot scheduled"></span> Scheduled</button>
        </div>
      </div>
      <button class="icon-btn" data-action="preview" title="Preview">${icon('Eye', 16)}</button>
      <button class="icon-btn" data-action="theme" title="Toggle Theme">${themeIcon}</button>
      <button class="icon-btn" data-action="settings" title="Settings">${icon('GearSix', 16)}</button>
    </div>
  `;

  bindTopBarEvents(container, callbacks, root);
}

function bindTopBarEvents(container: HTMLElement, callbacks: TopBarCallbacks, root: ShadowRoot): void {
  const titleInput = container.querySelector('[data-title-input]') as HTMLInputElement;
  titleInput?.addEventListener('input', () => {
    callbacks.onTitleChange(titleInput.value);
  });

  const statusBtn = container.querySelector('[data-toggle-status]');
  const statusMenu = container.querySelector('[data-status-menu]');

  statusBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    statusMenu?.classList.toggle('hidden');
  });

  container.querySelectorAll('[data-status]').forEach(item => {
    item.addEventListener('click', () => {
      const status = item.getAttribute('data-status') as PostStatus;
      callbacks.onStatusChange(status);
      statusMenu?.classList.add('hidden');
    });
  });

  container.querySelector('[data-action="preview"]')?.addEventListener('click', () => callbacks.onPreview());
  container.querySelector('[data-action="theme"]')?.addEventListener('click', () => callbacks.onThemeToggle());
  container.querySelector('[data-action="settings"]')?.addEventListener('click', () => callbacks.onToggleSidebar());

  const closeStatusMenu = (e: Event) => {
    if (!container.querySelector('.status-dropdown')?.contains(e.target as Node)) {
      statusMenu?.classList.add('hidden');
    }
  };
  root.addEventListener('click', closeStatusMenu);
}

function getSaveIcon(saveState: SaveState): string {
  switch (saveState) {
    case 'saving': return `<span class="spin">${icon('SpinnerGap', 12)}</span>`;
    case 'saved': return icon('CheckCircle', 12);
    case 'error': return icon('Warning', 12);
    default: return '';
  }
}

function getSaveText(saveState: SaveState, lastSaved: Date | null): string {
  switch (saveState) {
    case 'saving': return 'Saving...';
    case 'saved': return lastSaved ? `Saved ${formatTime(lastSaved)}` : 'Saved';
    case 'error': return 'Save failed';
    default: return '';
  }
}

function getSaveClass(saveState: SaveState): string {
  switch (saveState) {
    case 'saving': return 'saving';
    case 'saved': return 'saved';
    case 'error': return 'error';
    default: return '';
  }
}

function formatTime(date: Date): string {
  const h = date.getHours().toString().padStart(2, '0');
  const m = date.getMinutes().toString().padStart(2, '0');
  return `${h}:${m}`;
}

function capitalize(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function esc(str: string): string {
  return str.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
