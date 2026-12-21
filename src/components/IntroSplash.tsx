import React, { useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { MEDIA } from '../data/content';
import { ARCH_EASE } from './MotionPrimitives';

interface IntroSplashProps {
  onComplete: () => void;
}

const INTRO_DURATION_MS = 4000;

export function IntroSplash({ onComplete }: IntroSplashProps) {
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const timer = window.setTimeout(() => {
      onComplete();
    }, INTRO_DURATION_MS);

    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
    };
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.55, ease: ARCH_EASE } }}
      className="fixed inset-0 z-[100] bg-[#0A0A0A] text-white arch-grid-dark flex flex-col items-center justify-center px-6 select-none"
      role="dialog"
      aria-label="DFW Urethane introduction"
    >
      <div className="flex flex-col items-center text-center space-y-6 max-w-md w-full">
        {/* Official white logo reveal */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: ARCH_EASE }}
          className="space-y-4 flex flex-col items-center"
        >
          <img
            src={MEDIA.logoWhite}
            alt="DFW Urethane"
            className="h-14 sm:h-16 w-auto object-contain"
            referrerPolicy="no-referrer"
          />
          <p className="text-sm font-medium text-neutral-300 tracking-wide">
            Leaders in Insulated Roofing · Est. 1986
          </p>
        </motion.div>

        {/* 4-second timeline rule */}
        <div className="w-48 h-[2px] bg-white/15 overflow-hidden rounded-full mt-2">
          <motion.div
            initial={prefersReduced ? { scaleX: 1 } : { scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 3.9, ease: 'linear' }}
            className="h-full bg-[#659240] origin-left"
          />
        </div>
      </div>

      <button
        type="button"
        onClick={onComplete}
        className="absolute bottom-7 right-7 text-xs font-medium text-neutral-400 hover:text-white transition-colors cursor-pointer px-3 py-2"
      >
        Skip intro
      </button>
    </motion.div>
  );
}
