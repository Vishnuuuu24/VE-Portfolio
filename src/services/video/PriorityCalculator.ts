import { VideoMetadata, VideoLoadPriority } from '../../types/video';

export const calculatePriority = (video: VideoMetadata): number => {
  let priority = 0;

  // Base priority from explicit setting
  switch (video.priority) {
    case VideoLoadPriority.HIGH:
      priority += 100;
      break;
    case VideoLoadPriority.MEDIUM:
      priority += 50;
      break;
    case VideoLoadPriority.LOW:
      priority += 25;
      break;
  }

  // Adjust based on sequence
  priority += Math.max(0, 100 - video.sequence * 10);

  // Adjust based on file size (prefer smaller files first)
  if (video.fileSize) {
    priority += Math.max(0, 50 - (video.fileSize / (1024 * 1024)) * 2);
  }

  // Boost priority for previously viewed videos
  if (video.viewCount && video.viewCount > 0) {
    priority += Math.min(25, video.viewCount * 5);
  }

  return priority;
};