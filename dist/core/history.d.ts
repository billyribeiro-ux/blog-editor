export declare class HistoryManager {
    private undoStack;
    private redoStack;
    private debounceTimer;
    private isComposing;
    private lastSnapshot;
    setComposing(value: boolean): void;
    snapshot(html: string): void;
    forceSnapshot(html: string): void;
    private pushEntry;
    undo(currentHtml: string): string | null;
    redo(): string | null;
    canUndo(): boolean;
    canRedo(): boolean;
    clear(): void;
    initialize(html: string): void;
}
