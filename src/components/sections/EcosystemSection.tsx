import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { PILLARS, PARTNER_LOGOS } from '@/data/siteData';
import { SplitHeading } from '@/motion/SplitHeading';
import { SpotlightCard } from '@/motion/SpotlightCard';
import { RevealList, RevealBulletItem } from '@/motion/Reveal';
import { Marquee } from '@/motion/Marquee';
import { PlateDivider } from '@/motion/PlateDivider';

export const EcosystemSection: React.FC = () => {
  return (
    <section className="relative bg-rx-ink py-20 text-rx-cream sm:py-28">
      <div className="mx-auto max-w-7xl px-6 sm:px-10 md:px-14">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SplitHeading
            eyebrow="01 — ECOSYSTEM"
            lines={['Six pillars.', 'One connected lab.']}
            highlightWord="connected lab."
            className="font-display text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl"
          />
          <p className="max-w-md text-sm leading-relaxed text-rx-cream/65">
            Every pillar inside the Techroxx cube feeds the next — academic rigs
            feed R&amp;D, R&amp;D feeds consultancy, and live products build careers.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {PILLARS.map((pillar, idx) => (
            <SpotlightCard key={pillar.num} delay={idx * 0.06} clickable>
              <Link
                to={pillar.to}
                className="flex h-full flex-col justify-between p-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rx-ember"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs uppercase tracking-[0.2em] text-rx-gold">
                      {pillar.num} · {pillar.label}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-rx-cream/40 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-rx-ember" />
                  </div>
                  <p className="mt-4 text-base font-medium leading-snug text-rx-cream">
                    {pillar.oneLiner}
                  </p>
                  <RevealList className="mt-5 space-y-2 text-xs leading-relaxed text-rx-cream/65">
                    {pillar.bullets.map((b) => (
                      <RevealBulletItem key={b}>{b}</RevealBulletItem>
                    ))}
                  </RevealList>
                </div>
              </Link>
            </SpotlightCard>
          ))}
        </div>

        <div className="mt-16 border-t border-rx-line pt-6">
          <p className="rx-micro-label mb-2 text-center">
            Academic &amp; Industry Collaborations
          </p>
          <Marquee items={PARTNER_LOGOS} />
        </div>
      </div>

      <PlateDivider className="mt-8" />
    </section>
  );
};
