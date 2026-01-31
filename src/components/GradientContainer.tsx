import React, { useRef } from 'react';
import { useMouseGradient } from '../hooks/useMouseGradient';
import { useIsMobile } from '../hooks/useIsMobile';

interface GradientContainerProps {
  children: React.ReactNode;
  className?: string;
  gradientColors?: string[];
  disableInteraction?: boolean;
}

const GradientContainer: React.FC<GradientContainerProps> = ({
  children,
  className = '',
  gradientColors = ['#3b82f6', '#ec4899', '#8b5cf6'],
  disableInteraction = false
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { x, y } = useMouseGradient(containerRef, disableInteraction);
  const isMobile = useIsMobile();

  const gradientStyle = disableInteraction || isMobile
    ? {
        background: `radial-gradient(circle at 50% 50%, ${gradientColors.join(', ')})`
      }
    : {
        background: `radial-gradient(circle at ${x}% ${y}%, ${gradientColors.join(', ')})`
      };

  return (
    <div
      ref={containerRef}
      className={`relative group ${className}`}
      style={{
        isolation: 'isolate'
      }}
    >
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10 blur-2xl"
        style={gradientStyle}
      />
      <div className="bg-gray-800/90 backdrop-blur-sm rounded-2xl">
        {children}
      </div>
    </div>
  );
};

export default GradientContainer;