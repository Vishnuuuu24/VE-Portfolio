interface MediaOptions {
  quality?: number;
  format?: string;
  width?: number;
  height?: number;
}

export const optimizeVideoUrl = (url: string, options: MediaOptions = {}): string => {
  if (!url.includes('cloudinary.com')) return url;

  const videoUrl = new URL(url);
  
  // Set optimal video codec for Safari
  videoUrl.searchParams.set('vc', 'h264');
  videoUrl.searchParams.set('ac', 'aac');

  // Adaptive quality based on network conditions
  if (navigator.connection) {
    const effectiveType = (navigator.connection as any).effectiveType;
    switch (effectiveType) {
      case '4g':
        videoUrl.searchParams.set('quality', '80');
        break;
      case '3g':
        videoUrl.searchParams.set('quality', '60');
        break;
      default:
        videoUrl.searchParams.set('quality', '40');
    }
  }

  // Apply custom options
  if (options.quality) {
    videoUrl.searchParams.set('quality', options.quality.toString());
  }
  if (options.width) {
    videoUrl.searchParams.set('w', options.width.toString());
  }
  if (options.height) {
    videoUrl.searchParams.set('h', options.height.toString());
  }

  return videoUrl.toString();
};

export const optimizeImageUrl = (url: string, options: MediaOptions = {}): string => {
  if (!url.includes('cloudinary.com')) return url;

  const imageUrl = new URL(url);
  
  // Set optimal format for Safari
  imageUrl.searchParams.set('f', 'auto');
  
  // Enable progressive loading
  imageUrl.searchParams.set('fl', 'progressive');

  // Apply custom options
  if (options.quality) {
    imageUrl.searchParams.set('q', options.quality.toString());
  }

  return imageUrl.toString();
};