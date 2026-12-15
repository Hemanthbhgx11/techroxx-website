import React from 'react';
import { motion } from 'framer-motion';
import { dur, ease, viewportOnce } from './tokens';
import { useReducedMotionSafe } from './useReducedMotionSafe';

interface SplitHeadingProps {
  lines: string[];
  eyebrow?: string;
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
}

export const SplitHeading: React.FC<SplitHeadingProps> = ({
  lines,
  eyebrow,
  as: Tag = 'h2',
  className = '',
}) => {
  const reduced = useReducedMotionSafe();

  return (
    <div>
      {eyebrow && (
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={viewportOnce}
          transition={{ duration: reduced ? 0.15 : 0.35, ease: ease.out }}
          className="mb-2"
        >
          {eyebrow}
        </motion.div>
      )}
      <Tag className={className}>
        {lines.map((line, i) => (
          <span key={i} className="block overflow-hidden pb-[0.14em] -mb-[0.14em]">
            <motion.span
              className="block"
              initial={reduced ? { opacity: 0 } : { y: '105%', opacity: 0 }}
              whileInView={reduced ? { opacity: 1 } : { y: '0%', opacity: 1 }}
              viewport={viewportOnce}
              transition={{
                duration: reduced ? 0.15 : dur.reveal,
                delay: reduced ? 0 : i * 0.08,
                ease: ease.out,
              }}
            >
              {line}
            </motion.span>
          </span>
        ))}
      </Tag>
    </div>
  );
};
