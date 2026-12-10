import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { LEARN_ARTICLES } from '@/data/siteData';
import { SplitHeading } from '@/motion/SplitHeading';
import { Reveal } from '@/motion/Reveal';
import { PlateDivider } from '@/motion/PlateDivider';

export const LearnSection: React.FC = () => {
  return (
    <section className="bg-rx-ink py-20 text-rx-cream sm:py-28">
      <div className="mx-auto max-w-7xl px-6 sm:px-10 md:px-14">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SplitHeading
            eyebrow="05 — ENGINEERING GUIDES"
            lines={['Field manuals from', 'the Techroxx bench.']}
            highlightWord="Techroxx bench."
            className="font-display text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl"
          />
          <Link
            to="/learn"
            className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.2em] text-rx-cream/70 hover:text-rx-ember transition-colors"
          >
            <span>Open Learn Hub</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-12 divide-y divide-rx-line border-y border-rx-line">
          {LEARN_ARTICLES.map((article, idx) => (
            <Reveal key={article.slug} delay={idx * 0.05}>
              <Link
                to={`/learn/${article.slug}`}
                className="group flex flex-col justify-between gap-4 py-6 transition-colors hover:bg-white/[0.02] px-2 sm:flex-row sm:items-center sm:px-4"
              >
                <div className="flex items-baseline gap-5">
                  <span className="font-mono text-xs text-rx-gold">
                    {article.num}
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-medium text-rx-cream transition-colors group-hover:text-rx-ember sm:text-2xl">
                      {article.title}
                    </h3>
                    <p className="mt-1 text-sm text-rx-cream/60">
                      {article.summary}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4 shrink-0">
                  <span className="rounded border border-rx-line px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.15em] text-rx-cream/60">
                    {article.topic}
                  </span>
                  <ArrowUpRight className="h-5 w-5 text-rx-cream/40 transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-rx-ember" />
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>

      <PlateDivider className="mt-12" />
    </section>
  );
};
