import type { EditorEngine } from '../core/editor-engine';
export declare class ImagePanelManager {
    private root;
    private engine;
    private container;
    private isOpen;
    private selectedImage;
    private seoData;
    private onCloseCallback;
    constructor(root: ShadowRoot, engine: EditorEngine);
    open(img: HTMLImageElement, onClose?: () => void): void;
    close(): void;
    getIsOpen(): boolean;
    private detectAlign;
    private detectSize;
    private render;
    private bindEvents;
    private computeSeoChecks;
    private updateSeoChecks;
    private esc;
}
