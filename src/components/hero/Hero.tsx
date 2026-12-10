import React, { Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { RotateCcw } from 'lucide-react';
import { useExplosionTimeline } from './useExplosionTimeline';
import { CssCubeFallback } from './CssCubeFallback';
import { PillarCardsDesktop, PillarCardsMobileTablet } from './PillarCards';
import { MagneticButton } from '@/motion/MagneticButton';
import { ease } from '@/motion/tokens';
import { useReducedMotionSafe } from '@/motion/useReducedMotionSafe';

gsap.registerPlugin(ScrollTrigger);

const HeroCanvas = React.lazy(() => import('./HeroCanvas'));

function detectWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

interface HeroProps {
  onNavbarReveal: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onNavbarReveal }) => {
  const reduced = useReducedMotionSafe();
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const mouseRef = useRef({ x: 0, y: 0 });

  const [emerged, setEmerged] = useState(reduced);
  const [headlineVisible, setHeadlineVisible] = useState(reduced);
  const [inView, setInView] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const [hasWebGL, setHasWebGL] = useState(true);

  useEffect(() => {
    setHasWebGL(detectWebGL());
    const checkMobile = () => {
      const mobile =
        window.innerWidth < 768 ||
        (typeof navigator !== 'undefined' && navigator.hardwareConcurrency <= 4);
      setIsMobile(mobile);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const handlePillarsEmerge = useCallback(() => setEmerged(true), []);
  const handleHeadlineReveal = useCallback(() => setHeadlineVisible(true), []);

  const { animRef, flashElRef, replay } = useExplosionTimeline({
    reducedMotion: reduced,
    onPillarsEmerge: handlePillarsEmerge,
    onHeadlineReveal: handleHeadlineReveal,
    onNavbarReveal,
  });

  // Pause R3F frameloop when hero is off-screen
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  // Mouse parallax tracking
  useEffect(() => {
    if (reduced) return;
    const onMove = (e: MouseEvent) => {
      mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [reduced]);

  // Scroll-scrubbed hero exit (desktop)
  useEffect(() => {
    if (reduced || !sectionRef.current || isMobile) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=80%',
          pin: true,
          scrub: 1,
        },
      });

      tl.to(animRef.current, { scrollPushZ: 6, scrollCoreScale: 0, ease: 'none' }, 0);
      if (headlineRef.current) {
        tl.to(
          headlineRef.current,
          { scale: 0.92, opacity: 0, ease: 'none' },
          0
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [reduced, isMobile, animRef]);

  const handleReplay = () => {
    setEmerged(false);
    setHeadlineVisible(false);
    replay();
  };

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden rx-hero-bg px-6 pt-24 pb-16 sm:px-10 md:px-14"
    >
      {/* Engineering lab floor grid */}
      <div className="pointer-events-none absolute inset-0 rx-lab-grid" aria-hidden="true" />

      {/* z-0: WebGL Canvas or CSS Fallback */}
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
        {hasWebGL && !reduced ? (
          <Suspense fallback={<CssCubeFallback />}>
            <HeroCanvas
              animRef={animRef}
              isMobile={isMobile}
              inView={inView}
              mouseRef={mouseRef}
            />
          </Suspense>
        ) : (
          <CssCubeFallback exploded={emerged} />
        )}
      </div>

      {/* z-10: DOM layer (Pillar cards + Headline + CTAs) */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-8 lg:flex-row">
        {/* Left/Right orbit cards on desktop + SVG traces */}
        <PillarCardsDesktop emerged={emerged} />

        {/* Center Headline & CTAs */}
        <div
          ref={headlineRef}
          className="order-1 mx-auto flex max-w-2xl flex-col items-center text-center lg:order-2"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: headlineVisible ? 1 : 0 }}
            transition={{ duration: reduced ? 0.15 : 0.5, ease: ease.out }}
            className="rx-micro-label mb-5 flex items-center gap-2"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-rx-ember animate-pulse" />
            <span>HYDERABAD · EST. ECOSYSTEM</span>
          </motion.div>

          <h1 className="font-display text-4xl font-semibold leading-[1.02] tracking-tight text-rx-cream sm:text-5xl md:text-6xl lg:text-7xl">
            {['Bridging Industry,', 'Innovation, Talent', '& Technology.'].map(
              (line, idx) => (
                <span key={idx} className="block overflow-hidden">
                  <motion.span
                    className="block"
                    initial={reduced ? { opacity: 0 } : { y: '110%', opacity: 0 }}
                    animate={
                      headlineVisible
                        ? reduced
                          ? { opacity: 1 }
                          : { y: '0%', opacity: 1 }
                        : undefined
                    }
                    transition={{
                      duration: reduced ? 0.15 : 0.8,
                      delay: reduced ? 0 : idx * 0.1,
                      ease: ease.out,
                    }}
                  >
                    {line.includes('Technology') ? (
                      <>
                        &amp;{' '}
                        <span className="rx-gradient-text">Technology</span>.
                      </>
                    ) : (
                      line
                    )}
                  </motion.span>
                </span>
              )
            )}
          </h1>

          <motion.p
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: 16 }}
            animate={
              headlineVisible
                ? { opacity: 1, y: 0 }
                : undefined
            }
            transition={{
              duration: reduced ? 0.15 : 0.7,
              delay: reduced ? 0 : 0.35,
              ease: ease.out,
            }}
            className="mx-auto mt-6 max-w-md text-center text-sm leading-relaxed text-rx-cream/70 md:text-base"
          >
            An R&amp;D and consultancy hub where students, engineers and companies
            build real products together — from PCB to cloud.
          </motion.p>

          <motion.div
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: 16 }}
            animate={headlineVisible ? { opacity: 1, y: 0 } : undefined}
            transition={{
              duration: reduced ? 0.15 : 0.6,
              delay: reduced ? 0 : 0.45,
              ease: ease.out,
            }}
            className="mt-8 flex flex-wrap justify-center gap-3"
          >
            <MagneticButton to="/departments" variant="primary">
              Explore Programs
            </MagneticButton>
            <MagneticButton to="/events" variant="secondary" showArrow={false}>
              Upcoming Hackathons
            </MagneticButton>
          </motion.div>

          {/* Mobile & Tablet Pillar Cards */}
          <PillarCardsMobileTablet emerged={emerged} />
        </div>
      </div>

      {/* Bottom-left Replay button (hidden in reduced motion) */}
      {!reduced && (
        <button
          type="button"
          onClick={handleReplay}
          className="absolute bottom-6 left-6 z-10 inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-rx-cream/40 transition-colors hover:text-rx-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rx-ember rounded-sm sm:left-10 md:left-14"
        >
          <RotateCcw className="h-3 w-3" />
          <span>Replay</span>
        </button>
      )}

      {/* Bottom-center Scroll cue */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-5 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 sm:flex"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-rx-cream/45">
          SCROLL
        </span>
        <div className="relative h-8 w-px overflow-hidden bg-rx-line">
          {!reduced && (
            <motion.span
              animate={{ y: [0, 28, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute left-1/2 top-0 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-rx-ember"
            />
          )}
        </div>
      </div>

      {/* z-20: Detonation flash overlay (max opacity 0.35) */}
      <div
        ref={flashElRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 bg-[#FFD6DE] opacity-0"
      />
    </section>
  );
};
