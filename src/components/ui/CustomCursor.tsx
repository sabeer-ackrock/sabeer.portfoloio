import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

export const CustomCursor: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const [isDesktopPointer, setIsDesktopPointer] = useState(false);
  const [isHoveringInteractive, setIsHoveringInteractive] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const mouseX = useMotionValue(-200);
  const mouseY = useMotionValue(-200);

  const smoothX = useSpring(mouseX, { damping: 28, stiffness: 320, mass: 0.4 });
  const smoothY = useSpring(mouseY, { damping: 28, stiffness: 320, mass: 0.4 });

  const glowX = useSpring(mouseX, { damping: 45, stiffness: 120, mass: 0.8 });
  const glowY = useSpring(mouseY, { damping: 45, stiffness: 120, mass: 0.8 });

  useEffect(() => {
    const media = window.matchMedia('(pointer: fine)');
    const updateMedia = () => setIsDesktopPointer(media.matches);
    updateMedia();
    media.addEventListener('change', updateMedia);
    return () => media.removeEventListener('change', updateMedia);
  }, []);

  useEffect(() => {
    if (!isDesktopPointer || shouldReduceMotion) return;

    const handleMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!isVisible) setIsVisible(true);

      const target = e.target as HTMLElement | null;
      const interactive = target?.closest('a, button, [role="button"], input, textarea, select');
      setIsHoveringInteractive(Boolean(interactive));
    };

    const handleLeave = () => setIsVisible(false);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [isDesktopPointer, shouldReduceMotion, mouseX, mouseY, isVisible]);

  if (!isDesktopPointer || shouldReduceMotion) return null;

  return (
    <>
      {/* Ambient interactive mouse-following gold glow */}
      <motion.div
        aria-hidden="true"
        style={{
          x: glowX,
          y: glowY,
          translateX: '-50%',
          translateY: '-50%',
          opacity: isVisible ? 1 : 0,
        }}
        className="pointer-events-none fixed top-0 left-0 z-10 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.1)_0%,rgba(139,92,246,0.04)_38%,transparent_70%)] transition-opacity duration-500"
      />

      {/* Precision outer ring */}
      <motion.div
        aria-hidden="true"
        style={{
          x: smoothX,
          y: smoothY,
          translateX: '-50%',
          translateY: '-50%',
          opacity: isVisible ? 1 : 0,
        }}
        animate={{
          scale: isHoveringInteractive ? 1.55 : 1,
          borderColor: isHoveringInteractive
            ? 'rgba(224, 242, 254, 0.85)'
            : 'rgba(56, 189, 248, 0.55)',
        }}
        transition={{ duration: 0.18 }}
        className="pointer-events-none fixed top-0 left-0 z-[90] h-8 w-8 rounded-full border border-[#38BDF8]/55"
      />

      {/* Center gold dot */}
      <motion.div
        aria-hidden="true"
        style={{
          x: mouseX,
          y: mouseY,
          translateX: '-50%',
          translateY: '-50%',
          opacity: isVisible ? 1 : 0,
        }}
        animate={{
          scale: isHoveringInteractive ? 0.6 : 1,
        }}
        className="pointer-events-none fixed top-0 left-0 z-[90] h-1.5 w-1.5 rounded-full bg-[#E0F2FE]"
      />
    </>
  );
};
