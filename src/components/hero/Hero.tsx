import React, { Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, RotateCcw } from 'lucide-react';
import { useDeviceTier } from './useDeviceTier';
import { useBurstTimeline } from './useBurstTimeline';
import { HERO_PILLARS, PillarImages, PillarImagesTabletTop } from './PillarImages';
import { CssLogoCube } from './CssLogoCube';
import { useReducedMotionSafe } from '@/motion/useReducedMotionSafe';

gsap.registerPlugin(ScrollTrigger);

const LogoCubeCanvas = React.lazy(() => import('./LogoCubeCanvas'));

interface HeroProps {
  onNavbarReveal: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onNavbarReveal }) => {
  const reduced = useReducedMotionSafe();
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const mouseRef = useRef({ x: 0, y: 0 });

  const { tier, ready: tierReady } = useDeviceTier(reduced);
  const [imagesDecoded, setImagesDecoded] = useState(false);
  const [emerged, setEmerged] = useState(reduced);
  const [headlineVisible, setHeadlineVisible] = useState(reduced);
  const [inView, setInView] = useState(true);
  const [dprCapped, setDprCapped] = useState(false);
  const [forceCssFallback, setForceCssFallback] = useState(false);
  const [mouseParallax, setMouseParallax] = useState({ x: 0, y: 0 });

  // Preload all 6 pillar images before burst starts (2.5s timeout fallback)
  useEffect(() => {
    let settled = false;
    const timer = window.setTimeout(() => {
      if (!settled) {
        settled = true;
        setImagesDecoded(true);
      }
    }, 2500);

    Promise.all(
      HERO_PILLARS.map((p) => {
        const img = new Image();
        img.src = p.src;
        return typeof img.decode === 'function'
          ? img.decode().catch(() => undefined)
          : Promise.resolve();
      })
    ).then(() => {
      if (!settled) {
        settled = true;
        window.clearTimeout(timer);
        setImagesDecoded(true);
      }
    });

    return () => window.clearTimeout(timer);
  }, []);

  const handleImagesEmerge = useCallback(() => setEmerged(true), []);
  const handleHeadlineReveal = useCallback(() => setHeadlineVisible(true), []);

  const readyToStart = tierReady && imagesDecoded;

  // Safety fallback: guarantee headline & pillars never stay hidden on slow software WebGL
  useEffect(() => {
    const t = window.setTimeout(() => {
      setEmerged(true);
      setHeadlineVisible(true);
      onNavbarReveal();
    }, 3400);
    return () => window.clearTimeout(t);
  }, [onNavbarReveal]);

  const { animRef, pulseElRef, replay } = useBurstTimeline({
    ready: readyToStart,
    reducedMotion: reduced,
    onImagesEmerge: handleImagesEmerge,
    onHeadlineReveal: handleHeadlineReveal,
    onNavbarReveal,
  });

  // Pause frameloop when scrolled out of view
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

  const enableParallax = tier === 3 && !dprCapped && !reduced && !forceCssFallback;

  // Light desktop mouse parallax
  useEffect(() => {
    if (!enableParallax) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;

    let raf = 0;
    const onMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -(e.clientY / window.innerHeight) * 2 + 1;
      mouseRef.current.x = nx;
      mouseRef.current.y = ny;

      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        setMouseParallax({ x: -nx, y: ny });
      });
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(raf);
    };
  }, [enableParallax]);

  const useWebGL = tier >= 1 && !forceCssFallback && !reduced;

  const handleReplay = () => {
    setEmerged(false);
    setHeadlineVisible(false);
    replay();
  };

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[100svh] w-full flex-col items-center justify-center overflow-hidden rx-hero-bg px-4 pt-20 pb-20 sm:px-10 sm:pt-24 sm:pb-12 md:px-14"
    >
      {/* Subtle lab grid */}
      <div className="pointer-events-none absolute inset-0 rx-lab-grid" aria-hidden="true" />

      {/* Soft single #3B1021 / #C9B6C0 glow pulse behind cube at 1.6s */}
      <div
        ref={pulseElRef}
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(circle, rgba(59,16,33,0.22) 0%, rgba(201,182,192,0) 68%)',
        }}
        className="pointer-events-none absolute left-1/2 top-1/2 z-[1] h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-0"
      />

      {/* 3D Logo Cube or CSS Fallback */}
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
        {useWebGL ? (
          <Suspense fallback={<CssLogoCube />}>
            <LogoCubeCanvas
              animRef={animRef}
              mouseRef={mouseRef}
              tier={tier}
              inView={inView}
              dprCapped={dprCapped}
              enableParallax={enableParallax}
              onDecline={() => setDprCapped(true)}
              onFallback={() => {
                setForceCssFallback(true);
                setEmerged(true);
                setHeadlineVisible(true);
                onNavbarReveal();
              }}
            />
          </Suspense>
        ) : (
          <CssLogoCube separated={emerged} />
        )}
      </div>

      {/* Tablet top 3 pillar images */}
      <PillarImagesTabletTop emerged={emerged} reducedMotion={reduced} />

      {/* Centered Headline & CTAs */}
      <div
        ref={headlineRef}
        className="relative z-30 mx-auto flex w-full max-w-3xl flex-col items-center text-center"
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: headlineVisible ? 1 : 0 }}
          transition={{ duration: reduced ? 0.15 : 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="rx-micro-label mb-3"
        >
          HYDERABAD · TECHNOLOGY ECOSYSTEM
        </motion.div>

        <h1 className="font-display text-3xl font-bold leading-[1.14] tracking-tight text-[#1A0E14] sm:text-4xl lg:text-5xl xl:text-6xl">
          {['Bridging Industry, Innovation,', 'Talent & Technology.'].map(
            (line, idx) => (
              <span key={idx} className="block overflow-hidden pb-[0.14em] -mb-[0.14em]">
                <motion.span
                  className="block"
                  initial={reduced ? { opacity: 0 } : { y: '105%', opacity: 0 }}
                  animate={
                    headlineVisible
                      ? reduced
                        ? { opacity: 1 }
                        : { y: '0%', opacity: 1 }
                      : undefined
                  }
                  transition={{
                    duration: reduced ? 0.15 : 0.65,
                    delay: reduced ? 0 : idx * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  {line.includes('Technology') ? (
                    <>
                      Talent &amp; <span className="text-[#3B1021]">Technology</span>.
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
          animate={headlineVisible ? { opacity: 1, y: 0 } : undefined}
          transition={{
            duration: reduced ? 0.15 : 0.55,
            delay: reduced ? 0 : 0.25,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="mt-4 max-w-md text-sm leading-relaxed text-[#6B5B53] md:text-base"
        >
          An R&amp;D and consultancy hub where students, engineers and companies
          build real products together — from PCB to cloud.
        </motion.p>

        <motion.div
          initial={reduced ? { opacity: 0 } : { opacity: 0, y: 16 }}
          animate={headlineVisible ? { opacity: 1, y: 0 } : undefined}
          transition={{
            duration: reduced ? 0.15 : 0.55,
            delay: reduced ? 0 : 0.35,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="mt-5 flex flex-wrap justify-center gap-2.5 sm:mt-6 sm:gap-3"
        >
          <Link
            to="/departments"
            className="group inline-flex items-center gap-2 rounded-lg bg-[#3B1021] px-5 py-2.5 text-xs font-medium !text-white no-underline shadow-md transition-colors duration-200 hover:bg-[#521830] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B1021] sm:px-6 sm:py-3 sm:text-sm"
          >
            <span>Explore Programs</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
          <Link
            to="/events"
            className="inline-flex items-center rounded-lg border border-[#C9B6C0] bg-white/80 px-5 py-2.5 text-xs font-medium !text-[#1A0E14] no-underline transition-colors duration-200 hover:border-[#3B1021] hover:text-[#3B1021] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B1021] sm:px-6 sm:py-3 sm:text-sm"
          >
            Upcoming Hackathons
          </Link>
        </motion.div>
      </div>

      {/* 6 Transparent Pillar Images (DOM <img>) — after headline on mobile/tablet, absolute arc on desktop */}
      <PillarImages
        emerged={emerged}
        reducedMotion={reduced}
        mouseParallax={mouseParallax}
        enableParallax={enableParallax}
      />

      {/* Bottom-left Replay button */}
      {!reduced && (
        <button
          type="button"
          onClick={handleReplay}
          className="absolute bottom-6 left-6 z-20 inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-[#6B5B53] transition-colors hover:text-[#3B1021] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B1021] sm:left-10 md:left-14"
        >
          <RotateCcw className="h-3 w-3" />
          <span>Replay</span>
        </button>
      )}
    </section>
  );
};
