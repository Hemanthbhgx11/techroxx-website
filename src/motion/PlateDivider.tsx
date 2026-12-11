import React from 'react';
import { motion } from 'framer-motion';
import { stagger, viewportOnce } from './tokens';
import { useReducedMotionSafe } from './useReducedMotionSafe';

interface PlateDividerProps {
  count?: number;
  className?: string;
}

export const PlateDivider: React.FC<PlateDividerProps> = ({
  count = 11,
  className = '',
}) => {
  const reduced = useReducedMotionSafe();

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      className={`flex items-center justify-center gap-1.5 py-4 ${className}`}
      aria-hidden="true"
    >
      {Array.from({ length: count }).map((_, i) => (
        <motion.span
          key={i}
          variants={{
            hidden: reduced ? { opacity: 0 } : { opacity: 0, rotateX: 90 },
            visible: {
              opacity: 1,
              rotateX: 0,
              transition: {
                duration: reduced ? 0.15 : 0.3,
                delay: reduced ? 0 : i * stagger.plates,
                ease: [0.16, 1, 0.3, 1],
              },
            },
          }}
          className="h-2.5 w-2.5 rounded-[2px] border border-[#C9B6C0]/50 bg-[#3B1021]"
        />
      ))}
    </motion.div>
  );
};
