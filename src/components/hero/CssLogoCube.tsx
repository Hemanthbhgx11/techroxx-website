import React from 'react';
import { motion } from 'framer-motion';

interface CssLogoCubeProps {
  separated?: boolean;
}

/**
 * CSS 3D fallback & Suspense poster matching the Techroxx logo cube:
 * 6 faces shaded #521830 (top), #3B1021 (left), #270915 (right) with #C9B6C0 monoline borders.
 */
export const CssLogoCube: React.FC<CssLogoCubeProps> = ({ separated = false }) => {
  const faces = [
    {
      bg: '#270915',
      base: 'translateZ(64px)',
      out: 'translateZ(260px) rotateY(15deg)',
      text: true,
    },
    {
      bg: '#3B1021',
      base: 'rotateY(180deg) translateZ(64px)',
      out: 'rotateY(180deg) translateZ(260px)',
    },
    {
      bg: '#270915',
      base: 'rotateY(90deg) translateZ(64px)',
      out: 'rotateY(90deg) translateZ(260px)',
    },
    {
      bg: '#3B1021',
      base: 'rotateY(-90deg) translateZ(64px)',
      out: 'rotateY(-90deg) translateZ(260px)',
    },
    {
      bg: '#521830',
      base: 'rotateX(90deg) translateZ(64px)',
      out: 'rotateX(90deg) translateZ(260px)',
    },
    {
      bg: '#270915',
      base: 'rotateX(-90deg) translateZ(64px)',
      out: 'rotateX(-90deg) translateZ(260px)',
    },
  ];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 flex items-center justify-center"
      style={{ perspective: 900 }}
    >
      <div
        className="relative h-32 w-32"
        style={{
          transformStyle: 'preserve-3d',
          transform: 'rotateX(-26deg) rotateY(-38deg)',
        }}
      >
        {faces.map((f, i) => (
          <motion.div
            key={i}
            initial={{ transform: f.base, opacity: 1 }}
            animate={
              separated
                ? { transform: f.out, opacity: 0.25 }
                : { transform: f.base, opacity: 1 }
            }
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            style={{ backgroundColor: f.bg, backfaceVisibility: 'visible' }}
            className="absolute inset-0 flex items-center justify-center rounded-xl border border-[#C9B6C0]/60"
          >
            {f.text && (
              <span className="text-center font-sans text-sm font-bold leading-tight text-[#F4EFF2]">
                Tech
                <br />
                Roxx
              </span>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
};
