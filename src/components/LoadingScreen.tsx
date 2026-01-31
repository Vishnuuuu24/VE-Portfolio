import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface LoadingScreenProps {
    onComplete: () => void;
    /** Minimum display time in ms */
    minDuration?: number;
}

/**
 * LoadingScreen - Cinematic loading experience
 * Elegant letter-by-letter reveal with subtle effects
 */
export const LoadingScreen: React.FC<LoadingScreenProps> = ({
    onComplete,
    minDuration = 2000
}) => {
    const [isVisible, setIsVisible] = useState(true);
    const [progress, setProgress] = useState(0);

    const title = "THE EDITS CLUB";
    const letters = title.split('');

    useEffect(() => {
        // Simulate loading progress
        const progressInterval = setInterval(() => {
            setProgress(prev => {
                if (prev >= 100) {
                    clearInterval(progressInterval);
                    return 100;
                }
                return prev + 2;
            });
        }, minDuration / 50);

        // Minimum display timer
        const timer = setTimeout(() => {
            setIsVisible(false);
            setTimeout(onComplete, 600); // Wait for exit animation
        }, minDuration);

        return () => {
            clearTimeout(timer);
            clearInterval(progressInterval);
        };
    }, [minDuration, onComplete]);

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    className="fixed inset-0 z-[100] flex flex-col items-center justify-center"
                    style={{ backgroundColor: 'var(--bg-void)' }}
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                >
                    {/* Logo */}
                    <div className="overflow-hidden">
                        <div className="flex">
                            {letters.map((letter, index) => (
                                <motion.span
                                    key={index}
                                    className="text-4xl md:text-6xl font-thin tracking-[0.15em]"
                                    style={{
                                        color: 'var(--text-primary)',
                                        fontFamily: 'var(--font-display)'
                                    }}
                                    initial={{ y: 60, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    transition={{
                                        duration: 0.6,
                                        delay: index * 0.04,
                                        ease: [0.16, 1, 0.3, 1]
                                    }}
                                >
                                    {letter === ' ' ? '\u00A0' : letter}
                                </motion.span>
                            ))}
                        </div>
                    </div>

                    {/* Progress line */}
                    <motion.div
                        className="mt-12 h-px overflow-hidden"
                        style={{
                            width: '120px',
                            backgroundColor: 'var(--border-subtle)'
                        }}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5, duration: 0.4 }}
                    >
                        <motion.div
                            className="h-full"
                            style={{ backgroundColor: 'var(--accent-brass)' }}
                            initial={{ width: '0%' }}
                            animate={{ width: `${progress}%` }}
                            transition={{ ease: 'linear' }}
                        />
                    </motion.div>

                    {/* Tagline */}
                    <motion.p
                        className="mt-6 text-caption uppercase tracking-[0.3em]"
                        style={{ color: 'var(--text-muted)' }}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.8, duration: 0.6 }}
                    >
                        Cinematic Storytelling
                    </motion.p>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default LoadingScreen;
