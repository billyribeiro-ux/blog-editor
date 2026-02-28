import type { PostDocument } from '../core/types';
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
