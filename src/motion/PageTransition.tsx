import React from 'react';
import { motion } from 'framer-motion';
import { ease } from './tokens';
import { useReducedMotionSafe } from './useReducedMotionSafe';

export const PageTransition: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const reduced = useReducedMotionSafe();

  return (
    <motion.div
      initial={reduced ? { opacity: 0 } : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reduced ? { opacity: 0 } : { opacity: 0 }}
      transition={{
        duration: reduced ? 0.15 : 0.25,
        ease: ease.out,
      }}
    >
      {children}
    </motion.div>
  );
};
