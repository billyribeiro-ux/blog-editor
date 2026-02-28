export { BlogEditorElement } from './component/blog-editor';
export { MemoryAdapter } from './adapters/memory';
export { RestAdapter } from './adapters/rest';
export type { EditorAdapter } from './adapters/adapter';
export type { BlockType, InlineFormat, TextAlign, ViewMode, PostStatus, PostVisibility, SaveState, ImageAlign, SelectionState, PostDocument, ImageSeoData, EditorConfig, EditorState, } from './core/types';
export { EditorEngine } from './core/editor-engine';
export declare function register(tagName?: string): void;
