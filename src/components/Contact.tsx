import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import Section from './Section';
import { ContactForm } from './ContactForm';

/**
 * Contact - Director's cut style contact section
 */
const Contact: React.FC = () => {
  const [ref, inView] = useInView({
    threshold: 0.2,
    triggerOnce: true
  });

  return (
    <Section id="contact">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left side - CTA text */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.6 }}
          >
            <span
              className="text-caption uppercase tracking-[0.2em]"
              style={{ color: 'var(--text-muted)' }}
            >
              Contact
            </span>

            <h2
              className="text-display mt-4"
              style={{
                fontSize: 'clamp(2.5rem, 6vw, 5rem)',
                lineHeight: 1.1
              }}
            >
              Let's Create<br />
              <span style={{ color: 'var(--accent-champagne)' }}>Together</span>
            </h2>

            <p
              className="mt-6 text-lg max-w-md"
              style={{ color: 'var(--text-secondary)' }}
            >
              Have a project in mind? I'd love to hear about it.
              Let's craft something extraordinary.
            </p>

            {/* Contact info */}
            <div className="mt-8 space-y-4">
              <a
                href="mailto:hello@theeditsclub.com"
                className="flex items-center gap-3 group"
              >
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center transition-colors"
                  style={{
                    border: '1px solid var(--border-subtle)',
                    color: 'var(--text-secondary)'
                  }}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <path d="M22 6l-10 7L2 6" />
                  </svg>
                </div>
                <span
                  className="transition-colors"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  Get in touch via email
                </span>
              </a>

              <a
                href="https://www.instagram.com/theeditsclub"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 group"
              >
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center transition-colors"
                  style={{
                    border: '1px solid var(--border-subtle)',
                    color: 'var(--text-secondary)'
                  }}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <rect x="2" y="2" width="20" height="20" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="18" cy="6" r="1.5" fill="currentColor" stroke="none" />
                  </svg>
                </div>
                <span
                  className="transition-colors"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  Follow on Instagram
                </span>
              </a>
            </div>
          </motion.div>

          {/* Right side - Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <ContactForm />
          </motion.div>
        </div>
      </div>

      {/* Footer */}
      <motion.footer
        className="mt-24 pt-8"
        style={{ borderTop: '1px solid var(--border-subtle)' }}
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p
            className="text-caption"
            style={{ color: 'var(--text-muted)' }}
          >
            © {new Date().getFullYear()} TheEditsClub. All rights reserved.
          </p>
          <p
            className="text-caption"
            style={{ color: 'var(--text-dim)' }}
          >
            Crafted with intention
          </p>
        </div>
      </motion.footer>
    </Section>
  );
};

export default Contact;