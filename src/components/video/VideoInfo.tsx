import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface VideoInfoProps {
  title: string;
  description: string;
  isPlaying: boolean;
  className?: string;
}

export const VideoInfo: React.FC<VideoInfoProps> = ({ 
  title, 
  description, 
  isPlaying,
  className = '' 
}) => {
  return (
    <AnimatePresence>
      {!isPlaying && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className={className}
        >
          <h3 className="text-white font-semibold text-sm sm:text-base mb-1">{title}</h3>
          <p className="text-white/80 text-xs sm:text-sm line-clamp-2">{description}</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
};