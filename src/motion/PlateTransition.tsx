import React from 'react';
import { motion } from 'framer-motion';
import { ease } from './tokens';
import { useReducedMotionSafe } from './useReducedMotionSafe';

interface PlateTransitionProps {
  children: React.ReactNode;
}

const COLS = 10;
const ROWS = 6;

/**
 * Wraps each route in AnimatePresence mode="wait".
 * On route exit, a 10x6 grid of wine plates flips in from top-left (350ms).
 * On route enter, the plates flip out toward bottom-right (350ms).
 * Total <= 750ms. Reduced motion: 150ms crossfade.
 */
export const PlateTransition: React.FC<PlateTransitionProps> = ({ children }) => {
  const reduced = useReducedMotionSafe();

  if (reduced) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.15 }}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <div className="relative">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25, ease: ease.out }}
      >
        {children}
      </motion.div>

      {/* Plate Wipe Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[80] grid grid-cols-10 grid-rows-6 gap-[1px]"
      >
        {Array.from({ length: COLS * ROWS }).map((_, idx) => {
          const row = Math.floor(idx / COLS);
          const col = idx % COLS;
          const diag = row + col;
          const maxDiag = COLS + ROWS - 2;
          return (
            <motion.div
              key={idx}
              className="bg-rx-wine"
              style={{ transformPerspective: 800 }}
              initial={{ rotateY: 0, opacity: 1 }}
              animate={{
                rotateY: 90,
                opacity: 0,
                transition: {
                  duration: 0.28,
                  delay: (maxDiag - diag) * 0.012,
                  ease: ease.inOut,
                },
              }}
              exit={{
                rotateY: 0,
                opacity: 1,
                transition: {
                  duration: 0.28,
                  delay: diag * 0.012,
                  ease: ease.inOut,
                },
              }}
            />
          );
        })}

        {/* Center Techroxx logo while covered */}
        <motion.div
          className="pointer-events-none fixed inset-0 flex items-center justify-center"
          initial={{ opacity: 1, scale: 1 }}
          animate={{ opacity: 0, scale: 0.9, transition: { duration: 0.2, delay: 0.05 } }}
          exit={{ opacity: 1, scale: 1, transition: { duration: 0.2, delay: 0.12 } }}
        >
          <img
            src="/techroxx-logo.svg"
            alt=""
            className="h-10 w-auto text-rx-cream opacity-90"
          />
        </motion.div>
      </div>
    </div>
  );
};

/**
 * First-load 4-plate logo assembly for non-home pages (500ms).
 */
export const FourPlateLoader: React.FC = () => {
  const reduced = useReducedMotionSafe();
  if (reduced) return null;

  const corners = [
    { x: -18, y: -18 },
    { x: 18, y: -18 },
    { x: -18, y: 18 },
    { x: 18, y: 18 },
  ];

  return (
    <motion.div
      aria-hidden="true"
      initial={{ opacity: 1 }}
      animate={{ opacity: 0, pointerEvents: 'none' as const }}
      transition={{ duration: 0.25, delay: 0.5 }}
      className="fixed inset-0 z-[90] flex items-center justify-center bg-rx-ink"
    >
      <div className="relative grid h-12 w-12 grid-cols-2 gap-1">
        {corners.map((c, i) => (
          <motion.div
            key={i}
            initial={{ x: c.x, y: c.y, opacity: 0 }}
            animate={{ x: 0, y: 0, opacity: 1 }}
            transition={{ duration: 0.35, ease: ease.out, delay: i * 0.04 }}
            className="rounded-[3px] bg-rx-wine border border-rx-ember/40"
          />
        ))}
      </div>
    </motion.div>
  );
};
