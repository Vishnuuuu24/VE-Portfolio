import React, { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface AmbientGlowProps {
    /** Follow mouse position */
    followMouse?: boolean;
    /** Static position (if not following mouse) */
    position?: { x: number; y: number };
    /** Size of the glow */
    size?: number;
    /** Intensity (opacity) */
    intensity?: 'subtle' | 'medium' | 'strong';
    /** Custom className */
    className?: string;
}

/**
 * AmbientGlow - Soft ambient light effect
 * Uses champagne/brass tones, NOT bright gold
 */
export const AmbientGlow: React.FC<AmbientGlowProps> = ({
    followMouse = false,
    position = { x: 50, y: 50 },
    size = 400,
    intensity = 'subtle',
    className = ''
}) => {
    const [mousePos, setMousePos] = useState(position);
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!followMouse) return;

        const handleMouseMove = (e: MouseEvent) => {
            if (!containerRef.current) return;

            const rect = containerRef.current.parentElement?.getBoundingClientRect();
            if (!rect) return;

            const x = ((e.clientX - rect.left) / rect.width) * 100;
            const y = ((e.clientY - rect.top) / rect.height) * 100;

            setMousePos({ x, y });
        };

        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, [followMouse]);

    const opacityMap = {
        subtle: 0.04,
        medium: 0.08,
        strong: 0.12
    };

    return (
        <motion.div
            ref={containerRef}
            className={`absolute pointer-events-none ${className}`}
            style={{
                width: size,
                height: size,
                left: `${mousePos.x}%`,
                top: `${mousePos.y}%`,
                transform: 'translate(-50%, -50%)',
            }}
            animate={{
                left: `${mousePos.x}%`,
                top: `${mousePos.y}%`,
            }}
            transition={{
                type: 'spring',
                stiffness: 50,
                damping: 30,
                mass: 1
            }}
        >
            <div
                className="w-full h-full rounded-full"
                style={{
                    background: `radial-gradient(
            circle,
            rgba(168, 152, 120, ${opacityMap[intensity]}) 0%,
            rgba(168, 152, 120, ${opacityMap[intensity] * 0.5}) 30%,
            transparent 70%
          )`,
                    filter: 'blur(40px)',
                }}
            />
        </motion.div>
    );
};

export default AmbientGlow;
