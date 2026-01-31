import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import Section from './Section';

/**
 * StatsCredits - Film credits style statistics
 */
const StatsCredits: React.FC = () => {
  const stats = [
    { label: 'Years of Experience', value: '3+' },
    { label: 'Projects Delivered', value: '50+' },
    { label: 'Happy Clients', value: '15+' },
  ];

  const [ref, inView] = useInView({
    threshold: 0.3,
    triggerOnce: true
  });

  return (
    <motion.div
      ref={ref}
      className="space-y-3 mt-8"
      initial={{ opacity: 0 }}
      animate={inView ? { opacity: 1 } : { opacity: 0 }}
      transition={{ duration: 0.6, delay: 0.4 }}
    >
      {stats.map((stat, index) => (
        <motion.div
          key={stat.label}
          className="flex justify-between items-baseline"
          initial={{ opacity: 0, x: -20 }}
          animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
          transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
        >
          <span
            className="uppercase tracking-[0.15em] text-sm"
            style={{ color: 'var(--text-muted)' }}
          >
            {stat.label}
          </span>
          <span
            className="flex-grow mx-4 border-b border-dotted"
            style={{ borderColor: 'var(--border-subtle)' }}
          />
          <span
            className="font-light text-lg"
            style={{ color: 'var(--text-primary)' }}
          >
            {stat.value}
          </span>
        </motion.div>
      ))}
    </motion.div>
  );
};

/**
 * ToolBadges - Software expertise badges
 */
const ToolBadges: React.FC = () => {
  const tools = [
    'DaVinci Resolve',
    'Premiere Pro',
    'Blender',
    'After Effects'
  ];

  const [ref, inView] = useInView({
    threshold: 0.3,
    triggerOnce: true
  });

  return (
    <motion.div
      ref={ref}
      className="flex flex-wrap gap-3 mt-8"
      initial={{ opacity: 0 }}
      animate={inView ? { opacity: 1 } : { opacity: 0 }}
      transition={{ duration: 0.6, delay: 0.6 }}
    >
      {tools.map((tool, index) => (
        <motion.span
          key={tool}
          className="px-4 py-2 rounded-full text-sm border transition-all duration-300"
          style={{
            color: 'var(--text-secondary)',
            borderColor: 'var(--border-subtle)',
            backgroundColor: 'transparent'
          }}
          initial={{ opacity: 0, y: 10 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
          transition={{ duration: 0.4, delay: 0.7 + index * 0.1 }}
          whileHover={{
            borderColor: 'var(--accent-brass)',
            backgroundColor: 'rgba(168, 152, 120, 0.05)'
          }}
        >
          {tool}
        </motion.span>
      ))}
    </motion.div>
  );
};

/**
 * SocialLinks - Minimal social links
 */
const SocialLinks: React.FC = () => {
  const links = [
    {
      name: 'Instagram',
      href: 'https://www.instagram.com/_vishnuuu24_/profilecard/?igsh=MTZ1Yzlpbm81NWJ0Mw==',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <rect x="2" y="2" width="20" height="20" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="18" cy="6" r="1.5" fill="currentColor" stroke="none" />
        </svg>
      )
    },
    {
      name: 'LinkedIn',
      href: 'https://www.linkedin.com/in/vishnu-vardhan-panchumarthi-042a4a279',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <rect x="2" y="2" width="20" height="20" rx="3" />
          <path d="M7 10v7M7 7v.01M11 17v-4a2 2 0 114 0v4M11 10v7" />
        </svg>
      )
    }
  ];

  return (
    <div className="flex gap-4 mt-8">
      {links.map(link => (
        <a
          key={link.name}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          className="p-3 rounded-full border transition-all duration-300"
          style={{
            color: 'var(--text-secondary)',
            borderColor: 'var(--border-subtle)'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = 'var(--accent-brass)';
            e.currentTarget.style.color = 'var(--text-primary)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = 'var(--border-subtle)';
            e.currentTarget.style.color = 'var(--text-secondary)';
          }}
          aria-label={link.name}
        >
          {link.icon}
        </a>
      ))}
    </div>
  );
};

/**
 * About - Editorial magazine-style layout
 */
const About: React.FC = () => {
  const [ref, inView] = useInView({
    threshold: 0.2,
    triggerOnce: true
  });

  return (
    <Section id="about">
      <div className="container mx-auto px-6">
        {/* Section header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
        >
          <span
            className="text-caption uppercase tracking-[0.2em]"
            style={{ color: 'var(--text-muted)' }}
          >
            About
          </span>
          <h2
            className="text-heading text-3xl md:text-4xl mt-2"
            style={{ color: 'var(--text-primary)' }}
          >
            The Storyteller
          </h2>
        </motion.div>

        {/* Asymmetric grid */}
        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16 mt-12 items-center">
          {/* Image - 2 columns (medium size) */}
          <motion.div
            className="lg:col-span-2 relative"
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="relative aspect-[3/4] max-w-[320px] mx-auto overflow-hidden rounded-2xl">
              <img
                src="https://res.cloudinary.com/dcx3eqdmw/image/upload/v1735623162/IMG_7119_3_ajskol.jpg"
                alt="Vishnu Vardhan Panchumarthi"
                className="w-full h-full object-cover"
                style={{ filter: 'saturate(0.9)' }}
              />
              {/* Subtle overlay */}
              <div
                className="absolute inset-0"
                style={{
                  background: 'linear-gradient(to top, rgba(12, 12, 12, 0.4) 0%, transparent 40%)'
                }}
              />
            </div>

            {/* Floating caption */}
            <div
              className="absolute -bottom-4 -right-4 md:bottom-8 md:right-8 px-6 py-4 rounded-xl"
              style={{
                backgroundColor: 'var(--bg-elevated)',
                border: '1px solid var(--border-subtle)'
              }}
            >
              <p className="text-caption" style={{ color: 'var(--text-muted)' }}>
                Based in
              </p>
              <p className="font-light" style={{ color: 'var(--text-primary)' }}>
                Bengaluru, India
              </p>
            </div>
          </motion.div>

          {/* Content - 3 columns */}
          <motion.div
            className="lg:col-span-3 flex flex-col justify-center"
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <p
              className="text-lg leading-relaxed"
              style={{ color: 'var(--text-secondary)' }}
            >
              I'm <span style={{ color: 'var(--text-primary)' }}>Vishnu Vardhan Panchumarthi</span>,
              a video editor with over three years of experience crafting visual narratives that
              captivate and inspire.
            </p>

            <p
              className="mt-6 leading-relaxed"
              style={{ color: 'var(--text-secondary)' }}
            >
              From major events like <span style={{ color: 'var(--text-primary)' }}>INVINCIA 2024</span> and
              the <span style={{ color: 'var(--text-primary)' }}>IndiaToday Mindrocks Youth Summit</span>,
              to brands like <span style={{ color: 'var(--text-primary)' }}>PICO Clothing</span> and
              podcasts like <span style={{ color: 'var(--text-primary)' }}>The Parking Lot</span> —
              I bring stories to life through the lens of creativity.
            </p>

            <StatsCredits />
            <ToolBadges />
            <SocialLinks />
          </motion.div>
        </div>
      </div>
    </Section>
  );
};

export default About;