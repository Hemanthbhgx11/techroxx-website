import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { PILLARS, PillarData } from '@/data/siteData';
import { useReducedMotionSafe } from '@/motion/useReducedMotionSafe';

interface PillarCardsProps {
  emerged: boolean;
}

const ROTATIONS = [-18, 14, -22, 19, -14, 21];

// Approximate screen offsets from center for desktop orbit (left 3, right 3)
const DESKTOP_START_OFFSETS = [
  { x: 360, y: 120 },
  { x: 380, y: 0 },
  { x: 360, y: -120 },
  { x: -360, y: 120 },
  { x: -380, y: 0 },
  { x: -360, y: -120 },
];

const PillarCardItem: React.FC<{
  pillar: PillarData;
  index: number;
  emerged: boolean;
  startOffset?: { x: number; y: number };
  extraClass?: string;
}> = ({ pillar, index, emerged, startOffset = { x: 0, y: -60 }, extraClass = '' }) => {
  const reduced = useReducedMotionSafe();

  return (
    <motion.div
      initial={
        reduced
          ? { opacity: 1 }
          : {
              opacity: 0,
              scale: 0.2,
              x: startOffset.x,
              y: startOffset.y,
              rotate: ROTATIONS[index % ROTATIONS.length],
              filter: 'blur(12px)',
            }
      }
      animate={
        emerged
          ? reduced
            ? { opacity: 1 }
            : {
                opacity: 1,
                scale: 1,
                x: 0,
                y: 0,
                rotate: 0,
                filter: 'blur(0px)',
              }
          : undefined
      }
      transition={{
        duration: reduced ? 0.15 : 1.1,
        delay: reduced ? 0 : index * 0.09,
        x: { duration: 1.1, delay: index * 0.09, ease: [0.16, 1, 0.3, 1] },
        y: { duration: 1.1, delay: index * 0.09, ease: [0.34, 1.56, 0.64, 1] },
        opacity: { duration: 0.6, delay: index * 0.09 },
        filter: { duration: 0.8, delay: index * 0.09 },
      }}
      className={extraClass}
    >
      <motion.div
        animate={
          emerged && !reduced
            ? { y: [-4, 4, -4] }
            : undefined
        }
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: index * 0.65,
        }}
      >
        <Link
          to={pillar.to}
          className="pillar-card group block w-full lg:w-[220px] rounded-xl border border-rx-line bg-rx-ink/55 px-4 py-3.5 lg:px-5 lg:py-4 backdrop-blur-md shadow-[0_0_40px_-12px_rgba(255,77,109,0.45)] transition-all duration-200 hover:-translate-y-1 hover:border-rx-ember/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rx-ember focus-visible:ring-offset-2 focus-visible:ring-offset-rx-ink"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em]">
              <span className="text-rx-gold">{pillar.num}</span>
              <span className="text-rx-cream/60">{pillar.label}</span>
            </div>
            <ArrowUpRight className="h-4 w-4 text-rx-cream/40 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-rx-ember" />
          </div>
          <p className="mt-2 text-[13px] leading-relaxed text-rx-cream/75">
            {pillar.oneLiner}
          </p>
        </Link>
      </motion.div>
    </motion.div>
  );
};

export const PillarCardsDesktop: React.FC<PillarCardsProps> = ({ emerged }) => {
  const reduced = useReducedMotionSafe();
  const left = PILLARS.slice(0, 3);
  const right = PILLARS.slice(3, 6);

  // SVG circuit trace paths from centre (500, 300) to left & right cards
  const tracePaths = [
    'M 500 300 Q 340 240 210 140',
    'M 500 300 L 185 300',
    'M 500 300 Q 340 360 210 460',
    'M 500 300 Q 660 240 790 140',
    'M 500 300 L 815 300',
    'M 500 300 Q 660 360 790 460',
  ];

  return (
    <>
      {/* Circuit traces (desktop only) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1000 600"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
      >
        {tracePaths.map((d, i) => (
          <motion.path
            key={i}
            d={d}
            fill="none"
            stroke="#FF4D6D"
            strokeWidth="1"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={
              emerged
                ? {
                    pathLength: 1,
                    opacity: reduced ? 0.15 : [0, 0.55, 0.15],
                  }
                : { pathLength: 0, opacity: 0 }
            }
            transition={{
              pathLength: { duration: 0.6, delay: i * 0.09 },
              opacity: { duration: 1.4, delay: i * 0.09 },
            }}
          />
        ))}
      </svg>

      {/* Left 3 cards */}
      <div className="pointer-events-auto hidden flex-col justify-center gap-4 lg:flex">
        {left.map((p, idx) => (
          <PillarCardItem
            key={p.num}
            pillar={p}
            index={idx}
            emerged={emerged}
            startOffset={DESKTOP_START_OFFSETS[idx]}
            extraClass={idx === 0 || idx === 2 ? 'translate-x-6' : ''}
          />
        ))}
      </div>

      {/* Right 3 cards */}
      <div className="pointer-events-auto hidden flex-col justify-center gap-4 lg:flex lg:order-3">
        {right.map((p, idx) => (
          <PillarCardItem
            key={p.num}
            pillar={p}
            index={idx + 3}
            emerged={emerged}
            startOffset={DESKTOP_START_OFFSETS[idx + 3]}
            extraClass={idx === 0 || idx === 2 ? '-translate-x-6' : ''}
          />
        ))}
      </div>
    </>
  );
};

export const PillarCardsMobileTablet: React.FC<PillarCardsProps> = ({ emerged }) => {
  return (
    <div className="mt-8 grid w-full grid-cols-2 gap-3 md:grid-cols-3 lg:hidden">
      {PILLARS.map((p, idx) => (
        <PillarCardItem
          key={p.num}
          pillar={p}
          index={idx}
          emerged={emerged}
          startOffset={{ x: 0, y: -40 }}
        />
      ))}
    </div>
  );
};
