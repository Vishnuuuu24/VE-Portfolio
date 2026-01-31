import React, { useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useVideoControls } from '../hooks/useVideoControls';
import { useVideoProgress } from '../hooks/useVideoProgress';
import { useKeyboardControls } from '../hooks/useKeyboardControls';

interface VideoModalProps {
  isOpen: boolean;
  onClose: () => void;
  video: {
    src: string;
    title: string;
    description: string;
  };
  onNext: () => void;
  onPrevious: () => void;
  hasNext: boolean;
  hasPrevious: boolean;
  initialTime?: number;
  initialIsPlaying?: boolean;
  initialIsMuted?: boolean;
}

/**
 * VideoModal - Theater mode video player
 * Minimal, cinematic, immersive
 */
export const VideoModal: React.FC<VideoModalProps> = ({
  isOpen,
  onClose,
  video,
  onNext,
  onPrevious,
  hasNext,
  hasPrevious,
  initialTime = 0,
  initialIsPlaying = true,
  initialIsMuted = false
}) => {
  const {
    videoRef,
    isPlaying,
    isMuted,
    isEnded,
    togglePlay,
    toggleMute,
    replay,
    forcePlay,
    forceUnmute
  } = useVideoControls({
    initialTime,
    initialIsPlaying: true,
    initialIsMuted: false,
    isExpanded: true
  });

  const {
    progress,
    isDragging,
    setIsDragging,
    isProgressBarVisible,
    setIsProgressBarVisible,
    handleProgressBarInteraction
  } = useVideoProgress(videoRef);

  useEffect(() => {
    if (videoRef.current) {
      forcePlay();
      forceUnmute();
    }
  }, [video.src, forcePlay, forceUnmute]);

  useKeyboardControls({
    isOpen,
    onClose,
    onSpacePress: togglePlay,
    onLeftPress: hasPrevious ? onPrevious : undefined,
    onRightPress: hasNext ? onNext : undefined
  });

  const handleMouseMove = useCallback(() => {
    setIsProgressBarVisible(true);
  }, [setIsProgressBarVisible]);

  const handleMouseLeave = useCallback(() => {
    if (!isDragging) {
      setIsProgressBarVisible(false);
    }
  }, [isDragging, setIsProgressBarVisible]);

  const handleProgressMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    handleProgressBarInteraction(e);

    const handleMouseMove = (e: MouseEvent) => {
      handleProgressBarInteraction(e as unknown as React.MouseEvent);
    };

    const handleMouseUp = () => {
      setIsDragging(false);
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ backgroundColor: 'var(--bg-void)' }}
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="relative max-w-6xl w-full rounded-2xl overflow-hidden"
            style={{
              backgroundColor: 'var(--bg-elevated)',
              border: '1px solid var(--border-subtle)'
            }}
            onClick={e => e.stopPropagation()}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
          >
            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-10 p-2 rounded-full transition-colors"
              style={{
                backgroundColor: 'rgba(12, 12, 12, 0.8)',
                color: 'var(--text-secondary)'
              }}
              onMouseEnter={(e) => e.currentTarget.style.color = 'var(--text-primary)'}
              onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}
              aria-label="Close video"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>

            {/* Video container */}
            <div className="relative aspect-video group" onClick={togglePlay}>
              <video
                ref={videoRef}
                src={`${video.src}?quality=auto`}
                className="w-full h-full object-contain"
                style={{ backgroundColor: 'var(--bg-void)' }}
                playsInline
                preload="auto"
              />

              {/* Center play/replay button */}
              <AnimatePresence>
                {(!isPlaying || isEnded) && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="absolute inset-0 flex items-center justify-center"
                  >
                    <button
                      onClick={(e) => { e.stopPropagation(); isEnded ? replay() : togglePlay(); }}
                      className="w-16 h-16 rounded-full flex items-center justify-center transition-transform hover:scale-110"
                      style={{
                        backgroundColor: 'rgba(235, 232, 228, 0.1)',
                        backdropFilter: 'blur(10px)',
                        border: '1px solid var(--border-subtle)'
                      }}
                    >
                      {isEnded ? (
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--text-primary)" strokeWidth="1.5">
                          <path d="M1 4v6h6M23 20v-6h-6" />
                          <path d="M20.49 9A9 9 0 0 0 5.64 5.64L1 10m22 4l-4.64 4.36A9 9 0 0 1 3.51 15" />
                        </svg>
                      ) : (
                        <svg width="18" height="20" viewBox="0 0 12 14" fill="var(--text-primary)">
                          <path d="M0 0L12 7L0 14V0Z" />
                        </svg>
                      )}
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Progress bar */}
              <motion.div
                className="absolute bottom-0 left-0 right-0 h-1 cursor-pointer"
                style={{ backgroundColor: 'rgba(235, 232, 228, 0.1)' }}
                initial={{ opacity: 0 }}
                animate={{ opacity: isProgressBarVisible || isDragging ? 1 : 0 }}
                onMouseDown={handleProgressMouseDown}
              >
                <motion.div
                  className="h-full"
                  style={{
                    backgroundColor: 'var(--accent-brass)',
                    width: `${progress}%`
                  }}
                />
              </motion.div>

              {/* Bottom controls overlay */}
              <motion.div
                className="absolute inset-x-0 bottom-0 p-6"
                style={{
                  background: 'linear-gradient(to top, rgba(5, 5, 5, 0.9) 0%, transparent 100%)'
                }}
                initial={{ opacity: 0 }}
                animate={{ opacity: isProgressBarVisible ? 1 : 0 }}
              >
                <div className="flex items-end justify-between gap-4">
                  <div>
                    <h3
                      className="text-lg font-light"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {video.title}
                    </h3>
                    <p
                      className="text-sm mt-1"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {video.description}
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      onClick={(e) => { e.stopPropagation(); toggleMute(); }}
                      className="p-2 rounded-full transition-colors"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {isMuted ? (
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                          <path d="M11 5L6 9H2v6h4l5 4V5z" />
                          <line x1="23" y1="9" x2="17" y2="15" />
                          <line x1="17" y1="9" x2="23" y2="15" />
                        </svg>
                      ) : (
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                          <path d="M11 5L6 9H2v6h4l5 4V5z" />
                          <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07" />
                        </svg>
                      )}
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Navigation buttons */}
            <div className="absolute top-1/2 -translate-y-1/2 left-4 right-4 flex justify-between pointer-events-none">
              {hasPrevious && (
                <button
                  onClick={(e) => { e.stopPropagation(); onPrevious(); }}
                  className="p-3 rounded-full pointer-events-auto transition-all"
                  style={{
                    backgroundColor: 'rgba(12, 12, 12, 0.8)',
                    color: 'var(--text-secondary)',
                    border: '1px solid var(--border-subtle)'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.color = 'var(--text-primary)'}
                  onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M15 18l-6-6 6-6" />
                  </svg>
                </button>
              )}
              <div />
              {hasNext && (
                <button
                  onClick={(e) => { e.stopPropagation(); onNext(); }}
                  className="p-3 rounded-full pointer-events-auto transition-all"
                  style={{
                    backgroundColor: 'rgba(12, 12, 12, 0.8)',
                    color: 'var(--text-secondary)',
                    border: '1px solid var(--border-subtle)'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.color = 'var(--text-primary)'}
                  onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M9 18l6-6-6-6" />
                  </svg>
                </button>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default VideoModal;