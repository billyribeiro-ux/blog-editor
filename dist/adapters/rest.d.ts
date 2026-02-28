import type { PostDocument } from '../core/types';
import type { EditorAdapter } from './adapter';
interface RestAdapterConfig {
    baseUrl: string;
    headers?: Record<string, string>;
    endpoints?: {
        posts?: string;
        media?: string;
        categories?: string;
        tags?: string;
    };
}
export declare class RestAdapter implements EditorAdapter {
    private baseUrl;
    private headers;
    private endpoints;
    constructor(config: RestAdapterConfig);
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
export {};
