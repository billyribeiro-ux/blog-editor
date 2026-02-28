export type BlockType =
  | 'paragraph' | 'h1' | 'h2' | 'h3' | 'h4'
  | 'blockquote' | 'code' | 'ul' | 'ol' | 'hr'
  | 'callout-info' | 'callout-warning' | 'callout-success';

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
  uploadImage(file: File): Promise<{ url: string; id: string }>;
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
  slashMenuPosition: { x: number; y: number };
  slashMenuFilter: string;
  linkEditorOpen: boolean;
  linkEditorPosition: { x: number; y: number };
  imagePanelOpen: boolean;
  selectedImage: HTMLImageElement | null;
  imageSeoData: ImageSeoData;
}

export const FONT_FAMILIES = [
  { label: 'Default Serif', value: "'Instrument Serif', Georgia, serif" },
  { label: 'DM Sans', value: "'DM Sans', sans-serif" },
  { label: 'Georgia', value: 'Georgia, serif' },
  { label: 'EB Garamond', value: "'EB Garamond', Garamond, serif" },
  { label: 'Lora', value: "'Lora', serif" },
  { label: 'Merriweather', value: "'Merriweather', serif" },
  { label: 'Playfair Display', value: "'Playfair Display', serif" },
  { label: 'Inter', value: "'Inter', sans-serif" },
  { label: 'Open Sans', value: "'Open Sans', sans-serif" },
  { label: 'Roboto', value: "'Roboto', sans-serif" },
  { label: 'JetBrains Mono', value: "'JetBrains Mono', monospace" },
  { label: 'Source Code Pro', value: "'Source Code Pro', monospace" },
] as const;

export const FONT_SIZES = [
  { label: '12', value: '1' },
  { label: '14', value: '2' },
  { label: '16', value: '3' },
  { label: '18', value: '4' },
  { label: '24', value: '5' },
  { label: '32', value: '6' },
  { label: '48', value: '7' },
] as const;

export const COLORS = [
  '#000000', '#434343', '#666666', '#999999', '#B7B7B7', '#CCCCCC', '#D9D9D9', '#FFFFFF',
  '#980000', '#FF0000', '#FF9900', '#FFFF00', '#00FF00', '#00FFFF', '#4A86E8', '#0000FF',
  '#9900FF', '#FF00FF', '#E6B8AF', '#F4CCCC', '#FCE5CD', '#FFF2CC', '#D9EAD3', '#D0E0E3',
] as const;

export function createDefaultDocument(): PostDocument {
  const now = new Date();
  return {
    id: crypto.randomUUID(),
    title: '',
    slug: '',
    content: '',
    status: 'draft',
    category: '',
    tags: [],
    featuredImage: null,
    excerpt: '',
    publishDate: null,
    visibility: 'public',
    createdAt: now,
    updatedAt: now,
    metaTitle: '',
    metaDescription: '',
  };
}

export function createDefaultSelectionState(): SelectionState {
  return {
    isBold: false,
    isItalic: false,
    isUnderline: false,
    isStrikethrough: false,
    isCode: false,
    isHighlight: false,
    isSuperscript: false,
    isSubscript: false,
    isLink: false,
    linkUrl: null,
    blockType: 'paragraph',
    textAlign: 'left',
    hasSelection: false,
  };
}

export function createDefaultImageSeoData(): ImageSeoData {
  return {
    alt: '',
    title: '',
    caption: '',
    description: '',
    align: 'center',
    size: 100,
    linkUrl: '',
  };
}

export function createDefaultEditorState(config?: EditorConfig): EditorState {
  return {
    document: createDefaultDocument(),
    selection: createDefaultSelectionState(),
    viewMode: 'visual',
    saveState: 'idle',
    lastSaved: null,
    sidebarOpen: false,
    sidebarTab: 'general',
    theme: config?.theme ?? 'dark',
    wordCount: 0,
    charCount: 0,
    readingTime: 0,
    slashMenuOpen: false,
    slashMenuPosition: { x: 0, y: 0 },
    slashMenuFilter: '',
    linkEditorOpen: false,
    linkEditorPosition: { x: 0, y: 0 },
    imagePanelOpen: false,
    selectedImage: null,
    imageSeoData: createDefaultImageSeoData(),
  };
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .substring(0, 80);
}

export function computeWordCount(html: string): number {
  const div = document.createElement('div');
  div.innerHTML = html;
  const text = div.textContent || '';
  const words = text.trim().split(/\s+/).filter(Boolean);
  return words.length;
}

export function computeCharCount(html: string): number {
  const div = document.createElement('div');
  div.innerHTML = html;
  return (div.textContent || '').length;
}

export function computeReadingTime(wordCount: number): number {
  return Math.max(1, Math.ceil(wordCount / 238));
}
