import { VideoInitOptions } from '../types/video';

export const initializeVideo = (
  video: HTMLVideoElement,
  options: VideoInitOptions
) => {
  const { initialTime, initialIsMuted, isMobile } = options;
  
  video.currentTime = initialTime;
  video.muted = initialIsMuted;
  video.preload = 'auto'; // Force preload
  video.setAttribute('playsinline', '');
  video.setAttribute('webkit-playsinline', '');
  
  // Set quality to auto for Cloudinary videos
  if (video.src.includes('cloudinary.com')) {
    const url = new URL(video.src);
    if (!url.searchParams.has('quality')) {
      url.searchParams.set('quality', 'auto');
    }
    video.src = url.toString();
  }

  // Enable hardware acceleration
  video.style.transform = 'translateZ(0)';
  
  if (isMobile) {
    setupMobilePlayback(video);
  }
};

export const setupMobilePlayback = (video: HTMLVideoElement) => {
  // Force low initial quality on mobile
  if (video.src.includes('cloudinary.com')) {
    const url = new URL(video.src);
    url.searchParams.set('quality', '40');
    video.src = url.toString();
  }
  
  // Additional mobile optimizations
  video.setAttribute('x-webkit-airplay', 'allow');
  video.setAttribute('x5-video-player-type', 'h5');
  video.setAttribute('x5-video-player-fullscreen', 'true');
};