import type { EditorState, PostStatus } from '../core/types';
export interface TopBarCallbacks {
    onTitleChange: (title: string) => void;
    onStatusChange: (status: PostStatus) => void;
    onThemeToggle: () => void;
    onPreview: () => void;
    onToggleSidebar: () => void;
}
export declare function renderTopBar(root: ShadowRoot, state: EditorState, callbacks: TopBarCallbacks): void;
