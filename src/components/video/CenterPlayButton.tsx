import React from 'react';
import { Play } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface CenterPlayButtonProps {
  isVisible: boolean;
  onClick: (e: React.MouseEvent) => void;
}

export const CenterPlayButton: React.FC<CenterPlayButtonProps> = ({
  isVisible,
  onClick
}) => {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          onClick={onClick}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 p-4 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-sm transition-colors"
        >
          <Play className="w-8 h-8 text-white" />
        </motion.button>
      )}
    </AnimatePresence>
  );
};