import React, { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface LuxuryTiltCardProps {
  children: React.ReactNode;
  className?: string;
  intensity?: number;
}

export const LuxuryTiltCard: React.FC<LuxuryTiltCardProps> = ({
  children,
  className = '',
  intensity = 7,
}) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, glowX: 50, glowY: 50, hovered: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;

    const rotateY = (x - 0.5) * intensity * 2;
    const rotateX = (0.5 - y) * intensity * 2;

    setTilt({
      rotateX,
      rotateY,
      glowX: x * 100,
      glowY: y * 100,
      hovered: true,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0, glowX: 50, glowY: 50, hovered: false });
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{
        rotateX: tilt.rotateX,
        rotateY: tilt.rotateY,
      }}
      transition={{ type: 'spring', stiffness: 260, damping: 24, mass: 0.6 }}
      style={{ transformStyle: 'preserve-3d', perspective: 1000 }}
      className={`relative ${className}`}
    >
      {/* Dynamic specular metallic sheen */}
      {!shouldReduceMotion && (
        <div
          aria-hidden="true"
          style={{
            opacity: tilt.hovered ? 1 : 0,
            background: `radial-gradient(circle 280px at ${tilt.glowX}% ${tilt.glowY}%, rgba(var(--accent-light-rgb), 0.14), transparent 70%)`,
          }}
          className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] transition-opacity duration-300"
        />
      )}
      {children}
    </motion.div>
  );
};
