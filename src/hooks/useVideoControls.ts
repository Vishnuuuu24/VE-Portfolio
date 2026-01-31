import { useRef, useState, useCallback, useEffect } from 'react';
import { useIsMobile } from './useIsMobile';
import { VideoEventHandlers } from '../types/video';
import { initializeVideo, setupMobilePlayback } from '../utils/videoUtils';

interface UseVideoControlsOptions {
  initialTime?: number;
  initialIsPlaying?: boolean;
  initialIsMuted?: boolean;
  isExpanded?: boolean;
}

export const useVideoControls = (options: UseVideoControlsOptions = {}) => {
  const {
    initialTime = 0,
    initialIsPlaying = false,
    initialIsMuted = true,
    isExpanded = false
  } = options;

  const videoRef = useRef<HTMLVideoElement>(null);
  const playAttemptRef = useRef<number>(0);
  const [isPlaying, setIsPlaying] = useState(initialIsPlaying);
  const [isMuted, setIsMuted] = useState(initialIsMuted);
  const [isEnded, setIsEnded] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const isMobile = useIsMobile();

  // Initialize video when ref is available
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const initVideo = async () => {
      try {
        await initializeVideo(video, {
          initialTime,
          initialIsMuted,
          isMobile
        });

        // Set initial states after initialization
        setIsMuted(video.muted);
        setIsLoading(false);
        setError(null);

        if (initialIsPlaying) {
          playVideo();
        }
      } catch (err) {
        console.error('Video initialization failed:', err);
        setError('Failed to initialize video');
        setIsLoading(false);
      }
    };

    initVideo();
  }, [initialTime, initialIsMuted, initialIsPlaying, isMobile]);

  const playVideo = useCallback(async () => {
    const video = videoRef.current;
    if (!video) return;
    
    const currentAttempt = ++playAttemptRef.current;
    setIsLoading(true);
    
    try {
      // Wait for metadata if needed
      if (video.readyState < 1) {
        await new Promise<void>((resolve) => {
          const handler = () => {
            video.removeEventListener('loadedmetadata', handler);
            resolve();
          };
          video.addEventListener('loadedmetadata', handler);
        });
      }

      // Check if this attempt is still valid
      if (currentAttempt !== playAttemptRef.current || !videoRef.current) return;

      await video.play();
      setIsPlaying(true);
      setIsLoading(false);
      setError(null);
    } catch (err) {
      // Only handle error if this is still the current attempt
      if (currentAttempt === playAttemptRef.current && videoRef.current) {
        console.error('Playback failed:', err);
        
        // Try muted playback as fallback
        if (!video.muted) {
          video.muted = true;
          setIsMuted(true);
          try {
            await video.play();
            setIsPlaying(true);
            setIsLoading(false);
            setError(null);
            return;
          } catch (mutedErr) {
            console.error('Muted playback failed:', mutedErr);
          }
        }
        
        setIsPlaying(false);
        setIsLoading(false);
        setError('Unable to play video');
      }
    }
  }, []);

  const forcePlay = useCallback(async () => {
    const video = videoRef.current;
    if (!video) return;

    setIsEnded(false);
    if (isEnded) {
      video.currentTime = 0;
    }
    
    await playVideo();
  }, [isEnded, playVideo]);

  const forceUnmute = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    
    video.muted = false;
    setIsMuted(false);
  }, []);

  const togglePlay = useCallback((e?: React.MouseEvent) => {
    e?.stopPropagation();
    const video = videoRef.current;
    if (!video) return;

    if (isPlaying) {
      video.pause();
      setIsPlaying(false);
    } else {
      playVideo();
    }
  }, [isPlaying, playVideo]);

  const toggleMute = useCallback((e?: React.MouseEvent) => {
    e?.stopPropagation();
    const video = videoRef.current;
    if (!video) return;

    const newMutedState = !isMuted;
    video.muted = newMutedState;
    setIsMuted(newMutedState);

    // Auto-play on unmute for mobile
    if (isMobile && !newMutedState && !isPlaying) {
      playVideo();
    }
  }, [isMuted, isMobile, isPlaying, playVideo]);

  const replay = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    
    video.currentTime = 0;
    setIsEnded(false);
    playVideo();
  }, [playVideo]);

  // Event handlers
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handlers: VideoEventHandlers = {
      ended: () => {
        setIsEnded(true);
        setIsPlaying(false);
      },
      loadeddata: () => {
        setIsLoading(false);
        setError(null);
      },
      error: () => {
        setIsLoading(false);
        setError('Video failed to load');
        setIsPlaying(false);
      },
      stalled: () => {
        if (isPlaying) setIsLoading(true);
      },
      playing: () => {
        setIsLoading(false);
        setError(null);
      },
      waiting: () => {
        if (isPlaying) setIsLoading(true);
      },
      canplay: () => {
        setIsLoading(false);
        setError(null);
      }
    };

    // Attach event listeners
    Object.entries(handlers).forEach(([event, handler]) => {
      video.addEventListener(event, handler);
    });

    return () => {
      // Clean up event listeners
      if (videoRef.current) {
        Object.entries(handlers).forEach(([event, handler]) => {
          video.removeEventListener(event, handler);
        });
      }
    };
  }, [isPlaying]);

  return {
    videoRef,
    isPlaying,
    isMuted,
    isEnded,
    isLoading,
    error,
    togglePlay,
    toggleMute,
    replay,
    forcePlay,
    forceUnmute
  };
};