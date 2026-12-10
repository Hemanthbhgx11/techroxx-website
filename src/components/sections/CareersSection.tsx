import React from 'react';
import { SplitHeading } from '@/motion/SplitHeading';
import { MagneticButton } from '@/motion/MagneticButton';
import { Reveal } from '@/motion/Reveal';

export const CareersSection: React.FC = () => {
  return (
    <section className="bg-rx-wine py-24 text-rx-cream sm:py-32">
      <div className="mx-auto max-w-5xl px-6 text-center sm:px-10 md:px-14">
        <SplitHeading
          eyebrow="06 — CAREERS & PORTFOLIOS"
          lines={['Leave with a portfolio,', 'not just a certificate.']}
          className="font-display text-4xl font-semibold tracking-tight text-rx-cream sm:text-5xl md:text-6xl"
        />
        <Reveal delay={0.2}>
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-rx-cream/80">
            Every Techroxx intern ships verified code or hardware with real commit
            logs, mentor evaluations, and direct referrals to Hyderabad product teams.
          </p>
        </Reveal>
        <div className="mt-9 flex justify-center">
          <MagneticButton to="/careers" variant="primary">
            Inspect Intern Portfolios
          </MagneticButton>
        </div>
      </div>
    </section>
  );
};
