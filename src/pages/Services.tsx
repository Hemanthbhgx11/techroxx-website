import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SERVICES } from '@/data/siteData';
import { PageHero } from '@/motion/PageHero';
import { MagneticButton } from '@/motion/MagneticButton';
import { RevealList, RevealBulletItem } from '@/motion/Reveal';
import { useReducedMotionSafe } from '@/motion/useReducedMotionSafe';

gsap.registerPlugin(ScrollTrigger);

const ServiceIconSvg: React.FC<{ index: number }> = ({ index }) => {
  const paths = [
    'M4 18 L12 6 L20 18 Z',
    'M4 12 H10 L14 6 L18 18 L20 12',
    'M4 7 H20 M4 12 H20 M4 17 H20',
    'M12 3 V21 M3 12 H21',
    'M5 5 H19 V19 H5 Z M9 9 H15 V15 H9 Z',
    'M12 12 m-7 0 a 7 7 0 1 0 14 0 a 7 7 0 1 0 -14 0 M12 2 V5 M12 19 V22',
  ];

  return (
    <svg viewBox="0 0 24 24" className="h-8 w-8 text-rx-ember" fill="none" stroke="currentColor" strokeWidth="1.6">
      <motion.path
        d={paths[index % paths.length]}
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      />
    </svg>
  );
};

export const Services: React.FC = () => {
  const reduced = useReducedMotionSafe();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  // Signature Motion: Pinned horizontal scroll on desktop (>= 768px)
  useEffect(() => {
    if (reduced || !wrapperRef.current || !trackRef.current) return;
    const isDesktop = window.matchMedia('(min-width: 768px)').matches;
    if (!isDesktop) return;

    const ctx = gsap.context(() => {
      const track = trackRef.current!;
      const getScrollAmount = () => -(track.scrollWidth - window.innerWidth + 120);

      gsap.to(track, {
        x: getScrollAmount,
        ease: 'none',
        scrollTrigger: {
          trigger: wrapperRef.current,
          start: 'top top',
          end: () => `+=${Math.abs(getScrollAmount())}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const idx = Math.min(
              SERVICES.length - 1,
              Math.floor(self.progress * SERVICES.length)
            );
            setActiveIdx(idx);
          },
        },
      });
    }, wrapperRef);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <main className="bg-rx-ink text-rx-cream">
      <PageHero
        breadcrumb="SERVICES"
        lines={['Consultancy, automation', '& hardware R&D.']}
        highlightWord="hardware R&D."
        subtitle="Partner with our Hyderabad engineering pods to ship enterprise integrations, AI workflows, and custom PCB telemetry."
      />

      <section
        ref={wrapperRef}
        className="relative overflow-hidden py-16 md:flex md:min-h-screen md:flex-col md:justify-center"
      >
        <div className="mx-auto mb-8 flex w-full max-w-7xl items-center justify-between px-6 sm:px-10 md:px-14">
          <span className="rx-micro-label">SERVICE CAPABILITIES</span>
          <span className="font-mono text-sm text-rx-gold tabular-nums">
            0{activeIdx + 1} / 0{SERVICES.length}
          </span>
        </div>

        <div
          ref={trackRef}
          className="flex flex-col gap-6 px-6 sm:px-10 md:flex-row md:gap-8 md:px-14"
        >
          {SERVICES.map((svc, idx) => (
            <div
              key={svc.id}
              className="flex w-full shrink-0 flex-col justify-between rounded-2xl border border-rx-line bg-rx-wine-deep/45 p-8 md:w-[440px]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-rx-gold">
                    {svc.num} · {svc.category}
                  </span>
                  <ServiceIconSvg index={idx} />
                </div>

                <h2 className="mt-6 font-display text-2xl font-semibold text-rx-cream sm:text-3xl">
                  {svc.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-rx-cream/70">
                  {svc.description}
                </p>

                <RevealList className="mt-6 space-y-2.5 text-xs text-rx-cream/80">
                  {svc.deliverables.map((d) => (
                    <RevealBulletItem key={d}>{d}</RevealBulletItem>
                  ))}
                </RevealList>
              </div>

              <div className="mt-8 border-t border-rx-line pt-6">
                <MagneticButton to="/contact" variant="primary">
                  Talk to us
                </MagneticButton>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
};
