export class VideoCache {
  private cache: Map<string, Blob>;
  private maxSize: number;
  private currentSize: number;

  constructor(maxSizeMB: number = 500) {
    this.cache = new Map();
    this.maxSize = maxSizeMB * 1024 * 1024; // Convert to bytes
    this.currentSize = 0;
  }

  store(id: string, blob: Blob): void {
    const size = blob.size;
    
    // Make space if needed
    while (this.currentSize + size > this.maxSize && this.cache.size > 0) {
      const [oldestId] = this.cache.keys();
      this.remove(oldestId);
    }

    this.cache.set(id, blob);
    this.currentSize += size;
  }

  retrieve(id: string): Blob | null {
    return this.cache.get(id) || null;
  }

  remove(id: string): void {
    const blob = this.cache.get(id);
    if (blob) {
      this.currentSize -= blob.size;
      this.cache.delete(id);
    }
  }

  clear(): void {
    this.cache.clear();
    this.currentSize = 0;
  }
}