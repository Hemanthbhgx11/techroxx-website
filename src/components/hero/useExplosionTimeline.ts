import { useCallback, useEffect, useRef } from 'react';
import gsap from 'gsap';

export function mulberry32(seed: number) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export interface ExplosionAnimState {
  cubeScale: number;
  cubeOpacity: number;
  rotSpeed: number;
  seamGlow: number;
  logoEmissive: number;
  scanY: number;
  scanOpacity: number;
  jitter: number;
  implodeProgress: number; // 0 = sphere 3 units, 1 = pulled into cube
  detachProgress: number; // 0 = assembled, 1 = detached
  burstProgress: number; // 0 = origin, 1 = burst outward
  particleOpacity: number;
  coreScale: number;
  bloomIntensity: number;
  shakeAmount: number;
  shockwaveScale: number;
  shockwaveOpacity: number;
  scrollPushZ: number;
  scrollCoreScale: number;
  ambientActive: boolean;
}

export function createInitialAnimState(): ExplosionAnimState {
  return {
    cubeScale: 0.85,
    cubeOpacity: 0,
    rotSpeed: 0.25,
    seamGlow: 0.15,
    logoEmissive: 0,
    scanY: 1.35,
    scanOpacity: 0,
    jitter: 0,
    implodeProgress: 0,
    detachProgress: 0,
    burstProgress: 0,
    particleOpacity: 0.65,
    coreScale: 0,
    bloomIntensity: 0.6,
    shakeAmount: 0,
    shockwaveScale: 0.2,
    shockwaveOpacity: 0,
    scrollPushZ: 0,
    scrollCoreScale: 1,
    ambientActive: false,
  };
}

interface UseExplosionTimelineOptions {
  reducedMotion: boolean;
  onPillarsEmerge: () => void;
  onHeadlineReveal: () => void;
  onNavbarReveal: () => void;
  onFlash?: (opacity: number) => void;
}

