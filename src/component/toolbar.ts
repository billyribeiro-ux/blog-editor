import { icon } from './icons';
import type { EditorEngine } from '../core/editor-engine';
import type { SelectionState, BlockType } from '../core/types';
import { FONT_FAMILIES, FONT_SIZES, COLORS } from '../core/types';

const BLOCK_TYPES: { label: string; value: BlockType; tag: string }[] = [
  { label: 'Paragraph', value: 'paragraph', tag: 'P' },
  { label: 'Heading 1', value: 'h1', tag: 'H1' },
  { label: 'Heading 2', value: 'h2', tag: 'H2' },
  { label: 'Heading 3', value: 'h3', tag: 'H3' },
  { label: 'Heading 4', value: 'h4', tag: 'H4' },
  { label: 'Blockquote', value: 'blockquote', tag: 'BLOCKQUOTE' },
  { label: 'Code Block', value: 'code', tag: 'PRE' },
  { label: 'Bullet List', value: 'ul', tag: 'UL' },
  { label: 'Numbered List', value: 'ol', tag: 'OL' },
];

export function renderToolbar(
  root: ShadowRoot,
  state: SelectionState,
  engine: EditorEngine,
  onInsertImage: () => void
): void {
  let container = root.querySelector('.toolbar') as HTMLElement;
  if (!container) {
    container = document.createElement('div');
    container.className = 'toolbar';
    const shell = root.querySelector('.editor-shell');
    const body = root.querySelector('.editor-body');
    if (shell && body) {
      shell.insertBefore(container, body);
    }
  }

  const currentBlock = BLOCK_TYPES.find(b => b.value === state.blockType)?.label ?? 'Paragraph';
  const currentFontIdx = 0;
  const currentSizeIdx = 2;

  container.innerHTML = `
    <div class="tb-row">
      <div class="tb-dropdown" data-dropdown="blocktype">
        <button class="tb-dropdown-btn" data-toggle="blocktype">${currentBlock} ${icon('CaretDown', 10)}</button>
        <div class="tb-dropdown-menu hidden" data-menu="blocktype">
          ${BLOCK_TYPES.map(b => `<button class="dropdown-item${b.value === state.blockType ? ' active' : ''}" data-block="${b.value}">${b.label}</button>`).join('')}
        </div>
      </div>
      <div class="tb-dropdown" data-dropdown="fontfamily">
        <button class="tb-dropdown-btn" data-toggle="fontfamily">${FONT_FAMILIES[currentFontIdx].label} ${icon('CaretDown', 10)}</button>
        <div class="tb-dropdown-menu hidden" data-menu="fontfamily">
          ${FONT_FAMILIES.map((f, i) => `<button class="dropdown-item${i === currentFontIdx ? ' active' : ''}" data-font="${f.value}" style="font-family:${f.value}">${f.label}</button>`).join('')}
        </div>
      </div>
      <div class="tb-dropdown" data-dropdown="fontsize">
        <button class="tb-dropdown-btn" data-toggle="fontsize">${FONT_SIZES[currentSizeIdx].label}px ${icon('CaretDown', 10)}</button>
        <div class="tb-dropdown-menu hidden" data-menu="fontsize">
          ${FONT_SIZES.map((s, i) => `<button class="dropdown-item${i === currentSizeIdx ? ' active' : ''}" data-size="${s.value}">${s.label}px</button>`).join('')}
        </div>
      </div>
      <div class="tb-dropdown" data-dropdown="textcolor">
        <button class="tb-dropdown-btn" data-toggle="textcolor"><span style="font-weight:700;border-bottom:3px solid var(--fg)">A</span></button>
        <div class="tb-dropdown-menu hidden" data-menu="textcolor">
          <div class="color-grid">
            ${COLORS.map(c => `<button class="color-swatch" style="background:${c}" data-color="${c}" data-colortype="text"></button>`).join('')}
          </div>
        </div>
      </div>
      <div class="tb-dropdown" data-dropdown="bgcolor">
        <button class="tb-dropdown-btn" data-toggle="bgcolor"><span style="font-weight:700;background:linear-gradient(135deg,#ff6b6b,#ffd93d,#6bcb77,#4d96ff);-webkit-background-clip:text;-webkit-text-fill-color:transparent">A</span></button>
        <div class="tb-dropdown-menu hidden" data-menu="bgcolor">
          <div class="color-grid">
            ${COLORS.map(c => `<button class="color-swatch" style="background:${c}" data-color="${c}" data-colortype="bg"></button>`).join('')}
          </div>
        </div>
      </div>
      <span class="tb-sep"></span>
      <button class="tb-btn" data-cmd="doUndo" title="Undo ⌘Z">${icon('ArrowCounterClockwise', 16)}</button>
      <button class="tb-btn" data-cmd="doRedo" title="Redo ⌘⇧Z">${icon('ArrowClockwise', 16)}</button>
      <button class="tb-btn" data-cmd="clearFormat" title="Clear Formatting">${icon('Eraser', 16)}</button>
    </div>
    <div class="tb-row">
      <button class="tb-btn${state.isBold ? ' active' : ''}" data-cmd="bold" title="Bold ⌘B">${icon('TextB', 16)}</button>
      <button class="tb-btn${state.isItalic ? ' active' : ''}" data-cmd="italic" title="Italic ⌘I">${icon('TextItalic', 16)}</button>
      <button class="tb-btn${state.isUnderline ? ' active' : ''}" data-cmd="underline" title="Underline ⌘U">${icon('TextUnderline', 16)}</button>
      <button class="tb-btn${state.isStrikethrough ? ' active' : ''}" data-cmd="strikethrough" title="Strikethrough">${icon('TextStrikethrough', 16)}</button>
      <button class="tb-btn${state.isCode ? ' active' : ''}" data-cmd="inlineCode" title="Code ⌘E">${icon('Code', 16)}</button>
      <button class="tb-btn${state.isHighlight ? ' active' : ''}" data-cmd="highlight" title="Highlight ⌘⇧M">${icon('HighlighterCircle', 16)}</button>
      <button class="tb-btn${state.isSuperscript ? ' active' : ''}" data-cmd="superscript" title="Superscript">${icon('TextSuperscript', 16)}</button>
      <button class="tb-btn${state.isSubscript ? ' active' : ''}" data-cmd="subscript" title="Subscript">${icon('TextSubscript', 16)}</button>
      <button class="tb-btn${state.isLink ? ' active' : ''}" data-cmd="linkTrigger" title="Link ⌘K">${icon('Link', 16)}</button>
      <span class="tb-sep"></span>
      <button class="tb-btn${state.textAlign === 'left' ? ' active' : ''}" data-align="left" title="Align Left">${icon('TextAlignLeft', 16)}</button>
      <button class="tb-btn${state.textAlign === 'center' ? ' active' : ''}" data-align="center" title="Align Center">${icon('TextAlignCenter', 16)}</button>
      <button class="tb-btn${state.textAlign === 'right' ? ' active' : ''}" data-align="right" title="Align Right">${icon('TextAlignRight', 16)}</button>
      <button class="tb-btn${state.textAlign === 'justify' ? ' active' : ''}" data-align="justify" title="Align Justify">${icon('TextAlignJustify', 16)}</button>
      <span class="tb-sep"></span>
      <button class="tb-btn" data-block="ul" title="Bullets ⌘⇧8">${icon('ListBullets', 16)}</button>
      <button class="tb-btn" data-block="ol" title="Numbers ⌘⇧7">${icon('ListNumbers', 16)}</button>
      <button class="tb-btn" data-cmd="indent" title="Indent ⌘]">${icon('TextIndent', 16)}</button>
      <button class="tb-btn" data-cmd="outdent" title="Outdent ⌘[">${icon('TextOutdent', 16)}</button>
      <span class="tb-sep"></span>
      <button class="tb-btn" data-block="blockquote" title="Quote">${icon('Quotes', 16)}</button>
      <button class="tb-btn" data-cmd="insertHR" title="Horizontal Rule">${icon('Minus', 16)}</button>
      <button class="tb-btn" data-cmd="insertCodeBlock" title="Code Block">${icon('CodeBlock', 16)}</button>
      <button class="tb-btn" data-cmd="insertTable" title="Table">${icon('Table', 16)}</button>
      <button class="tb-btn" data-action="insertImage" title="Image">${icon('Image', 16)}</button>
    </div>
  `;

  bindToolbarEvents(container, engine, root, onInsertImage);
}

