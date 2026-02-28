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

export class RestAdapter implements EditorAdapter {
  private baseUrl: string;
  private headers: Record<string, string>;
  private endpoints: {
    posts: string;
    media: string;
    categories: string;
    tags: string;
  };

  constructor(config: RestAdapterConfig) {
    this.baseUrl = config.baseUrl.replace(/\/$/, '');
    this.headers = {
      'Content-Type': 'application/json',
      ...(config.headers || {}),
    };
    this.endpoints = {
      posts: config.endpoints?.posts ?? '/posts',
      media: config.endpoints?.media ?? '/media',
      categories: config.endpoints?.categories ?? '/categories',
      tags: config.endpoints?.tags ?? '/tags',
    };
  }

  async savePost(doc: PostDocument): Promise<PostDocument> {
    const url = `${this.baseUrl}${this.endpoints.posts}${doc.id ? `/${doc.id}` : ''}`;
    const method = doc.id ? 'PUT' : 'POST';

    const response = await fetch(url, {
      method,
      headers: this.headers,
      body: JSON.stringify(doc),
    });

    if (!response.ok) {
      throw new Error(`Save failed: ${response.status} ${response.statusText}`);
    }

    const saved = await response.json() as PostDocument;
    return saved;
  }

  async loadPost(id: string): Promise<PostDocument | null> {
    const url = `${this.baseUrl}${this.endpoints.posts}/${id}`;

    const response = await fetch(url, {
      method: 'GET',
      headers: this.headers,
    });

    if (response.status === 404) return null;

    if (!response.ok) {
      throw new Error(`Load failed: ${response.status} ${response.statusText}`);
    }

    const doc = await response.json() as PostDocument;
    return doc;
  }

  async deletePost(id: string): Promise<boolean> {
    const url = `${this.baseUrl}${this.endpoints.posts}/${id}`;

    const response = await fetch(url, {
      method: 'DELETE',
      headers: this.headers,
    });

    if (!response.ok) {
      throw new Error(`Delete failed: ${response.status} ${response.statusText}`);
    }

    return true;
  }

  async uploadImage(file: File): Promise<{ url: string; id: string }> {
    const url = `${this.baseUrl}${this.endpoints.media}`;
    const formData = new FormData();
    formData.append('file', file);

    const headers = { ...this.headers };
    delete headers['Content-Type'];

    const response = await fetch(url, {
      method: 'POST',
      headers,
      body: formData,
    });

    if (!response.ok) {
      throw new Error(`Upload failed: ${response.status} ${response.statusText}`);
    }

    const result = await response.json() as { url: string; id: string };
    return result;
  }

  async getCategories(): Promise<string[]> {
    const url = `${this.baseUrl}${this.endpoints.categories}`;

    const response = await fetch(url, {
      method: 'GET',
      headers: this.headers,
    });

    if (!response.ok) {
      throw new Error(`Categories fetch failed: ${response.status} ${response.statusText}`);
    }

    const categories = await response.json() as string[];
    return categories;
  }

  async getTags(): Promise<string[]> {
    const url = `${this.baseUrl}${this.endpoints.tags}`;

    const response = await fetch(url, {
      method: 'GET',
      headers: this.headers,
    });

    if (!response.ok) {
      throw new Error(`Tags fetch failed: ${response.status} ${response.statusText}`);
    }

    const tags = await response.json() as string[];
    return tags;
  }
}
