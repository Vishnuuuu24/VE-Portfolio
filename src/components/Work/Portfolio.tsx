import React, { useState } from 'react';
import VideoPlayer from '../VideoPlayer';
import VideoModal from '../VideoModal';
import { videos } from '../../data/videos';
import { useVideoLayout } from '../../hooks/useVideoLayout';

export const Portfolio = () => {
  const { gridItems } = useVideoLayout(videos);
  const [selectedVideoIndex, setSelectedVideoIndex] = useState<number | null>(null);

  const handleOpenModal = (index: number) => {
    setSelectedVideoIndex(index);
  };

  const handleCloseModal = () => {
    setSelectedVideoIndex(null);
  };

  const handleNext = () => {
    if (selectedVideoIndex !== null && selectedVideoIndex < videos.length - 1) {
      setSelectedVideoIndex(selectedVideoIndex + 1);
    }
  };

  const handlePrevious = () => {
    if (selectedVideoIndex !== null && selectedVideoIndex > 0) {
      setSelectedVideoIndex(selectedVideoIndex - 1);
    }
  };

  return (
    <div className="mt-16">
      <h3 className="text-2xl font-bold text-white mb-6">Portfolio</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 auto-rows-fr">
        {gridItems.map((video, index) => (
          <div key={index} className="h-full">
            <VideoPlayer
              {...video}
              onOpenModal={() => handleOpenModal(index)}
            />
          </div>
        ))}
      </div>

      {selectedVideoIndex !== null && (
        <VideoModal
          isOpen={true}
          onClose={handleCloseModal}
          video={videos[selectedVideoIndex]}
          onNext={handleNext}
          onPrevious={handlePrevious}
          hasNext={selectedVideoIndex < videos.length - 1}
          hasPrevious={selectedVideoIndex > 0}
        />
      )}
    </div>
  );
};