import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export interface HeroPillarImageSpec {
  id: string;
  label: string;
  to: string;
  src: string;
  src320: string;
  alt: string;
  // Desktop loose arc slot (3 left, 3 right)
  desktopClass: string;
  widthPx: number;
  startX: number;
  startY: number;
  floatDur: number;
}

export const HERO_PILLARS: HeroPillarImageSpec[] = [
  {
    id: 'tech',
    label: 'TECH',
    to: '/learn',
    src: '/hero/tech.webp',
    src320: '/hero/tech-320.webp',
    alt: 'Developer laptop representing Technology',
    desktopClass: 'lg:left-[5%] lg:top-[16%]',
    widthPx: 175,
    startX: 380,
    startY: 160,
    floatDur: 5.4,
  },
  {
    id: 'industry',
    label: 'INDUSTRY',
    to: '/services',
    src: '/hero/industry.webp',
    src320: '/hero/industry-320.webp',
    alt: 'Industrial robotic arm representing Industry',
    desktopClass: 'lg:left-[3%] lg:top-[44%]',
    widthPx: 160,
    startX: 420,
    startY: 10,
    floatDur: 6.2,
  },
  {
    id: 'innovation',
    label: 'INNOVATION',
    to: '/services',
    src: '/hero/innovation.webp',
    src320: '/hero/innovation-320.webp',
    alt: 'Engineering quadcopter drone representing Innovation',
    desktopClass: 'lg:left-[7%] lg:bottom-[10%]',
    widthPx: 185,
    startX: 360,
    startY: -150,
    floatDur: 5.8,
  },
  {
    id: 'growth',
    label: 'GROWTH & DEVELOPMENT',
    to: '/careers',
    src: '/hero/growth.webp',
    src320: '/hero/growth-320.webp',
    alt: 'Ascending 3D bar graph representing Growth and Development',
    desktopClass: 'lg:right-[6%] lg:top-[15%]',
    widthPx: 155,
    startX: -370,
    startY: 160,
    floatDur: 6.6,
  },
  {
    id: 'career',
    label: 'CAREER',
    to: '/careers',
    src: '/hero/career.webp',
    src320: '/hero/career-320.webp',
    alt: 'Leather executive briefcase representing Career',
    desktopClass: 'lg:right-[3%] lg:top-[43%]',
    widthPx: 170,
    startX: -410,
    startY: 10,
    floatDur: 5.2,
  },
  {
    id: 'talent',
    label: 'TALENT',
    to: '/departments',
    src: '/hero/talent.webp',
    src320: '/hero/talent-320.webp',
    alt: 'Graduation cap and medal representing Talent',
    desktopClass: 'lg:right-[6%] lg:bottom-[10%]',
    widthPx: 175,
    startX: -360,
    startY: -150,
    floatDur: 6.9,
  },
];

interface PillarImagesProps {
  emerged: boolean;
  reducedMotion: boolean;
  mouseParallax: { x: number; y: number };
  enableParallax: boolean;
}

export const PillarImages: React.FC<PillarImagesProps> = ({
  emerged,
  reducedMotion,
  mouseParallax,
  enableParallax,
}) => {
  return (
    <>
      {/* Desktop (>=1024px): 3 left + 3 right in loose arc around centered headline */}
      <div className="pointer-events-none absolute inset-0 z-10 hidden lg:block">
        {HERO_PILLARS.map((item, idx) => (
          <div
            key={item.id}
            style={{
              width: item.widthPx,
              transform:
                enableParallax && !reducedMotion
                  ? `translate3d(${mouseParallax.x * 10}px, ${mouseParallax.y * 10}px, 0)`
                  : undefined,
              transition: 'transform 160ms ease-out',
            }}
            className={`pointer-events-auto absolute ${item.desktopClass}`}
          >
            <motion.div
              initial={
                reducedMotion
                  ? { opacity: 1 }
                  : { opacity: 0, scale: 0.3, x: item.startX, y: item.startY }
              }
              animate={
                emerged
                  ? { opacity: 1, scale: 1, x: 0, y: 0 }
                  : undefined
              }
              transition={{
                duration: reducedMotion ? 0.15 : 0.9,
                delay: reducedMotion ? 0 : idx * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <motion.div
                animate={
                  emerged && !reducedMotion ? { y: [-6, 6, -6] } : undefined
                }
                transition={{
                  duration: item.floatDur,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: idx * 0.4,
                }}
              >
                <Link
                  to={item.to}
                  className="group flex flex-col items-center text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9B6C0] rounded-lg p-1"
                >
                  <img
                    src={item.src}
                    srcSet={`${item.src320} 320w, ${item.src} 640w`}
                    sizes={`${item.widthPx}px`}
                    width={640}
                    height={640}
                    alt={item.alt}
                    className="h-auto w-full object-contain transition-transform duration-200 group-hover:scale-105"
                  />
                  <span className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-[#C9B6C0] transition-colors duration-200 group-hover:text-[#F4EFF2]">
                    {item.label}
                  </span>
                </Link>
              </motion.div>
            </motion.div>
          </div>
        ))}
      </div>

      {/* Tablet (768-1023px): 3 above, 3 below (120px) & Mobile (<768px): 3x2 grid (96px) */}
      <div className="relative z-10 mt-8 grid w-full max-w-2xl grid-cols-3 gap-4 md:gap-6 lg:hidden">
        {HERO_PILLARS.map((item, idx) => (
          <motion.div
            key={item.id}
            initial={
              reducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.3, y: -24 }
            }
            animate={emerged ? { opacity: 1, scale: 1, y: 0 } : undefined}
            transition={{
              duration: reducedMotion ? 0.15 : 0.75,
              delay: reducedMotion ? 0 : idx * 0.07,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            <Link
              to={item.to}
              className="group flex flex-col items-center text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9B6C0] rounded-lg p-1"
            >
              <img
                src={item.src320}
                srcSet={`${item.src320} 320w, ${item.src} 640w`}
                sizes="(max-width: 767px) 96px, 120px"
                width={640}
                height={640}
                alt={item.alt}
                className="h-24 w-24 object-contain md:h-[120px] md:w-[120px]"
              />
              <span className="mt-1.5 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-[#C9B6C0] group-hover:text-[#F4EFF2]">
                {item.label}
              </span>
            </Link>
          </motion.div>
        ))}
      </div>
    </>
  );
};
