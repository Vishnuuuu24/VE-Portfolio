export interface VideoPreloader {
  load(): Promise<void>;
  onProgress(callback: (progress: number) => void): void;
  getBlob(): Blob;
}

export const createVideoPreloader = (url: string): VideoPreloader => {
  let blob: Blob | null = null;
  let progressCallback: ((progress: number) => void) | null = null;

  return {
    async load(): Promise<void> {
      try {
        const response = await fetch(url);
        
        if (!response.body) {
          throw new Error('ReadableStream not supported');
        }

        const contentLength = Number(response.headers.get('content-length'));
        let loaded = 0;
        
        const reader = response.body.getReader();
        const chunks: Uint8Array[] = [];

        while (true) {
          const { done, value } = await reader.read();
          
          if (done) break;
          
          chunks.push(value);
          loaded += value.length;

          if (progressCallback && contentLength) {
            progressCallback((loaded / contentLength) * 100);
          }
        }

        const chunksAll = new Uint8Array(loaded);
        let position = 0;
        for (const chunk of chunks) {
          chunksAll.set(chunk, position);
          position += chunk.length;
        }

        blob = new Blob([chunksAll], { type: 'video/mp4' });
      } catch (error) {
        console.error('Video preload failed:', error);
        throw error;
      }
    },

    onProgress(callback: (progress: number) => void): void {
      progressCallback = callback;
    },

    getBlob(): Blob {
      if (!blob) {
        throw new Error('Video not loaded');
      }
      return blob;
    }
  };
};