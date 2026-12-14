import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export interface HeroPillarImageSpec {
  id: string;
  label: string;
  to: string;
  src: string;
  src320: string;
  alt: string;
  widthPx: number;
}

export const HERO_PILLARS: HeroPillarImageSpec[] = [
  {
    id: 'tech',
    label: 'TECH',
    to: '/learn',
    src: '/hero/tech.webp',
    src320: '/hero/tech-320.webp',
    alt: 'Developer laptop representing Technology',
    widthPx: 165,
  },
  {
    id: 'industry',
    label: 'INDUSTRY',
    to: '/services',
    src: '/hero/industry.webp',
    src320: '/hero/industry-320.webp',
    alt: 'Industrial robotic arm representing Industry',
    widthPx: 155,
  },
  {
    id: 'innovation',
    label: 'INNOVATION',
    to: '/services',
    src: '/hero/innovation.webp',
    src320: '/hero/innovation-320.webp',
    alt: 'Engineering quadcopter drone representing Innovation',
    widthPx: 175,
  },
  {
    id: 'growth',
    label: 'GROWTH & DEVELOPMENT',
    to: '/careers',
    src: '/hero/growth.webp',
    src320: '/hero/growth-320.webp',
    alt: 'Ascending 3D bar graph representing Growth and Development',
    widthPx: 150,
  },
  {
    id: 'career',
    label: 'CAREER',
    to: '/careers',
    src: '/hero/career.webp',
    src320: '/hero/career-320.webp',
    alt: 'Leather executive briefcase representing Career',
    widthPx: 160,
  },
  {
    id: 'talent',
    label: 'TALENT',
    to: '/departments',
    src: '/hero/talent.webp',
    src320: '/hero/talent-320.webp',
    alt: 'Graduation cap and medal representing Talent',
    widthPx: 165,
  },
];

interface PillarImagesProps {
  emerged: boolean;
  reducedMotion: boolean;
  mouseParallax: { x: number; y: number };
  enableParallax: boolean;
}

// Keep unused export name as a no-op if referenced, or Hero.tsx can stop importing it
export const PillarImagesTabletTop: React.FC<{
  emerged: boolean;
  reducedMotion: boolean;
}> = () => null;