function bindToolbarEvents(
  container: HTMLElement,
  engine: EditorEngine,
  root: ShadowRoot,
  onInsertImage: () => void
): void {
  container.addEventListener('mousedown', (e: Event) => {
    const target = (e.target as HTMLElement).closest('button');
    if (!target) return;
    e.preventDefault();

    const cmd = target.getAttribute('data-cmd');
    const block = target.getAttribute('data-block');
    const align = target.getAttribute('data-align');
    const toggle = target.getAttribute('data-toggle');
    const color = target.getAttribute('data-color');
    const colorType = target.getAttribute('data-colortype');
    const font = target.getAttribute('data-font');
    const size = target.getAttribute('data-size');
    const action = target.getAttribute('data-action');

    if (toggle) {
      closeAllDropdowns(container);
      const menu = container.querySelector(`[data-menu="${toggle}"]`);
      if (menu) menu.classList.toggle('hidden');
      return;
    }

    if (color && colorType) {
      if (colorType === 'text') engine.textColor(color);
      else engine.bgColor(color);
      closeAllDropdowns(container);
      engine.focus();
      return;
    }

    if (font) {
      engine.fontFamily(font);
      closeAllDropdowns(container);
      engine.focus();
      return;
    }

    if (size) {
      engine.fontSize(size);
      closeAllDropdowns(container);
      engine.focus();
      return;
    }

    if (block) {
      engine.setBlockType(block as BlockType);
      closeAllDropdowns(container);
      engine.focus();
      return;
    }

    if (align) {
      engine.setAlign(align as 'left' | 'center' | 'right' | 'justify');
      engine.focus();
      return;
    }

    if (action === 'insertImage') {
      onInsertImage();
      return;
    }

    if (cmd === 'linkTrigger') {
      engine.onLinkTrigger?.();
      return;
    }

    if (cmd && typeof (engine as unknown as Record<string, unknown>)[cmd] === 'function') {
      (engine as unknown as Record<string, () => void>)[cmd]();
      engine.focus();
    }
  });

  const closeOnClick = (e: Event) => {
    const target = e.target as HTMLElement;
    if (!target.closest('.tb-dropdown')) {
      closeAllDropdowns(container);
    }
  };
  root.addEventListener('mousedown', closeOnClick);
}

function closeAllDropdowns(container: HTMLElement): void {
  container.querySelectorAll('.tb-dropdown-menu').forEach(menu => {
    menu.classList.add('hidden');
  });
}
