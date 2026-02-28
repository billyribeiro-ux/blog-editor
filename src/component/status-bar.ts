import { icon } from './icons';
import type { EditorState, ViewMode } from '../core/types';

export interface StatusBarCallbacks {
  onViewModeChange: (mode: ViewMode) => void;
}

const VIEW_MODES: { mode: ViewMode; label: string; iconName: string }[] = [
  { mode: 'visual', label: 'Visual', iconName: 'CursorText' },
  { mode: 'html', label: 'HTML', iconName: 'FileCode' },
  { mode: 'markdown', label: 'Markdown', iconName: 'MarkdownLogo' },
  { mode: 'split', label: 'Split', iconName: 'Columns' },
];

export function renderStatusBar(
  root: ShadowRoot,
  state: EditorState,
  callbacks: StatusBarCallbacks
): void {
  let container = root.querySelector('.statusbar') as HTMLElement;
  if (!container) {
    container = document.createElement('div');
    container.className = 'statusbar';
    root.querySelector('.editor-shell')?.appendChild(container);
  }

  const blockLabel = formatBlockType(state.selection.blockType);

  container.innerHTML = `
    <div class="sb-left">
      <span class="sb-info">${state.charCount} chars</span>
      <span class="sb-info">${blockLabel}</span>
    </div>
    <div class="sb-right">
      ${VIEW_MODES.map(vm => `
        <button class="sb-mode${state.viewMode === vm.mode ? ' active' : ''}" data-viewmode="${vm.mode}">
          ${icon(vm.iconName, 12)} ${vm.label}
        </button>
      `).join('')}
    </div>
  `;

  container.querySelectorAll('[data-viewmode]').forEach(btn => {
    btn.addEventListener('click', () => {
      const mode = btn.getAttribute('data-viewmode') as ViewMode;
      callbacks.onViewModeChange(mode);
    });
  });
}

function formatBlockType(bt: string): string {
  const map: Record<string, string> = {
    paragraph: 'Paragraph',
    h1: 'Heading 1',
    h2: 'Heading 2',
    h3: 'Heading 3',
    h4: 'Heading 4',
    blockquote: 'Blockquote',
    code: 'Code Block',
    ul: 'Bullet List',
    ol: 'Numbered List',
    hr: 'Divider',
    'callout-info': 'Info Callout',
    'callout-warning': 'Warning Callout',
    'callout-success': 'Success Callout',
  };
  return map[bt] || 'Paragraph';
}