export function useExplosionTimeline({
  reducedMotion,
  onPillarsEmerge,
  onHeadlineReveal,
  onNavbarReveal,
  onFlash,
}: UseExplosionTimelineOptions) {
  const animRef = useRef<ExplosionAnimState>(createInitialAnimState());
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const flashElRef = useRef<HTMLDivElement | null>(null);

  const applySettledState = useCallback(() => {
    const s = animRef.current;
    s.cubeScale = 1;
    s.cubeOpacity = 1;
    s.rotSpeed = 0.08;
    s.seamGlow = 0;
    s.logoEmissive = 0;
    s.scanOpacity = 0;
    s.jitter = 0;
    s.implodeProgress = 1;
    s.detachProgress = 1;
    s.burstProgress = 1;
    s.particleOpacity = 0;
    s.coreScale = 0.35;
    s.bloomIntensity = 0.8;
    s.shakeAmount = 0;
    s.shockwaveOpacity = 0;
    s.ambientActive = true;
  }, []);

  const runTimeline = useCallback(
    (skipIntro = false) => {
      if (tlRef.current) {
        tlRef.current.kill();
      }

      if (reducedMotion || skipIntro) {
        applySettledState();
        if (!reducedMotion && skipIntro) {
          animRef.current.detachProgress = 0.7;
          gsap.to(animRef.current, {
            detachProgress: 1,
            duration: 0.6,
            ease: 'power3.out',
          });
        }
        onPillarsEmerge();
        onHeadlineReveal();
        onNavbarReveal();
        return;
      }

      Object.assign(animRef.current, createInitialAnimState());

      const s = animRef.current;
      const tl = gsap.timeline();
      tlRef.current = tl;

      // 0.0 - 1.2s: Idle / reveal + scan line
      tl.to(s, { cubeScale: 1, cubeOpacity: 1, duration: 0.9, ease: 'power3.out' }, 0);
      tl.to(s, { scanOpacity: 0.85, duration: 0.15 }, 0.1);
      tl.to(s, { scanY: -1.35, duration: 0.95, ease: 'power1.inOut' }, 0.15);
      tl.to(s, { scanOpacity: 0, duration: 0.15 }, 1.05);

      // 1.2 - 2.2s: Charge
      tl.to(s, { rotSpeed: 1.6, duration: 1.0, ease: 'power2.in' }, 1.2);
      tl.to(s, { seamGlow: 1.0, duration: 1.0, ease: 'power2.in' }, 1.2);
      tl.to(s, { logoEmissive: 2.0, duration: 1.0, ease: 'power2.in' }, 1.2);
      tl.to(s, { jitter: 0.035, duration: 1.0, ease: 'power2.in' }, 1.2);
      tl.to(s, { implodeProgress: 1, duration: 1.0, ease: 'power2.in' }, 1.2);

      // 2.2s: Detonation
      tl.call(
        () => {
          if (flashElRef.current) {
            gsap.fromTo(
              flashElRef.current,
              { opacity: 0 },
              { opacity: 0.35, duration: 0.06, yoyo: true, repeat: 1, ease: 'power2.out' }
            );
          }
          onFlash?.(0.35);
        },
        undefined,
        2.2
      );

      tl.to(s, { bloomIntensity: 2.4, duration: 0.08, ease: 'power2.out' }, 2.2);
      tl.to(s, { bloomIntensity: 0.8, duration: 0.6, ease: 'power3.out' }, 2.28);
      tl.to(s, { shakeAmount: 0.06, duration: 0.05 }, 2.2);
      tl.to(s, { shakeAmount: 0, duration: 0.3, ease: 'power3.out' }, 2.25);

      tl.to(s, { shockwaveScale: 7, duration: 0.8, ease: 'expo.out' }, 2.2);
      tl.fromTo(
        s,
        { shockwaveOpacity: 0.9 },
        { shockwaveOpacity: 0, duration: 0.8, ease: 'expo.out' },
        2.2
      );
      tl.to(s, { coreScale: 1, duration: 0.45, ease: 'back.out(2)' }, 2.2);

      // 2.2 - 3.6s: Plates detach + particles burst
      tl.to(s, { detachProgress: 1, duration: 1.4, ease: 'expo.out' }, 2.2);
      tl.to(s, { seamGlow: 0, logoEmissive: 0, jitter: 0, duration: 0.3 }, 2.2);
      tl.to(s, { burstProgress: 1, duration: 1.4, ease: 'expo.out' }, 2.2);
      tl.to(s, { particleOpacity: 0, duration: 1.5, ease: 'power2.out' }, 2.3);

      // 2.6 - 4.2s: Pillars emerge + core settles to 0.35
      tl.call(onPillarsEmerge, undefined, 2.6);
      tl.to(s, { coreScale: 0.35, duration: 1.1, ease: 'power3.out' }, 2.6);

      // 3.4 - 4.4s: Headline & Navbar reveal
      tl.call(onHeadlineReveal, undefined, 3.4);
      tl.call(onNavbarReveal, undefined, 3.6);

      // 4.4s -> ambient
      tl.call(
        () => {
          s.ambientActive = true;
          s.rotSpeed = 0.05;
          try {
            sessionStorage.setItem('techroxx_hero_played', '1');
          } catch {
            // ignore storage errors
          }
        },
        undefined,
        4.4
      );
    },
    [reducedMotion, applySettledState, onPillarsEmerge, onHeadlineReveal, onNavbarReveal, onFlash]
  );

  useEffect(() => {
    let alreadyPlayed = false;
    try {
      alreadyPlayed = sessionStorage.getItem('techroxx_hero_played') === '1';
    } catch {
      alreadyPlayed = false;
    }

    runTimeline(alreadyPlayed);

    return () => {
      tlRef.current?.kill();
    };
  }, [runTimeline]);

  const replay = useCallback(() => {
    try {
      sessionStorage.removeItem('techroxx_hero_played');
    } catch {
      // ignore
    }
    runTimeline(false);
  }, [runTimeline]);

  return { animRef, flashElRef, replay };
}
