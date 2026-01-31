import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useVideoControls } from '../hooks/useVideoControls';
import { useIsMobile } from '../hooks/useIsMobile';

interface VideoPlayerProps {
  src: string;
  title: string;
  description: string;
  onOpenModal: (currentTime: number, isPlaying: boolean, isMuted: boolean) => void;
}

/**
 * VideoPlayer - Premium video card with glass effect
 */
const VideoPlayer: React.FC<VideoPlayerProps> = ({
  src,
  title,
  description,
  onOpenModal
}) => {
  const {
    videoRef,
    isPlaying,
    isMuted,
    isLoading,
    togglePlay,
    toggleMute
  } = useVideoControls({
    initialIsMuted: true,
    isExpanded: false
  });
  const isMobile = useIsMobile();
  const [isHovered, setIsHovered] = useState(false);

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (videoRef.current) {
      const currentTime = videoRef.current.currentTime;
      onOpenModal(currentTime, isPlaying, false);
    }
  };

  return (
    <motion.div
      className="relative group cursor-pointer h-full"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Card container */}
      <div
        className="relative rounded-2xl overflow-hidden"
        style={{
          backgroundColor: 'var(--bg-elevated)',
          border: '1px solid var(--border-subtle)',
        }}
      >
        {/* Video container */}
        <div
          className="relative aspect-video cursor-pointer"
          onClick={handleClick}
        >
          {/* Loading state */}
          {isLoading && (
            <div
              className="absolute inset-0 flex items-center justify-center z-10"
              style={{ backgroundColor: 'var(--bg-elevated)' }}
            >
              <div
                className="w-6 h-6 border-2 border-t-transparent rounded-full animate-spin"
                style={{ borderColor: 'var(--text-muted)', borderTopColor: 'transparent' }}
              />
            </div>
          )}

          <video
            ref={videoRef}
            className="w-full h-full object-cover"
            muted={isMuted}
            playsInline
            preload="metadata"
            controlsList="nodownload"
            onContextMenu={(e) => e.preventDefault()}
          >
            <source src={`${src}?quality=auto`} type="video/mp4" />
          </video>

          {/* Overlay gradient */}
          <div
            className="absolute inset-0 transition-opacity duration-300"
            style={{
              background: 'linear-gradient(to top, rgba(12, 12, 12, 0.8) 0%, transparent 50%)',
              opacity: isHovered ? 1 : 0.6
            }}
          />

          {/* Play button */}
          <motion.div
            className="absolute inset-0 flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: isHovered && !isPlaying ? 1 : 0 }}
            transition={{ duration: 0.2 }}
          >
            <div
              className="w-14 h-14 rounded-full flex items-center justify-center transition-transform"
              style={{
                backgroundColor: 'rgba(235, 232, 228, 0.1)',
                backdropFilter: 'blur(10px)',
                border: '1px solid var(--border-subtle)'
              }}
            >
              <svg width="14" height="16" viewBox="0 0 12 14" fill="none">
                <path d="M0 0L12 7L0 14V0Z" fill="var(--text-primary)" />
              </svg>
            </div>
          </motion.div>
        </div>

        {/* Info section */}
        <div className="p-5">
          <h3
            className="font-light text-lg"
            style={{ color: 'var(--text-primary)' }}
          >
            {title}
          </h3>
          <p
            className="mt-2 text-sm line-clamp-2"
            style={{ color: 'var(--text-secondary)' }}
          >
            {description}
          </p>

          {/* Controls */}
          <div className="flex items-center justify-between mt-4">
            <button
              onClick={(e) => { e.stopPropagation(); togglePlay(); }}
              className="flex items-center gap-2 text-sm transition-colors"
              style={{ color: 'var(--text-muted)' }}
              onMouseEnter={(e) => e.currentTarget.style.color = 'var(--text-primary)'}
              onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-muted)'}
            >
              {isPlaying ? (
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <rect x="6" y="4" width="4" height="16" rx="1" />
                  <rect x="14" y="4" width="4" height="16" rx="1" />
                </svg>
              ) : (
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M8 5v14l11-7L8 5z" />
                </svg>
              )}
              {isPlaying ? 'Pause' : 'Preview'}
            </button>

            <button
              onClick={(e) => { e.stopPropagation(); toggleMute(); }}
              className="p-2 rounded-full transition-colors"
              style={{ color: 'var(--text-muted)' }}
              onMouseEnter={(e) => e.currentTarget.style.color = 'var(--text-primary)'}
              onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-muted)'}
            >
              {isMuted ? (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M11 5L6 9H2v6h4l5 4V5z" />
                  <line x1="23" y1="9" x2="17" y2="15" />
                  <line x1="17" y1="9" x2="23" y2="15" />
                </svg>
              ) : (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M11 5L6 9H2v6h4l5 4V5z" />
                  <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Ambient glow on hover */}
      <motion.div
        className="absolute -inset-6 -z-10 rounded-3xl pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(168, 152, 120, 0.06) 0%, transparent 70%)',
          filter: 'blur(30px)'
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: isHovered ? 1 : 0 }}
        transition={{ duration: 0.4 }}
      />
    </motion.div>
  );
};

export default VideoPlayer;