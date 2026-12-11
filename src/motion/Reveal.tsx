import React from 'react';
import { motion } from 'framer-motion';
import { dur, ease, rise, stagger, viewportOnce } from './tokens';
import { useReducedMotionSafe } from './useReducedMotionSafe';

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export const Reveal: React.FC<RevealProps> = ({
  children,
  className = '',
  delay = 0,
  y = rise,
}) => {
  const reduced = useReducedMotionSafe();

  return (
    <motion.div
      initial={reduced ? { opacity: 0 } : { opacity: 0, y }}
      whileInView={reduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
      viewport={viewportOnce}
      transition={{
        duration: reduced ? 0.15 : dur.reveal,
        delay: reduced ? 0 : delay,
        ease: ease.out,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export const RevealList: React.FC<{
  children: React.ReactNode;
  className?: string;
  delay?: number;
}> = ({ children, className = '', delay = 0 }) => {
  const reduced = useReducedMotionSafe();

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: reduced ? 0 : stagger.cards,
            delayChildren: reduced ? 0 : delay,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export const RevealItem: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children,
  className = '',
}) => {
  const reduced = useReducedMotionSafe();

  return (
    <motion.div
      variants={{
        hidden: reduced ? { opacity: 0 } : { opacity: 0, y: rise },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: reduced ? 0.15 : dur.reveal, ease: ease.out },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};
