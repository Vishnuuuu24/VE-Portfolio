import { useEffect, useRef } from 'react';
import { isSafari, isIOS, applyPerformanceClass } from '../utils/safariDetection';

export const useSafariOptimizations = () => {
  const elementRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!elementRef.current) return;

    // Apply performance optimizations
    applyPerformanceClass(elementRef.current);

    // Handle scroll momentum
    if (isIOS()) {
      elementRef.current.style.WebkitOverflowScrolling = 'touch';
    }

    // Optimize animations
    if (isSafari()) {
      elementRef.current.style.transform = 'translateZ(0)';
    }
  }, []);

  return elementRef;
};