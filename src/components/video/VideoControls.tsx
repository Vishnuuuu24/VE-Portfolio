import React from 'react';
import { Play, Pause, Volume2, VolumeX, Maximize2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface VideoControlsProps {
  isPlaying: boolean;
  isMuted: boolean;
  onPlayToggle: (e: React.MouseEvent) => void;
  onMuteToggle: (e: React.MouseEvent) => void;
  onExpand?: (e: React.MouseEvent) => void;
  size?: 'small' | 'large';
  alwaysVisible?: boolean;
  className?: string;
}

export const VideoControls: React.FC<VideoControlsProps> = ({
  isPlaying,
  isMuted,
  onPlayToggle,
  onMuteToggle,
  onExpand,
  size = 'large',
  alwaysVisible = false,
  className = ''
}) => {
  const iconSize = size === 'small' ? 'w-4 h-4' : 'w-5 h-5';
  const buttonSize = size === 'small' ? 'p-1.5' : 'p-2';

  const controls = (
    <div className={`flex items-center gap-3 ${className}`}>
      <button
        onClick={onPlayToggle}
        className={`${buttonSize} rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors`}
      >
        {isPlaying ? <Pause className={iconSize} /> : <Play className={iconSize} />}
      </button>
      <button
        onClick={onMuteToggle}
        className={`${buttonSize} rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors`}
      >
        {isMuted ? <VolumeX className={iconSize} /> : <Volume2 className={iconSize} />}
      </button>
      {onExpand && (
        <button
          onClick={onExpand}
          className={`${buttonSize} rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors`}
        >
          <Maximize2 className={iconSize} />
        </button>
      )}
    </div>
  );

  if (alwaysVisible) {
    return controls;
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.2 }}
      className="opacity-0 group-hover:opacity-100 transition-opacity duration-200"
    >
      {controls}
    </motion.div>
  );
};