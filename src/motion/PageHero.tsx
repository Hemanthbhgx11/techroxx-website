import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { SplitHeading } from './SplitHeading';
import { Reveal } from './Reveal';
import { PlateDivider } from './PlateDivider';
import { ease } from './tokens';
import { useReducedMotionSafe } from './useReducedMotionSafe';

interface PageHeroProps {
  breadcrumb: string;
  lines: string[];
  highlightWord?: string;
  subtitle: string;
}

const STATIC_PLATES = [
  { top: '16%', left: '8%', size: 42, depth: 0.7 },
  { top: '28%', right: '10%', size: 54, depth: 1.0 },
  { top: '62%', left: '14%', size: 34, depth: 0.5 },
  { top: '68%', right: '16%', size: 46, depth: 0.85 },
  { top: '20%', left: '72%', size: 28, depth: 0.45 },
  { top: '50%', right: '6%', size: 36, depth: 0.65 },
];

export const PageHero: React.FC<PageHeroProps> = ({
  breadcrumb,
  lines,
  highlightWord,
  subtitle,
}) => {
  const reduced = useReducedMotionSafe();
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (reduced) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;

    const onMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      setMouse({ x: nx, y: ny });
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [reduced]);

  return (
    <section className="relative flex min-h-[60svh] flex-col justify-end overflow-hidden rx-hero-bg pt-28">
      <div className="pointer-events-none absolute inset-0 rx-lab-grid" aria-hidden="true" />

      {/* Quiet echo of exploded cube plates */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {STATIC_PLATES.map((p, idx) => (
          <div
            key={idx}
            style={{
              top: p.top,
              left: p.left,
              right: p.right,
              width: p.size,
              height: p.size,
              transform: reduced
                ? undefined
                : `translate3d(${mouse.x * 12 * p.depth}px, ${mouse.y * 12 * p.depth}px, 0) rotate(${
                    idx * 14 - 20
                  }deg)`,
              transition: 'transform 220ms ease-out',
              background:
                'linear-gradient(135deg, rgba(43,43,49,0.75) 0%, rgba(59,16,33,0.4) 100%)',
            }}
            className="absolute hidden rounded-[4px] border border-rx-line/70 shadow-lg md:block"
          />
        ))}
      </div>

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-10 sm:px-10 md:px-14">
        <motion.div
          initial={reduced ? { opacity: 0 } : { opacity: 0, x: -16 }}
          animate={reduced ? { opacity: 1 } : { opacity: 1, x: 0 }}
          transition={{ duration: reduced ? 0.15 : 0.5, ease: ease.out }}
          className="rx-micro-label mb-5 flex items-center gap-2 text-rx-gold/80"
        >
          <span>HOME</span>
          <span className="text-rx-cream/30">/</span>
          <span className="text-rx-cream/70">{breadcrumb}</span>
        </motion.div>

        <SplitHeading
          as="h1"
          lines={lines}
          highlightWord={highlightWord}
          immediate
          className="font-display text-4xl font-semibold leading-[1.04] tracking-tight text-rx-cream sm:text-5xl md:text-6xl"
        />

        <Reveal delay={0.2}>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-rx-cream/70 md:text-lg">
            {subtitle}
          </p>
        </Reveal>
      </div>

      <div className="relative z-10 border-t border-rx-line bg-rx-ink/40">
        <PlateDivider />
      </div>
    </section>
  );
};
