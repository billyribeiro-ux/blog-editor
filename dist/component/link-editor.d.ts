import type { EditorEngine } from '../core/editor-engine';
export declare class LinkEditorManager {
    private root;
    private engine;
    private container;
    private isOpen;
    private position;
    private currentUrl;
    private hasExistingLink;
    private clickOutsideHandler;
    constructor(root: ShadowRoot, engine: EditorEngine);
    open(x: number, y: number, existingUrl: string | null): void;
    close(): void;
    getIsOpen(): boolean;
    private render;
    private bindClickOutside;
    private unbindClickOutside;
    private escapeAttr;
}
