import { useEffect } from 'react';

interface KeyboardControlsOptions {
  isOpen: boolean;
  onClose: () => void;
  onSpacePress?: () => void;
  onLeftPress?: () => void;
  onRightPress?: () => void;
}

export const useKeyboardControls = ({ 
  isOpen, 
  onClose, 
  onSpacePress,
  onLeftPress,
  onRightPress
}: KeyboardControlsOptions) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;
      
      switch (e.key) {
        case 'Escape':
          onClose();
          break;
        case ' ':
          if (onSpacePress) {
            e.preventDefault();
            onSpacePress();
          }
          break;
        case 'ArrowLeft':
          if (onLeftPress) {
            e.preventDefault();
            onLeftPress();
          }
          break;
        case 'ArrowRight':
          if (onRightPress) {
            e.preventDefault();
            onRightPress();
          }
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose, onSpacePress, onLeftPress, onRightPress]);
};