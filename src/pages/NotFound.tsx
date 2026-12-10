import React from 'react';
import { motion } from 'framer-motion';
import { MagneticButton } from '@/motion/MagneticButton';
import { useReducedMotionSafe } from '@/motion/useReducedMotionSafe';

export const NotFound: React.FC = () => {
  const reduced = useReducedMotionSafe();

  return (
    <main className="relative flex min-h-[85svh] flex-col items-center justify-center overflow-hidden rx-hero-bg px-6 text-center text-rx-cream">
      <div className="pointer-events-none absolute inset-0 rx-lab-grid" />

      <div className="relative z-10 flex flex-col items-center">
        <div className="relative flex items-center font-display text-8xl font-semibold tracking-tight sm:text-9xl">
          <span>4</span>
          <span className="relative mx-1 inline-block">
            0
            {/* Falling metal plate from the "0" */}
            <motion.span
              aria-hidden="true"
              initial={reduced ? { y: 120 } : { y: 0, rotate: 0 }}
              animate={
                reduced
                  ? { y: 120 }
                  : {
                      y: [0, 8, 125, 115, 122],
                      rotate: [0, -10, 18, 12, 15],
                    }
              }
              transition={{
                duration: 1.1,
                delay: 0.3,
                times: [0, 0.2, 0.7, 0.85, 1],
                ease: 'easeIn',
              }}
              className="absolute left-1/2 top-1/2 h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-[3px] border border-rx-ember/60 bg-rx-steel shadow-lg"
            />
          </span>
          <span>4</span>
        </div>

        <p className="mt-16 max-w-md text-base text-rx-cream/70">
          This plate detached from the grid. The route you requested does not exist.
        </p>

        <div className="mt-8">
          <MagneticButton to="/" variant="primary">
            Back to home
          </MagneticButton>
        </div>
      </div>
    </main>
  );
};
