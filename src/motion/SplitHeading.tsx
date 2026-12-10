import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { dur, ease, viewportOnce } from './tokens';
import { useReducedMotionSafe } from './useReducedMotionSafe';

interface SplitHeadingProps {
  lines: string[];
  highlightWord?: string;
  eyebrow?: string;
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
  duration?: number;
  immediate?: boolean;
}

export const SplitHeading: React.FC<SplitHeadingProps> = ({
  lines,
  highlightWord,
  eyebrow,
  as: Tag = 'h2',
  className = '',
  duration = dur.reveal,
  immediate = false,
}) => {
  const reduced = useReducedMotionSafe();
  const [typedCount, setTypedCount] = useState(eyebrow ? (reduced ? eyebrow.length : 0) : 0);
  const [showCursor, setShowCursor] = useState(Boolean(eyebrow) && !reduced);
  const [inView, setInView] = useState(immediate);

  useEffect(() => {
    if (!eyebrow || reduced || !inView) return;
    let current = 0;
    const interval = window.setInterval(() => {
      current += 1;
      setTypedCount(current);
      if (current >= eyebrow.length) {
        window.clearInterval(interval);
        window.setTimeout(() => setShowCursor(false), 1000);
      }
    }, 20);
    return () => window.clearInterval(interval);
  }, [eyebrow, reduced, inView]);

  const renderLineContent = (line: string) => {
    if (!highlightWord || !line.includes(highlightWord)) {
      return line;
    }
    const parts = line.split(highlightWord);
    return (
      <>
        {parts[0]}
        <motion.span
          initial={reduced ? undefined : { backgroundPosition: '100% 0%' }}
          animate={inView && !reduced ? { backgroundPosition: '0% 0%' } : undefined}
          transition={{ duration: 0.9, delay: 0.35, ease: ease.out }}
          className="rx-gradient-text inline-block"
        >
          {highlightWord}
        </motion.span>
        {parts.slice(1).join(highlightWord)}
      </>
    );
  };

  return (
    <motion.div
      onViewportEnter={() => setInView(true)}
      viewport={viewportOnce}
    >
      {eyebrow && (
        <div className="rx-micro-label mb-4 flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-rx-ember animate-pulse" aria-hidden="true" />
          <span>
            {reduced ? eyebrow : eyebrow.slice(0, typedCount)}
            {showCursor && (
              <span
                className="ml-0.5 inline-block h-[11px] w-[6px] translate-y-[1px] bg-rx-ember animate-pulse"
                aria-hidden="true"
              />
            )}
          </span>
        </div>
      )}
      <Tag className={className}>
        {lines.map((line, i) => (
          <span key={i} className="block overflow-hidden">
            <motion.span
              className="block"
              initial={reduced ? { opacity: 0 } : { y: '110%', opacity: 0 }}
              animate={
                inView
                  ? reduced
                    ? { opacity: 1 }
                    : { y: '0%', opacity: 1 }
                  : undefined
              }
              transition={{
                duration: reduced ? 0.15 : duration,
                delay: reduced ? 0 : i * 0.08,
                ease: ease.out,
              }}
            >
              {renderLineContent(line)}
            </motion.span>
          </span>
        ))}
      </Tag>
    </motion.div>
  );
};
