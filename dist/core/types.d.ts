export type BlockType = 'paragraph' | 'h1' | 'h2' | 'h3' | 'h4' | 'blockquote' | 'code' | 'ul' | 'ol' | 'hr' | 'callout-info' | 'callout-warning' | 'callout-success';
export type InlineFormat = 'bold' | 'italic' | 'underline' | 'strikethrough' | 'code' | 'highlight' | 'superscript' | 'subscript';
export type TextAlign = 'left' | 'center' | 'right' | 'justify';
export type ViewMode = 'visual' | 'html' | 'markdown' | 'split';
export type PostStatus = 'draft' | 'published' | 'scheduled';
export type PostVisibility = 'public' | 'private' | 'password';
export type SaveState = 'idle' | 'saving' | 'saved' | 'error';
export type ImageAlign = 'left' | 'center' | 'right' | 'full';
export interface SelectionState {
    isBold: boolean;
    isItalic: boolean;
    isUnderline: boolean;
    isStrikethrough: boolean;
    isCode: boolean;
    isHighlight: boolean;
    isSuperscript: boolean;
    isSubscript: boolean;
    isLink: boolean;
    linkUrl: string | null;
    blockType: BlockType;
    textAlign: TextAlign;
    hasSelection: boolean;
}
export interface PostDocument {
    id: string;
    title: string;
    slug: string;
    content: string;
    status: PostStatus;
    category: string;
    tags: string[];
    featuredImage: string | null;
    excerpt: string;
    publishDate: Date | null;
    visibility: PostVisibility;
    createdAt: Date;
    updatedAt: Date;
    metaTitle: string;
    metaDescription: string;
}
export interface ImageSeoData {
    alt: string;
    title: string;
    caption: string;
    description: string;
    align: ImageAlign;
    size: number;
    linkUrl: string;
}
export interface EditorConfig {
    theme?: 'dark' | 'light';
    autosave?: number;
    placeholder?: string;
    readonly?: boolean;
    adapter?: EditorAdapter;
}
export interface EditorAdapter {
    savePost(doc: PostDocument): Promise<PostDocument>;
    loadPost(id: string): Promise<PostDocument | null>;
    deletePost(id: string): Promise<boolean>;
    uploadImage(file: File): Promise<{
        url: string;
        id: string;
    }>;
    getCategories(): Promise<string[]>;
    getTags(): Promise<string[]>;
}
export interface EditorState {
    document: PostDocument;
    selection: SelectionState;
    viewMode: ViewMode;
    saveState: SaveState;
    lastSaved: Date | null;
    sidebarOpen: boolean;
    sidebarTab: 'general' | 'seo';
    theme: 'dark' | 'light';
    wordCount: number;
    charCount: number;
    readingTime: number;
    slashMenuOpen: boolean;
    slashMenuPosition: {
        x: number;
        y: number;
    };
    slashMenuFilter: string;
    linkEditorOpen: boolean;
    linkEditorPosition: {
        x: number;
        y: number;
    };
    imagePanelOpen: boolean;
    selectedImage: HTMLImageElement | null;
    imageSeoData: ImageSeoData;
}
export declare const FONT_FAMILIES: readonly [{
    readonly label: "Default Serif";
    readonly value: "'Instrument Serif', Georgia, serif";
}, {
    readonly label: "DM Sans";
    readonly value: "'DM Sans', sans-serif";
}, {
    readonly label: "Georgia";
    readonly value: "Georgia, serif";
}, {
    readonly label: "EB Garamond";
    readonly value: "'EB Garamond', Garamond, serif";
}, {
    readonly label: "Lora";
    readonly value: "'Lora', serif";
}, {
    readonly label: "Merriweather";
    readonly value: "'Merriweather', serif";
}, {
    readonly label: "Playfair Display";
    readonly value: "'Playfair Display', serif";
}, {
    readonly label: "Inter";
    readonly value: "'Inter', sans-serif";
}, {
    readonly label: "Open Sans";
    readonly value: "'Open Sans', sans-serif";
}, {
    readonly label: "Roboto";
    readonly value: "'Roboto', sans-serif";
}, {
    readonly label: "JetBrains Mono";
    readonly value: "'JetBrains Mono', monospace";
}, {
    readonly label: "Source Code Pro";
    readonly value: "'Source Code Pro', monospace";
}];
export declare const FONT_SIZES: readonly [{
    readonly label: "12";
    readonly value: "1";
}, {
    readonly label: "14";
    readonly value: "2";
}, {
    readonly label: "16";
    readonly value: "3";
}, {
    readonly label: "18";
    readonly value: "4";
}, {
    readonly label: "24";
    readonly value: "5";
}, {
    readonly label: "32";
    readonly value: "6";
}, {
    readonly label: "48";
    readonly value: "7";
}];
export declare const COLORS: readonly ["#000000", "#434343", "#666666", "#999999", "#B7B7B7", "#CCCCCC", "#D9D9D9", "#FFFFFF", "#980000", "#FF0000", "#FF9900", "#FFFF00", "#00FF00", "#00FFFF", "#4A86E8", "#0000FF", "#9900FF", "#FF00FF", "#E6B8AF", "#F4CCCC", "#FCE5CD", "#FFF2CC", "#D9EAD3", "#D0E0E3"];
export declare function createDefaultDocument(): PostDocument;
export declare function createDefaultSelectionState(): SelectionState;
export declare function createDefaultImageSeoData(): ImageSeoData;
export declare function createDefaultEditorState(config?: EditorConfig): EditorState;
export declare function slugify(text: string): string;
export declare function computeWordCount(html: string): number;
export declare function computeCharCount(html: string): number;
export declare function computeReadingTime(wordCount: number): number;
