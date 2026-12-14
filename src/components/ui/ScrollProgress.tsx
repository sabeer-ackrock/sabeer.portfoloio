import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

export const ScrollProgress: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{
        scaleX,
        background: 'linear-gradient(90deg, var(--accent-deep), var(--accent-primary), var(--accent-light))',
      }}
      className="fixed top-0 right-0 left-0 z-[70] h-[2px] origin-left shadow-[0_0_12px_rgba(var(--accent-rgb),0.7)]"
    />
  );
};
