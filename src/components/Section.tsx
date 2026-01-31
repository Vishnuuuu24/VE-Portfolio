import React from 'react';

interface SectionProps {
  id: string;
  children: React.ReactNode;
  className?: string;
  /** Full viewport height */
  fullHeight?: boolean;
}

/**
 * Section - Wrapper for main content sections
 * Provides consistent spacing and structure
 */
const Section: React.FC<SectionProps> = ({
  id,
  children,
  className = '',
  fullHeight = false
}) => {
  return (
    <section
      id={id}
      className={`
        relative
        ${fullHeight ? 'min-h-screen' : ''}
        ${className}
      `}
      style={{
        paddingTop: fullHeight ? 0 : 'var(--space-section)',
        paddingBottom: fullHeight ? 0 : 'var(--space-section)',
      }}
    >
      {children}
    </section>
  );
};

export default Section;