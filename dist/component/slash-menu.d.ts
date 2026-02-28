import type { EditorEngine } from '../core/editor-engine';
export declare class SlashMenuManager {
    private root;
    private engine;
    private onInsertImage;
    private container;
    private isOpen;
    private filter;
    private activeIndex;
    private position;
    private keydownHandler;
    private clickOutsideHandler;
    constructor(root: ShadowRoot, engine: EditorEngine, onInsertImage: () => void);
    open(x: number, y: number): void;
    close(): void;
    getIsOpen(): boolean;
    private getFiltered;
    private render;
    private updateActiveHighlight;
    private executeCommand;
    private removeSlashChar;
    private bindGlobalEvents;
    private unbindGlobalEvents;
    private scrollActiveIntoView;
    private escapeHtml;
}
