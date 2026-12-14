import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { SJMonogram } from './SJMonogram';
import { portfolioConfig } from '../../config/portfolioConfig';

interface PreloaderProps {
  onComplete?: () => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const [visible, setVisible] = useState(true);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const duration = shouldReduceMotion ? 350 : 1350;
    const timer = window.setTimeout(() => {
      setVisible(false);
      onComplete?.();
    }, duration);
    return () => window.clearTimeout(timer);
  }, [shouldReduceMotion, onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#03040B]"
          aria-label="Loading portfolio"
        >
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(56,189,248,0.14)_0%,rgba(139,92,246,0.06)_35%,transparent_60%)]" />

          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { scale: 0.84, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex flex-col items-center gap-5"
          >
            <div className="relative">
              <div className="absolute -inset-4 rounded-2xl bg-[#38BDF8]/20 blur-xl" />
              <SJMonogram size={76} className="relative drop-shadow-[0_0_24px_rgba(56,189,248,0.38)]" />
            </div>

            <div className="flex flex-col items-center gap-2 text-center">
              <span className="font-serif text-lg tracking-[0.32em] text-[#E0F2FE] uppercase">
                {portfolioConfig.personal.name}
              </span>
              <div className="h-[1px] w-36 overflow-hidden bg-white/10">
                <motion.div
                  initial={{ x: '-100%' }}
                  animate={{ x: '0%' }}
                  transition={{ duration: shouldReduceMotion ? 0.2 : 1.05, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full w-full bg-gradient-to-r from-[#38BDF8] via-[#E0F2FE] to-[#8B5CF6]"
                />
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
