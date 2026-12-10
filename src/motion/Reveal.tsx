import React from 'react';
import { motion } from 'framer-motion';
import { dur, ease, stagger, distance, viewportOnce } from './tokens';
import { useReducedMotionSafe } from './useReducedMotionSafe';

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  once?: boolean;
}

export const Reveal: React.FC<RevealProps> = ({
  children,
  className = '',
  delay = 0,
  y = distance.revealY,
  once = true,
}) => {
  const reduced = useReducedMotionSafe();

  return (
    <motion.div
      initial={reduced ? { opacity: 0 } : { opacity: 0, y }}
      whileInView={reduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
      viewport={once ? viewportOnce : { once: false, amount: 0.2 }}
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

interface RevealListProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export const RevealList: React.FC<RevealListProps> = ({
  children,
  className = '',
  delay = 0,
}) => {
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
            staggerChildren: reduced ? 0 : stagger.list,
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
        hidden: reduced ? { opacity: 0 } : { opacity: 0, y: distance.revealY },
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

export const RevealBulletItem: React.FC<{
  children: React.ReactNode;
  className?: string;
  bulletClassName?: string;
}> = ({ children, className = '', bulletClassName = 'bg-rx-ember' }) => {
  const reduced = useReducedMotionSafe();

  return (
    <motion.li
      variants={{
        hidden: reduced ? { opacity: 0 } : { opacity: 0, y: 16 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: reduced ? 0.15 : dur.slow, ease: ease.out },
        },
      }}
      className={`flex items-start gap-3 ${className}`}
    >
      <motion.span
        variants={{
          hidden: reduced ? { opacity: 0 } : { opacity: 0, rotate: 45, scale: 0.6 },
          visible: {
            opacity: 1,
            rotate: 0,
            scale: 1,
            transition: { duration: reduced ? 0.15 : dur.base, ease: ease.out },
          },
        }}
        className={`mt-2 h-1.5 w-1.5 shrink-0 ${bulletClassName}`}
        aria-hidden="true"
      />
      <span>{children}</span>
    </motion.li>
  );
};
