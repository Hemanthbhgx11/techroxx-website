import React from 'react';
import { motion } from 'framer-motion';

interface CssCubeFallbackProps {
  exploded?: boolean;
}

/**
 * Static CSS 3D cube poster shown while HeroCanvas lazy-loads,
 * or animated into a CSS-only explosion when WebGL is unavailable.
 */
export const CssCubeFallback: React.FC<CssCubeFallbackProps> = ({ exploded = false }) => {
  const faces = [
    { transform: 'translateZ(72px)', explode: 'translateZ(400px) rotateX(24deg)' },
    { transform: 'rotateY(180deg) translateZ(72px)', explode: 'rotateY(180deg) translateZ(400px) rotateY(30deg)' },
    { transform: 'rotateY(90deg) translateZ(72px)', explode: 'rotateY(90deg) translateZ(400px) rotateZ(20deg)' },
    { transform: 'rotateY(-90deg) translateZ(72px)', explode: 'rotateY(-90deg) translateZ(400px) rotateZ(-25deg)' },
    { transform: 'rotateX(90deg) translateZ(72px)', explode: 'rotateX(90deg) translateZ(400px) rotateX(20deg)' },
    { transform: 'rotateX(-90deg) translateZ(72px)', explode: 'rotateX(-90deg) translateZ(400px) rotateX(-20deg)' },
  ];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 flex items-center justify-center"
      style={{ perspective: 900 }}
    >
      <div
        className="relative h-36 w-36"
        style={{
          transformStyle: 'preserve-3d',
          transform: 'rotateX(-24deg) rotateY(35deg)',
        }}
      >
        {faces.map((f, i) => (
          <motion.div
            key={i}
            initial={{ transform: f.transform, opacity: 1 }}
            animate={
              exploded
                ? { transform: f.explode, opacity: 0 }
                : { transform: f.transform, opacity: 1 }
            }
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0 grid grid-cols-3 gap-1 rounded-sm border border-rx-ember/40 bg-rx-steel/90 p-1 shadow-[0_0_24px_rgba(255,77,109,0.35)]"
            style={{ backfaceVisibility: 'visible' }}
          >
            {Array.from({ length: 9 }).map((_, j) => (
              <div
                key={j}
                className="rounded-[2px] border border-rx-wine/80 bg-rx-steel"
              />
            ))}
          </motion.div>
        ))}
      </div>
    </div>
  );
};
