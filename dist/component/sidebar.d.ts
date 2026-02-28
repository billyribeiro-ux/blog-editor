import type { EditorState, PostDocument } from '../core/types';
export interface SidebarCallbacks {
    onClose: () => void;
    onUpdateDoc: (updates: Partial<PostDocument>) => void;
    onAddTag: (tag: string) => void;
    onRemoveTag: (tag: string) => void;
    onFeaturedImageUpload: () => void;
    onRemoveFeaturedImage: () => void;
    onTabChange: (tab: 'general' | 'seo') => void;
}
export declare function renderSidebar(root: ShadowRoot, state: EditorState, callbacks: SidebarCallbacks): void;
