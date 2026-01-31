import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import Section from './Section';
import VideoPlayer from './VideoPlayer';
import { VideoModal } from './VideoModal';
import { videos } from '../data/videos';

/**
 * Work - Theatrical portfolio showcase
 * Horizontal scroll gallery with film strip navigation
 */
const Work: React.FC = () => {
  const [selectedVideoIndex, setSelectedVideoIndex] = useState<number | null>(null);
  const [videoState, setVideoState] = useState({
    currentTime: 0,
    isPlaying: false,
    isMuted: true
  });
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const [headerRef, headerInView] = useInView({
    threshold: 0.3,
    triggerOnce: true
  });

  const handleOpenModal = (index: number, currentTime: number, isPlaying: boolean, isMuted: boolean) => {
    setSelectedVideoIndex(index);
    setVideoState({ currentTime, isPlaying, isMuted });
  };

  const handleCloseModal = () => {
    setSelectedVideoIndex(null);
  };

  const handleNext = () => {
    if (selectedVideoIndex !== null && selectedVideoIndex < videos.length - 1) {
      setSelectedVideoIndex(selectedVideoIndex + 1);
      setVideoState({ currentTime: 0, isPlaying: true, isMuted: videoState.isMuted });
    }
  };

  const handlePrevious = () => {
    if (selectedVideoIndex !== null && selectedVideoIndex > 0) {
      setSelectedVideoIndex(selectedVideoIndex - 1);
      setVideoState({ currentTime: 0, isPlaying: true, isMuted: videoState.isMuted });
    }
  };

  // Handle scroll position for film strip indicator
  const handleScroll = () => {
    if (!scrollContainerRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
    const scrollProgress = scrollLeft / (scrollWidth - clientWidth);
    const newIndex = Math.round(scrollProgress * (videos.length - 1));
    setActiveIndex(newIndex);
  };

  // Scroll to specific video
  const scrollToVideo = (index: number) => {
    if (!scrollContainerRef.current) return;
    const cardWidth = 380 + 24; // Card width + gap
    scrollContainerRef.current.scrollTo({
      left: index * cardWidth,
      behavior: 'smooth'
    });
  };

  return (
    <Section id="work">
      <div className="container mx-auto px-6">
        {/* Section header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 30 }}
          animate={headerInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
        >
          <span
            className="text-caption uppercase tracking-[0.2em]"
            style={{ color: 'var(--text-muted)' }}
          >
            Portfolio
          </span>
          <h2
            className="text-heading text-3xl md:text-4xl mt-2"
            style={{ color: 'var(--text-primary)' }}
          >
            Selected Work
          </h2>
          <p
            className="mt-4 max-w-lg"
            style={{ color: 'var(--text-secondary)' }}
          >
            A curated collection of cinematic projects spanning commercials,
            event coverage, and brand storytelling.
          </p>
        </motion.div>
      </div>

      {/* Horizontal scroll gallery */}
      <motion.div
        className="mt-12"
        initial={{ opacity: 0 }}
        animate={headerInView ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
      >
        <div
          ref={scrollContainerRef}
          className="flex gap-6 overflow-x-auto pb-8 px-6 scroll-smooth"
          onScroll={handleScroll}
          style={{
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
            WebkitOverflowScrolling: 'touch'
          }}
        >
          {/* Hide scrollbar */}
          <style>{`
            #work div::-webkit-scrollbar {
              display: none;
            }
          `}</style>

          {videos.map((video, index) => (
            <motion.div
              key={index}
              className="flex-shrink-0"
              style={{ width: '380px' }}
              initial={{ opacity: 0, y: 30 }}
              animate={headerInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
            >
              <VideoPlayer
                {...video}
                onOpenModal={(currentTime, isPlaying, isMuted) =>
                  handleOpenModal(index, currentTime, isPlaying, isMuted)
                }
              />
            </motion.div>
          ))}
        </div>

        {/* Film strip navigation */}
        <div className="container mx-auto px-6 mt-6">
          <div className="flex items-center justify-center gap-2">
            {videos.map((_, index) => (
              <button
                key={index}
                onClick={() => scrollToVideo(index)}
                className="group relative"
                aria-label={`Go to video ${index + 1}`}
              >
                <div
                  className="w-12 h-1 rounded-full transition-all duration-300"
                  style={{
                    backgroundColor: index === activeIndex
                      ? 'var(--accent-brass)'
                      : 'var(--border-subtle)'
                  }}
                />
              </button>
            ))}
          </div>

          {/* Counter */}
          <div className="text-center mt-4">
            <span
              className="text-caption tabular-nums"
              style={{ color: 'var(--text-muted)' }}
            >
              {String(activeIndex + 1).padStart(2, '0')} / {String(videos.length).padStart(2, '0')}
            </span>
          </div>
        </div>
      </motion.div>

      {/* Video Modal */}
      {selectedVideoIndex !== null && (
        <VideoModal
          isOpen={true}
          onClose={handleCloseModal}
          video={videos[selectedVideoIndex]}
          onNext={handleNext}
          onPrevious={handlePrevious}
          hasNext={selectedVideoIndex < videos.length - 1}
          hasPrevious={selectedVideoIndex > 0}
          initialTime={videoState.currentTime}
          initialIsPlaying={videoState.isPlaying}
          initialIsMuted={videoState.isMuted}
        />
      )}
    </Section>
  );
};

export default Work;