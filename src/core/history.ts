const MAX_HISTORY = 80;
const DEBOUNCE_MS = 350;

interface HistoryEntry {
  html: string;
  timestamp: number;
}

export class HistoryManager {
  private undoStack: HistoryEntry[] = [];
  private redoStack: HistoryEntry[] = [];
  private debounceTimer: ReturnType<typeof setTimeout> | null = null;
  private isComposing = false;
  private lastSnapshot = '';

  setComposing(value: boolean): void {
    this.isComposing = value;
  }

  snapshot(html: string): void {
    if (this.isComposing) return;
    if (html === this.lastSnapshot) return;

    if (this.debounceTimer !== null) {
      clearTimeout(this.debounceTimer);
    }

    this.debounceTimer = setTimeout(() => {
      this.pushEntry(html);
      this.debounceTimer = null;
    }, DEBOUNCE_MS);
  }

  forceSnapshot(html: string): void {
    if (this.debounceTimer !== null) {
      clearTimeout(this.debounceTimer);
      this.debounceTimer = null;
    }
    this.pushEntry(html);
  }

  private pushEntry(html: string): void {
    if (html === this.lastSnapshot) return;

    this.undoStack.push({ html, timestamp: Date.now() });
    if (this.undoStack.length > MAX_HISTORY) {
      this.undoStack.shift();
    }
    this.redoStack = [];
    this.lastSnapshot = html;
  }

  undo(currentHtml: string): string | null {
    if (this.undoStack.length === 0) return null;

    if (currentHtml !== this.lastSnapshot) {
      this.redoStack.push({ html: currentHtml, timestamp: Date.now() });
    }

    const entry = this.undoStack.pop();
    if (!entry) return null;

    this.redoStack.push({ html: entry.html, timestamp: entry.timestamp });
    this.lastSnapshot = entry.html;

    const prev = this.undoStack.length > 0
      ? this.undoStack[this.undoStack.length - 1].html
      : '';

    this.lastSnapshot = prev;
    return prev;
  }

  redo(): string | null {
    if (this.redoStack.length === 0) return null;

    const entry = this.redoStack.pop();
    if (!entry) return null;

    this.undoStack.push({ html: entry.html, timestamp: entry.timestamp });
    this.lastSnapshot = entry.html;
    return entry.html;
  }

  canUndo(): boolean {
    return this.undoStack.length > 0;
  }

  canRedo(): boolean {
    return this.redoStack.length > 0;
  }

  clear(): void {
    this.undoStack = [];
    this.redoStack = [];
    this.lastSnapshot = '';
    if (this.debounceTimer !== null) {
      clearTimeout(this.debounceTimer);
      this.debounceTimer = null;
    }
  }

  initialize(html: string): void {
    this.clear();
    this.lastSnapshot = html;
    this.undoStack.push({ html, timestamp: Date.now() });
  }
}
