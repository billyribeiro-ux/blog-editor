import type { BlockType } from './types';
export interface MarkdownMatch {
    blockType: BlockType;
    removeChars: number;
}
export declare function detectMarkdownShortcut(text: string): MarkdownMatch | null;
export declare function applyMarkdownBlock(shadowRoot: ShadowRoot, match: MarkdownMatch, execCmd: (cmd: string, value?: string) => void): void;
