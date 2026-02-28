import type { BlockType } from './types';

interface MarkdownRule {
  pattern: RegExp;
  blockType: BlockType;
  removeChars: number;
}

const MARKDOWN_RULES: MarkdownRule[] = [
  { pattern: /^####\s$/, blockType: 'h4', removeChars: 5 },
  { pattern: /^###\s$/, blockType: 'h3', removeChars: 4 },
  { pattern: /^##\s$/, blockType: 'h2', removeChars: 3 },
  { pattern: /^#\s$/, blockType: 'h1', removeChars: 2 },
  { pattern: /^>\s$/, blockType: 'blockquote', removeChars: 2 },
  { pattern: /^[-*]\s$/, blockType: 'ul', removeChars: 2 },
  { pattern: /^1\.\s$/, blockType: 'ol', removeChars: 3 },
  { pattern: /^---$/, blockType: 'hr', removeChars: 3 },
  { pattern: /^```$/, blockType: 'code', removeChars: 3 },
];

export interface MarkdownMatch {
  blockType: BlockType;
  removeChars: number;
}

export function detectMarkdownShortcut(text: string): MarkdownMatch | null {
  for (const rule of MARKDOWN_RULES) {
    if (rule.pattern.test(text)) {
      return { blockType: rule.blockType, removeChars: rule.removeChars };
    }
  }
  return null;
}

export function applyMarkdownBlock(
  shadowRoot: ShadowRoot,
  match: MarkdownMatch,
  execCmd: (cmd: string, value?: string) => void
): void {
  const sel = getSelection(shadowRoot);
  if (!sel || !sel.rangeCount) return;

  const range = sel.getRangeAt(0);
  const node = range.startContainer;

  if (node.nodeType === Node.TEXT_NODE && node.textContent) {
    const text = node.textContent;
    node.textContent = text.substring(match.removeChars);

    const newRange = document.createRange();
    newRange.setStart(node, 0);
    newRange.collapse(true);
    sel.removeAllRanges();
    sel.addRange(newRange);
  }

  switch (match.blockType) {
    case 'h1':
      execCmd('formatBlock', 'H1');
      break;
    case 'h2':
      execCmd('formatBlock', 'H2');
      break;
    case 'h3':
      execCmd('formatBlock', 'H3');
      break;
    case 'h4':
      execCmd('formatBlock', 'H4');
      break;
    case 'blockquote':
      execCmd('formatBlock', 'BLOCKQUOTE');
      break;
    case 'ul':
      execCmd('insertUnorderedList');
      break;
    case 'ol':
      execCmd('insertOrderedList');
      break;
    case 'hr': {
      const hrNode = node.parentNode;
      if (hrNode && hrNode.parentNode) {
        const hr = document.createElement('hr');
        const p = document.createElement('p');
        p.innerHTML = '<br>';
        hrNode.parentNode.insertBefore(hr, hrNode);
        hrNode.parentNode.insertBefore(p, hrNode.nextSibling);
        hrNode.parentNode.removeChild(hrNode);
        const newRange = document.createRange();
        newRange.setStart(p, 0);
        newRange.collapse(true);
        sel.removeAllRanges();
        sel.addRange(newRange);
      }
      break;
    }
    case 'code': {
      const parentBlock = node.parentNode as HTMLElement;
      if (parentBlock && parentBlock.parentNode) {
        const pre = document.createElement('pre');
        const code = document.createElement('code');
        code.innerHTML = '<br>';
        pre.appendChild(code);
        parentBlock.parentNode.replaceChild(pre, parentBlock);
        const newRange = document.createRange();
        newRange.setStart(code, 0);
        newRange.collapse(true);
        sel.removeAllRanges();
        sel.addRange(newRange);
      }
      break;
    }
  }
}

function getSelection(shadowRoot: ShadowRoot): Selection | null {
  if (typeof (shadowRoot as unknown as Record<string, unknown>).getSelection === 'function') {
    return (shadowRoot as unknown as { getSelection(): Selection }).getSelection();
  }
  return document.getSelection();
}
