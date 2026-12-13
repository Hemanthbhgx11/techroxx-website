import { useCallback, useEffect, useRef } from 'react';
import gsap from 'gsap';

export interface BurstAnimState {
  cubeScale: number;
  cubeOpacity: number;
  rotSpeed: number;
  chargeOffset: number; // 0 -> 0.02 during charge
  edgeOpacity: number; // 0.6 -> 1.0 during charge
  edgeBright: number; // 0 = #C9B6C0, 1 = #F4EFF2
  coreScale: number;
  coreIntensity: number;
  separateProgress: number; // 0 = assembled, 1 = separated to fixed positions
  plateOpacity: number; // 1 -> 0 as plates burst outward so white hero text stays crisp
  ambientActive: boolean;
  scrollPushZ: number;
  scrollCoreScale: number;
}

export function createInitialBurstState(): BurstAnimState {
  return {
    cubeScale: 0.9,
    cubeOpacity: 0,
    rotSpeed: 0.3,
    chargeOffset: 0,
    edgeOpacity: 0.6,
    edgeBright: 0,
    coreScale: 0,
    coreIntensity: 0.4,
    separateProgress: 0,
    plateOpacity: 1,
    ambientActive: false,
    scrollPushZ: 0,
    scrollCoreScale: 1,
  };
}

interface UseBurstTimelineOptions {
  ready: boolean;
  reducedMotion: boolean;
  onImagesEmerge: () => void;
  onHeadlineReveal: () => void;
  onNavbarReveal: () => void;
}

export function useBurstTimeline({
  ready,
  reducedMotion,
  onImagesEmerge,
  onHeadlineReveal,
  onNavbarReveal,
}: UseBurstTimelineOptions) {
  const animRef = useRef<BurstAnimState>(createInitialBurstState());
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const pulseElRef = useRef<HTMLDivElement | null>(null);

  const applySettled = useCallback(() => {
    const s = animRef.current;
    s.cubeScale = 1;
    s.cubeOpacity = 1;
    s.rotSpeed = 0;
    s.chargeOffset = 0;
    s.edgeOpacity = 0.55;
    s.edgeBright = 0;
    s.coreScale = 0.28;
    s.coreIntensity = 0.35;
    s.separateProgress = 1;
    s.plateOpacity = 0;
    s.coreScale = 0;
    s.ambientActive = true;
  }, []);

  const run = useCallback(
    (skipIntro = false) => {
      tlRef.current?.kill();

      if (reducedMotion || skipIntro) {
        applySettled();
        onImagesEmerge();
        onHeadlineReveal();
        onNavbarReveal();
        return;
      }

      Object.assign(animRef.current, createInitialBurstState());
      const s = animRef.current;
      const tl = gsap.timeline();
      tlRef.current = tl;

      // 0.0 - 0.9s: Reveal
      tl.to(s, { cubeScale: 1, cubeOpacity: 1, duration: 0.9, ease: 'power3.out' }, 0);

      // 0.9 - 1.6s: Charge (subtle — no shaking, no flicker)
      tl.to(s, { rotSpeed: 1.35, duration: 0.7, ease: 'power2.in' }, 0.9);
      tl.to(s, { chargeOffset: 0.02, duration: 0.7, ease: 'power2.in' }, 0.9);
      tl.to(s, { edgeOpacity: 1.0, edgeBright: 1.0, duration: 0.7, ease: 'power2.in' }, 0.9);
      tl.to(s, { coreScale: 0.35, coreIntensity: 1.4, duration: 0.7, ease: 'power2.in' }, 0.9);

      // 1.6s: Burst — one soft #C9B6C0 radial-gradient glow pulse (0 -> 0.5 -> 0 over 0.4s)
      tl.call(
        () => {
          if (pulseElRef.current) {
            gsap.fromTo(
              pulseElRef.current,
              { opacity: 0, scale: 0.75 },
              {
                opacity: 0.5,
                scale: 1.15,
                duration: 0.16,
                ease: 'power2.out',
                onComplete: () => {
                  if (pulseElRef.current) {
                    gsap.to(pulseElRef.current, {
                      opacity: 0,
                      scale: 1.35,
                      duration: 0.24,
                      ease: 'power2.out',
                    });
                  }
                },
              }
            );
          }
        },
        undefined,
        1.6
      );

      // 1.6 - 2.8s: Plates separate & fade out cleanly (expo.out, 1.2s)
      tl.to(s, { separateProgress: 1, duration: 1.2, ease: 'expo.out' }, 1.6);
      tl.to(s, { plateOpacity: 0, duration: 1.0, ease: 'power2.out' }, 1.75);
      tl.to(s, { edgeBright: 0, edgeOpacity: 0.55, duration: 0.8, ease: 'power2.out' }, 1.6);
      tl.to(s, { coreScale: 0, coreIntensity: 0, duration: 0.8, ease: 'power2.out' }, 1.9);

      // 1.8 - 3.0s: Images emerge
      tl.call(onImagesEmerge, undefined, 1.8);

      // 2.4 - 3.2s: Headline & Navbar reveal
      tl.call(onHeadlineReveal, undefined, 2.4);
      tl.call(onNavbarReveal, undefined, 2.6);

      // 3.2s+: Ambient
      tl.call(
        () => {
          s.ambientActive = true;
          s.rotSpeed = 0;
          try {
            sessionStorage.setItem('rx-hero-played', '1');
          } catch {
            // ignore storage errors
          }
        },
        undefined,
        3.2
      );
    },
    [reducedMotion, applySettled, onImagesEmerge, onHeadlineReveal, onNavbarReveal]
  );

  useEffect(() => {
    if (!ready) return;
    let played = false;
    try {
      played = sessionStorage.getItem('rx-hero-played') === '1';
    } catch {
      played = false;
    }
    run(played);

    return () => {
      tlRef.current?.kill();
    };
  }, [ready, run]);

  const replay = useCallback(() => {
    try {
      sessionStorage.removeItem('rx-hero-played');
    } catch {
      // ignore
    }
    run(false);
  }, [run]);

  return { animRef, pulseElRef, replay };
}
