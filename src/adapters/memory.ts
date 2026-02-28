import type { PostDocument } from '../core/types';
import type { EditorAdapter } from './adapter';

export class MemoryAdapter implements EditorAdapter {
  private posts: Map<string, PostDocument> = new Map();
  private categories: string[] = ['Trading Strategies', 'Market Analysis', 'Options', 'Technical Analysis', 'Education'];
  private tags: string[] = ['swings', 'options', 'stocks', 'breakout', 'momentum', 'earnings'];
  private imageCounter = 0;

  async savePost(doc: PostDocument): Promise<PostDocument> {
    const saved: PostDocument = {
      ...doc,
      updatedAt: new Date(),
    };
    this.posts.set(saved.id, saved);
    return saved;
  }

  async loadPost(id: string): Promise<PostDocument | null> {
    return this.posts.get(id) ?? null;
  }

  async deletePost(id: string): Promise<boolean> {
    return this.posts.delete(id);
  }

  async uploadImage(file: File): Promise<{ url: string; id: string }> {
    this.imageCounter++;
    const id = `img_${this.imageCounter}_${Date.now()}`;
    const url = URL.createObjectURL(file);
    return { url, id };
  }

  async getCategories(): Promise<string[]> {
    return [...this.categories];
  }

  async getTags(): Promise<string[]> {
    return [...this.tags];
  }
}
