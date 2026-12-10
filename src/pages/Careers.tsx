import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { INTERN_PORTFOLIOS, InternPortfolio } from '@/data/siteData';
import { PageHero } from '@/motion/PageHero';
import { CountUp } from '@/motion/CountUp';
import { MagneticButton } from '@/motion/MagneticButton';
import { spring } from '@/motion/tokens';

const TRACKS = ['All', 'Software', 'AI / ML', 'Embedded', 'Management'] as const;

export const Careers: React.FC = () => {
  const [track, setTrack] = useState<(typeof TRACKS)[number]>('All');
  const [selected, setSelected] = useState<InternPortfolio | null>(null);

  const filtered = INTERN_PORTFOLIOS.filter(
    (p) => track === 'All' || p.track === track
  );

  return (
    <main className="bg-rx-ink text-rx-cream">
      <PageHero
        breadcrumb="CAREERS"
        lines={['Leave with a portfolio,', 'not just a certificate.']}
        highlightWord="portfolio,"
        subtitle="Explore verified engineering projects shipped by Techroxx interns — from quantized PCB vision models to ESP32 telemetry."
      />

      {/* Placement Stats */}
      <section className="mx-auto max-w-7xl px-6 pt-16 sm:px-10 md:px-14">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {[
            { label: 'Interns Mentored', to: 180, suffix: '+' },
            { label: 'Production Deployments', to: 95, suffix: '+' },
            { label: 'Hiring Partners', to: 24, suffix: '' },
            { label: 'Placement Rate', to: 89, suffix: '%' },
          ].map((s) => (
            <div
              key={s.label}
              className="rounded-xl border border-rx-line bg-rx-wine-deep/30 p-5"
            >
              <div className="text-2xl font-semibold text-rx-gold sm:text-3xl">
                <CountUp to={s.to} suffix={s.suffix} />
              </div>
              <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-rx-cream/55">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Signature Motion: Filterable Masonry Portfolio Grid + shared layoutId modal */}
      <section className="mx-auto max-w-7xl px-6 py-16 sm:px-10 md:px-14">
        <div className="flex flex-wrap gap-2">
          {TRACKS.map((t) => {
            const active = track === t;
            return (
              <button
                key={t}
                type="button"
                onClick={() => setTrack(t)}
                className={`relative rounded-lg px-4 py-2 font-mono text-xs uppercase tracking-[0.16em] ${
                  active ? 'text-white' : 'text-rx-cream/60 hover:text-rx-cream'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="careers-track-pill"
                    transition={spring.snap}
                    className="absolute inset-0 rounded-lg border border-rx-ember/40 bg-rx-wine"
                  />
                )}
                <span className="relative z-10">{t}</span>
              </button>
            );
          })}
        </div>

        <motion.div
          layout
          className="mt-10 columns-1 gap-6 space-y-6 sm:columns-2 lg:columns-3"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((item) => (
              <motion.div
                key={item.id}
                layout
                layoutId={`intern-card-${item.id}`}
                onClick={() => setSelected(item)}
                data-cursor="VIEW"
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={spring.soft}
                className="group relative break-inside-avoid cursor-pointer overflow-hidden rounded-xl border border-rx-line bg-rx-steel/20"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="p-5">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-rx-gold">
                    {item.id} · {item.track}
                  </span>
                  <h3 className="mt-1 font-display text-xl font-semibold text-rx-cream">
                    {item.name}
                  </h3>
                  <p className="text-xs text-rx-cream/60">{item.role}</p>
                </div>

                {/* Hover overlay sliding up */}
                <div className="absolute inset-x-0 bottom-0 translate-y-full border-t border-rx-ember/40 bg-rx-ink/95 p-5 backdrop-blur-md transition-transform duration-300 group-hover:translate-y-0">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-rx-ember">
                    SHIPPED PROJECT
                  </p>
                  <p className="mt-1 font-medium text-sm text-rx-cream">
                    {item.project}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {item.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-rx-line px-2 py-0.5 font-mono text-[10px] text-rx-cream/75"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* Shared layoutId detail modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[75] flex items-center justify-center bg-rx-ink/75 p-4 backdrop-blur-sm"
            onClick={() => setSelected(null)}
          >
            <motion.div
              layoutId={`intern-card-${selected.id}`}
              transition={spring.soft}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg overflow-hidden rounded-2xl border border-rx-line bg-rx-ink shadow-2xl"
            >
              <div className="relative h-56 w-full">
                <img
                  src={selected.image}
                  alt={selected.name}
                  className="h-full w-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Close modal"
                  className="absolute right-4 top-4 rounded-lg bg-rx-ink/80 p-2 text-rx-cream"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="p-7">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-rx-gold">
                  {selected.id} · {selected.role}
                </span>
                <h3 className="mt-1 font-display text-2xl font-semibold text-rx-cream">
                  {selected.project}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-rx-cream/75">
                  {selected.summary}
                </p>
                <div className="mt-4 rounded-lg border border-rx-ember/30 bg-rx-wine/30 px-4 py-3 text-xs text-rx-cream">
                  <strong className="font-mono uppercase tracking-wider text-rx-gold">
                    Verified Outcome:
                  </strong>{' '}
                  {selected.outcome}
                </div>
                <div className="mt-6">
                  <MagneticButton to="/contact" variant="primary">
                    Apply for Internship
                  </MagneticButton>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
};
