import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotionSafe } from './useReducedMotionSafe';

gsap.registerPlugin(ScrollTrigger);

let globalLenis: Lenis | null = null;

export function getLenis(): Lenis | null {
  return globalLenis;
}

/**
 * Initializes Lenis smooth scroll on desktop pointer devices when reduced motion is off.
 * Syncs with GSAP ScrollTrigger.
 */
export function useLenis(): void {
  const reduced = useReducedMotionSafe();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (reduced) return;

    const isTouch =
      typeof window !== 'undefined' &&
      (window.matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window);

    if (isTouch) return;

    const lenis = new Lenis({
      lerp: 0.1,
      wheelMultiplier: 1,
      smoothWheel: true,
    });

    lenisRef.current = lenis;
    globalLenis = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const rafTick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(rafTick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(rafTick);
      lenis.destroy();
      lenisRef.current = null;
      globalLenis = null;
    };
  }, [reduced]);
}
