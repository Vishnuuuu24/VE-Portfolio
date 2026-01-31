import { useState, useEffect, RefObject } from 'react';
import { useIsMobile } from './useIsMobile';

export const useVideoProgress = (videoRef: RefObject<HTMLVideoElement>) => {
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isProgressBarVisible, setIsProgressBarVisible] = useState(false);
  const isMobile = useIsMobile();

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleTimeUpdate = () => {
      if (!isDragging) {
        setProgress((video.currentTime / video.duration) * 100);
      }
    };

    const handleLoadedMetadata = () => {
      setDuration(video.duration);
    };

    video.addEventListener('timeupdate', handleTimeUpdate);
    video.addEventListener('loadedmetadata', handleLoadedMetadata);

    return () => {
      video.removeEventListener('timeupdate', handleTimeUpdate);
      video.removeEventListener('loadedmetadata', handleLoadedMetadata);
    };
  }, [videoRef, isDragging]);

  const handleProgressBarInteraction = (e: React.MouseEvent | React.TouchEvent) => {
    const video = videoRef.current;
    if (!video) return;

    const rect = (e.currentTarget as HTMLDivElement).getBoundingClientRect();
    const x = ('touches' in e ? e.touches[0].clientX : e.clientX) - rect.left;
    const percentage = (x / rect.width) * 100;
    const newTime = (percentage / 100) * video.duration;

    if (newTime >= 0 && newTime <= video.duration) {
      video.currentTime = newTime;
      setProgress(percentage);
    }
  };

  return {
    progress,
    duration,
    isDragging,
    setIsDragging,
    isProgressBarVisible,
    setIsProgressBarVisible,
    handleProgressBarInteraction
  };
};