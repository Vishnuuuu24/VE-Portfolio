import React from 'react';
import { motion } from 'framer-motion';
import Section from './Section';
import { AmbientGlow } from './ui/AmbientGlow';
import { ScrollIndicator } from './ui/ScrollIndicator';

/**
 * Hero - Cinematic landing section
 * Features single-line typography, ambient glow, minimal design
 */
const Hero: React.FC = () => {
  return (
    <Section id="hero" className="flex flex-col items-center justify-center relative overflow-hidden" fullHeight>
      {/* Ambient glow - subtle, follows mouse */}
      <AmbientGlow followMouse intensity="medium" size={600} />

      {/* Background gradient */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse 80% 50% at 50% 0%, rgba(18, 18, 18, 0.8) 0%, var(--bg-primary) 100%)`
        }}
      />

      {/* Main content */}
      <div className="relative z-10 container mx-auto px-6 text-center">
        {/* Single-line title */}
        <motion.h1
          className="text-display leading-none whitespace-nowrap"
          style={{
            fontSize: 'clamp(2rem, 10vw, 8rem)',
            letterSpacing: '-0.04em'
          }}
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          THE EDITS CLUB
        </motion.h1>

        {/* Tagline */}
        <motion.p
          className="mt-8 md:mt-10 text-lg md:text-xl max-w-lg mx-auto"
          style={{ color: 'var(--text-secondary)' }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
        >
          Cinematic post-production & visual storytelling
        </motion.p>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2">
        <ScrollIndicator />
      </div>
    </Section>
  );
};

export default Hero;