import type { PostDocument } from '../core/types';
import type { EditorAdapter } from './adapter';
export declare class MemoryAdapter implements EditorAdapter {
    private posts;
    private categories;
    private tags;
    private imageCounter;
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
