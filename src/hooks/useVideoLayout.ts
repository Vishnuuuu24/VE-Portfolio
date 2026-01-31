import { useState, useEffect } from 'react';

interface Video {
  src: string;
  title: string;
  description: string;
}

interface VideoWithLayout extends Video {
  isVertical: boolean;
}

export const useVideoLayout = (videos: Video[]) => {
  const [gridItems, setGridItems] = useState<VideoWithLayout[]>([]);

  useEffect(() => {
    const checkVideoOrientation = async (video: Video): Promise<VideoWithLayout> => {
      return new Promise((resolve) => {
        const videoEl = document.createElement('video');
        videoEl.src = video.src;
        
        videoEl.onloadedmetadata = () => {
          const isVertical = videoEl.videoHeight > videoEl.videoWidth;
          resolve({
            ...video,
            isVertical
          });
        };

        // Fallback in case metadata fails to load
        videoEl.onerror = () => {
          resolve({
            ...video,
            isVertical: false
          });
        };
      });
    };

    const initializeLayout = async () => {
      const items = await Promise.all(videos.map(checkVideoOrientation));
      
      // Optimize layout by arranging vertical videos first
      const verticalVideos = items.filter(item => item.isVertical);
      const horizontalVideos = items.filter(item => !item.isVertical);
      
      setGridItems([...verticalVideos, ...horizontalVideos]);
    };

    initializeLayout();
  }, [videos]);

  return { gridItems };
};