export const PillarImages: React.FC<PillarImagesProps> = ({
  emerged,
  reducedMotion,
  mouseParallax,
  enableParallax,
}) => {
  const orbitRefs = useRef<(HTMLDivElement | null)[]>([]);
  const hoveredIdxRef = useRef<number | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  // Smooth 3D elliptical orbit on md+ screens (>= 768px) using direct DOM transforms (0 React re-renders/frame)
  useEffect(() => {
    if (!emerged) return;

    let angleOffset = 0;
    let currentSpeed = reducedMotion ? 0 : 0.22; // rad/s
    let emergeBlend = reducedMotion ? 1 : 0;
    let lastTime = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const isTablet = window.innerWidth < 1024;
      const availH = Math.max(460, window.innerHeight - 110);
      const rx = isTablet
        ? Math.min(300, window.innerWidth * 0.36)
        : Math.min(520, window.innerWidth * 0.37);
      const ry = isTablet
        ? Math.min(195, availH * 0.33)
        : Math.min(225, availH * 0.33);
      const imgScaleFactor = Math.min(1, availH / 720);
      const tiltRad = -0.11; // subtle ~6.3deg orbital plane tilt
      const cosTilt = Math.cos(tiltRad);
      const sinTilt = Math.sin(tiltRad);

      const targetSpeed =
        reducedMotion || hoveredIdxRef.current !== null ? 0 : 0.22;
      currentSpeed += (targetSpeed - currentSpeed) * 0.08;
      angleOffset += currentSpeed * dt;

      if (emergeBlend < 1) {
        emergeBlend = Math.min(1, emergeBlend + dt * 1.15);
      }
      // Cubic ease-out for emerge from center
      const easedEmerge = 1 - Math.pow(1 - emergeBlend, 3);

      for (let i = 0; i < HERO_PILLARS.length; i++) {
        const el = orbitRefs.current[i];
        if (!el) continue;

        const theta = angleOffset + (i / HERO_PILLARS.length) * Math.PI * 2;
        const rawX = Math.cos(theta) * rx * easedEmerge;
        const rawY = Math.sin(theta) * ry * easedEmerge;

        // Rotate orbital plane slightly for dynamic diagonal depth
        const x = rawX * cosTilt - rawY * sinTilt;
        const y = rawX * sinTilt + rawY * cosTilt;

        // Depth factor: +1 in front (bottom arc), -1 in back (top arc)
        const depth = Math.sin(theta);
        const isHovered = hoveredIdxRef.current === i;
        const scale =
          (0.66 + ((depth + 1) / 2) * 0.38) *
          imgScaleFactor *
          (0.35 + 0.65 * easedEmerge) *
          (isHovered ? 1.1 : 1);
        const opacity = (0.38 + ((depth + 1) / 2) * 0.62) * easedEmerge;
        const zIndex = isHovered ? 35 : depth > 0 ? 22 : 5;

        const px = enableParallax && !reducedMotion ? mouseParallax.x * 8 * (depth * 0.5 + 0.5) : 0;
        const py = enableParallax && !reducedMotion ? mouseParallax.y * 8 * (depth * 0.5 + 0.5) : 0;

        el.style.transform = `translate3d(${x + px}px, ${y + py}px, 0) translate(-50%, -50%) scale(${scale.toFixed(3)})`;
        el.style.opacity = isHovered ? '1' : opacity.toFixed(3);
        el.style.zIndex = String(zIndex);
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [emerged, reducedMotion, enableParallax, mouseParallax.x, mouseParallax.y]);

  return (
    <>
      {/* Desktop & Tablet (>= 768px): 3D Tilted Elliptical Orbital Ring */}
      <div className="pointer-events-none absolute inset-0 hidden items-center justify-center md:flex">
        {/* Subtle orbital ring hairline */}
        <motion.svg
          aria-hidden="true"
          viewBox="0 0 1100 540"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={emerged ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.85 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-none h-auto w-[92vw] max-w-[1100px] -rotate-[6.3deg]"
        >
          <ellipse
            cx="550"
            cy="270"
            rx="540"
            ry="275"
            fill="none"
            stroke="rgba(59, 16, 33, 0.14)"
            strokeWidth="1"
            strokeDasharray="4 8"
          />
        </motion.svg>

        {/* Orbiting Pillar Objects */}
        <div className="pointer-events-none absolute left-1/2 top-[53%] h-0 w-0">
          {HERO_PILLARS.map((item, idx) => {
            const isHovered = hoveredId === item.id;
            return (
              <div
                key={item.id}
                ref={(el) => {
                  orbitRefs.current[idx] = el;
                }}
                style={{
                  width: item.widthPx,
                  opacity: 0,
                  willChange: 'transform, opacity',
                }}
                className="pointer-events-auto absolute left-0 top-0"
                onMouseEnter={() => {
                  hoveredIdxRef.current = idx;
                  setHoveredId(item.id);
                }}
                onMouseLeave={() => {
                  hoveredIdxRef.current = null;
                  setHoveredId(null);
                }}
              >
                <Link
                  to={item.to}
                  className="group flex flex-col items-center text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9B6C0] rounded-xl p-1"
                >
                  <img
                    src={item.src}
                    srcSet={`${item.src320} 320w, ${item.src} 640w`}
                    sizes={`${item.widthPx}px`}
                    width={640}
                    height={640}
                    alt={item.alt}
                    className="h-auto w-full object-contain drop-shadow-[0_14px_24px_rgba(0,0,0,0.45)]"
                  />
                  <span
                    className={`mt-1.5 rounded-full px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.2em] transition-colors duration-200 ${
                      isHovered
                        ? 'bg-[#3B1021] text-white shadow-sm'
                        : 'text-[#3B1021]/85'
                    }`}
                  >
                    {item.label}
                  </span>
                </Link>
              </div>
            );
          })}
        </div>
      </div>

      {/* Mobile (<768px): clean 3x2 cards below headline */}
      <div className="relative z-10 mt-6 grid w-full max-w-sm grid-cols-3 gap-2.5 md:hidden">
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
              className="group flex h-full flex-col items-center justify-between rounded-2xl border border-[#3B1021]/10 bg-white/80 p-2.5 text-center shadow-[0_6px_18px_-8px_rgba(59,16,33,0.14)] backdrop-blur-sm transition-transform active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B1021]"
            >
              <img
                src={item.src320}
                srcSet={`${item.src320} 320w, ${item.src} 640w`}
                sizes="64px"
                width={640}
                height={640}
                alt={item.alt}
                className="h-16 w-16 object-contain"
              />
              <span className="mt-1.5 font-mono text-[9px] font-medium uppercase leading-tight tracking-[0.12em] text-[#3B1021]">
                {item.id === 'growth' ? 'GROWTH' : item.label}
              </span>
            </Link>
          </motion.div>
        ))}
      </div>
    </>
  );
};
