import type { EditorState, ViewMode } from '../core/types';
export interface StatusBarCallbacks {
    onViewModeChange: (mode: ViewMode) => void;
}
export declare function renderStatusBar(root: ShadowRoot, state: EditorState, callbacks: StatusBarCallbacks): void;
