import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { stagger, viewportOnce } from './tokens';
import { useReducedMotionSafe } from './useReducedMotionSafe';

interface PlateDividerProps {
  count?: number;
  className?: string;
}

export const PlateDivider: React.FC<PlateDividerProps> = ({
  count = 15,
  className = '',
}) => {
  const reduced = useReducedMotionSafe();
  const [landed, setLanded] = useState(false);
  const mid = Math.floor(count / 2);

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      onAnimationComplete={() => setLanded(true)}
      className={`flex items-center justify-center gap-1 py-6 ${className}`}
      aria-hidden="true"
    >
      {Array.from({ length: count }).map((_, i) => {
        const isMid = i === mid;
        return (
          <motion.span
            key={i}
            variants={{
              hidden: reduced ? { opacity: 0 } : { opacity: 0, rotateX: 90 },
              visible: {
                opacity: 1,
                rotateX: 0,
                transition: {
                  duration: reduced ? 0.15 : 0.35,
                  delay: reduced ? 0 : i * stagger.plates,
                  ease: [0.16, 1, 0.3, 1],
                },
              },
            }}
            className={`h-3 w-3 rounded-[2px] border border-rx-line transition-colors duration-500 ${
              isMid && landed
                ? 'bg-rx-ember shadow-[0_0_12px_rgba(255,77,109,0.85)]'
                : 'bg-rx-steel'
            }`}
          />
        );
      })}
    </motion.div>
  );
};
