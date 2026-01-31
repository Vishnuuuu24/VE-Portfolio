import React from 'react';
import { motion } from 'framer-motion';

interface ScrollIndicatorProps {
    className?: string;
}

/**
 * ScrollIndicator - Subtle scroll prompt at bottom of hero
 */
export const ScrollIndicator: React.FC<ScrollIndicatorProps> = ({ className = '' }) => {
    return (
        <motion.div
            className={`flex flex-col items-center gap-2 ${className}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 0.8 }}
        >
            <span
                className="text-caption uppercase tracking-[0.2em]"
                style={{ color: 'var(--text-muted)' }}
            >
                Scroll
            </span>
            <motion.div
                className="w-px h-8"
                style={{ backgroundColor: 'var(--text-dim)' }}
                animate={{
                    scaleY: [1, 0.5, 1],
                    opacity: [0.5, 0.2, 0.5]
                }}
                transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: 'easeInOut'
                }}
            />
        </motion.div>
    );
};

export default ScrollIndicator;
