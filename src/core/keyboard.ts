export interface KeyboardCommand {
  key: string;
  meta?: boolean;
  shift?: boolean;
  alt?: boolean;
  action: string;
}

const COMMANDS: KeyboardCommand[] = [
  { key: 'b', meta: true, action: 'bold' },
  { key: 'i', meta: true, action: 'italic' },
  { key: 'u', meta: true, action: 'underline' },
  { key: 'k', meta: true, action: 'link' },
  { key: 'z', meta: true, action: 'undo' },
  { key: 'z', meta: true, shift: true, action: 'redo' },
  { key: 's', meta: true, action: 'save' },
  { key: 's', meta: true, shift: true, action: 'savePublish' },
  { key: 'e', meta: true, action: 'inlineCode' },
  { key: 'l', meta: true, action: 'alignLeft' },
  { key: 'r', meta: true, action: 'alignRight' },
  { key: 'j', meta: true, action: 'alignJustify' },
  { key: ']', meta: true, action: 'indent' },
  { key: '[', meta: true, action: 'outdent' },
  { key: 'm', meta: true, shift: true, action: 'highlight' },
  { key: 'h', meta: true, shift: true, action: 'strikethrough' },
  { key: '7', meta: true, shift: true, action: 'orderedList' },
  { key: '8', meta: true, shift: true, action: 'unorderedList' },
];

export function matchKeyboardShortcut(e: KeyboardEvent): string | null {
  const isMeta = e.metaKey || e.ctrlKey;
  const isShift = e.shiftKey;

  for (const cmd of COMMANDS) {
    if (cmd.key !== e.key.toLowerCase()) continue;
    if (cmd.meta && !isMeta) continue;
    if (!cmd.meta && isMeta) continue;
    if (cmd.shift && !isShift) continue;
    if (!cmd.shift && isShift) continue;
    if (cmd.alt && !e.altKey) continue;
    return cmd.action;
  }

  return null;
}

export function isTabInCodeBlock(e: KeyboardEvent, node: Node | null): boolean {
  if (e.key !== 'Tab') return false;
  if (!node) return false;

  let current: Node | null = node;
  while (current) {
    if (current instanceof HTMLElement) {
      const tag = current.tagName.toLowerCase();
      if (tag === 'pre' || tag === 'code') return true;
    }
    current = current.parentNode;
  }
  return false;
}

export function handleTabInCode(e: KeyboardEvent, shadowRoot: ShadowRoot): void {
  e.preventDefault();
  const sel = getShadowSelection(shadowRoot);
  if (!sel || !sel.rangeCount) return;

  const range = sel.getRangeAt(0);

  if (e.shiftKey) {
    if (range.startContainer.nodeType === Node.TEXT_NODE) {
      const text = range.startContainer.textContent || '';
      const offset = range.startOffset;
      if (offset >= 2 && text.substring(offset - 2, offset) === '  ') {
        range.startContainer.textContent = text.substring(0, offset - 2) + text.substring(offset);
        const newRange = document.createRange();
        newRange.setStart(range.startContainer, offset - 2);
        newRange.collapse(true);
        sel.removeAllRanges();
        sel.addRange(newRange);
      }
    }
  } else {
    const textNode = document.createTextNode('  ');
    range.deleteContents();
    range.insertNode(textNode);
    const newRange = document.createRange();
    newRange.setStartAfter(textNode);
    newRange.collapse(true);
    sel.removeAllRanges();
    sel.addRange(newRange);
  }
}

function getShadowSelection(shadowRoot: ShadowRoot): Selection | null {
  if (typeof (shadowRoot as unknown as Record<string, unknown>).getSelection === 'function') {
    return (shadowRoot as unknown as { getSelection(): Selection }).getSelection();
  }
  return document.getSelection();
}
