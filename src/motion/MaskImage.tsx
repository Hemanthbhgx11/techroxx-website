import React from 'react';
import { motion } from 'framer-motion';
import { dur, ease, viewportOnce } from './tokens';
import { useReducedMotionSafe } from './useReducedMotionSafe';

interface MaskImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  delay?: number;
}

export const MaskImage: React.FC<MaskImageProps> = ({
  src,
  alt,
  className = '',
  imgClassName = '',
  delay = 0,
}) => {
  const reduced = useReducedMotionSafe();

  return (
    <motion.div
      initial={reduced ? { opacity: 0 } : { clipPath: 'inset(100% 0 0 0)', opacity: 0.5 }}
      whileInView={reduced ? { opacity: 1 } : { clipPath: 'inset(0 0% 0 0)', opacity: 1 }}
      viewport={viewportOnce}
      transition={{
        duration: reduced ? 0.15 : dur.reveal,
        delay: reduced ? 0 : delay,
        ease: ease.out,
      }}
      className={`overflow-hidden ${className}`}
    >
      <motion.img
        src={src}
        alt={alt}
        loading="lazy"
        initial={reduced ? undefined : { scale: 1.08 }}
        whileInView={reduced ? undefined : { scale: 1 }}
        viewport={viewportOnce}
        transition={{
          duration: reduced ? 0.15 : dur.reveal,
          delay: reduced ? 0 : delay,
          ease: ease.out,
        }}
        className={`h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03] ${imgClassName}`}
      />
    </motion.div>
  );
};
