import { VideoLoadPriority, VideoMetadata, PreloadStatus } from '../../types/video';
import { createVideoPreloader } from './VideoPreloader';
import { VideoCache } from './VideoCache';
import { NetworkMonitor } from './NetworkMonitor';
import { calculatePriority } from './PriorityCalculator';

export class VideoPreloadManager {
  private static instance: VideoPreloadManager;
  private cache: VideoCache;
  private networkMonitor: NetworkMonitor;
  private loadQueue: VideoMetadata[] = [];
  private currentLoads = 0;
  private readonly MAX_CONCURRENT_LOADS = 3;

  private constructor() {
    this.cache = new VideoCache();
    this.networkMonitor = new NetworkMonitor();
  }

  static getInstance(): VideoPreloadManager {
    if (!VideoPreloadManager.instance) {
      VideoPreloadManager.instance = new VideoPreloadManager();
    }
    return VideoPreloadManager.instance;
  }

  async initializePreload(videos: VideoMetadata[]): Promise<void> {
    const prioritizedVideos = await this.prioritizeVideos(videos);
    this.loadQueue = prioritizedVideos;
    this.startPreloading();
  }

  private async prioritizeVideos(videos: VideoMetadata[]): Promise<VideoMetadata[]> {
    return videos.sort((a, b) => {
      const priorityA = calculatePriority(a);
      const priorityB = calculatePriority(b);
      return priorityB - priorityA;
    });
  }

  private async startPreloading(): Promise<void> {
    while (this.currentLoads < this.MAX_CONCURRENT_LOADS && this.loadQueue.length > 0) {
      const video = this.loadQueue.shift();
      if (video) {
        this.currentLoads++;
        this.preloadVideo(video);
      }
    }
  }

  private async preloadVideo(video: VideoMetadata): Promise<void> {
    try {
      const preloader = createVideoPreloader(video.src);
      
      preloader.onProgress((progress) => {
        this.updateLoadProgress(video.id, progress);
      });

      await preloader.load();
      this.cache.store(video.id, preloader.getBlob());
      
    } catch (error) {
      console.error(`Failed to preload video ${video.id}:`, error);
      this.handleLoadError(video);
    } finally {
      this.currentLoads--;
      this.startPreloading();
    }
  }

  private handleLoadError(video: VideoMetadata): void {
    if (this.networkMonitor.isOnline()) {
      // Retry with lower quality if available
      const lowerQualityUrl = this.getLowerQualityUrl(video.src);
      if (lowerQualityUrl) {
        this.loadQueue.unshift({ ...video, src: lowerQualityUrl });
      }
    } else {
      // Re-queue for later attempt when network is restored
      this.loadQueue.push(video);
    }
  }

  private getLowerQualityUrl(url: string): string | null {
    const qualityMatch = url.match(/quality=(\d+)/);
    if (qualityMatch) {
      const currentQuality = parseInt(qualityMatch[1]);
      const newQuality = Math.floor(currentQuality * 0.75);
      if (newQuality >= 20) {
        return url.replace(/quality=\d+/, `quality=${newQuality}`);
      }
    }
    return null;
  }

  getPreloadedVideo(id: string): Blob | null {
    return this.cache.retrieve(id);
  }
}