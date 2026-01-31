import React from 'react';
import { motion } from 'framer-motion';

interface VideoProgressBarProps {
  progress: number;
  isVisible: boolean;
  onMouseDown: (e: React.MouseEvent) => void;
  onTouchStart: (e: React.TouchEvent) => void;
}

export const VideoProgressBar: React.FC<VideoProgressBarProps> = ({
  progress,
  isVisible,
  onMouseDown,
  onTouchStart
}) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: isVisible ? 1 : 0 }}
      transition={{ duration: 0.2 }}
      className="absolute bottom-0 left-0 right-0 h-2 bg-white/40 cursor-pointer group/progress"
      onMouseDown={onMouseDown}
      onTouchStart={onTouchStart}
    >
      <div
        className="absolute top-0 left-0 h-full bg-white group-hover/progress:bg-purple-400 transition-colors"
        style={{ width: `${progress}%` }}
      />
      <div
        className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-white rounded-full opacity-0 group-hover/progress:opacity-100 transition-opacity shadow-lg"
        style={{ left: `${progress}%`, transform: `translate(-50%, -50%)` }}
      />
    </motion.div>
  );
}