import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { DEPARTMENTS } from '@/data/siteData';
import { PageHero } from '@/motion/PageHero';
import { MagneticButton } from '@/motion/MagneticButton';
import { spring } from '@/motion/tokens';
import { useReducedMotionSafe } from '@/motion/useReducedMotionSafe';

export const Departments: React.FC = () => {
  const reduced = useReducedMotionSafe();
  const [openModules, setOpenModules] = useState<Record<string, number | null>>({
    cse: 0,
    ece: 0,
    management: 0,
  });

  const toggleModule = (deptId: string, idx: number) => {
    setOpenModules((prev) => ({
      ...prev,
      [deptId]: prev[deptId] === idx ? null : idx,
    }));
  };

  return (
    <main className="bg-rx-ink text-rx-cream">
      <PageHero
        breadcrumb="DEPARTMENTS"
        lines={['Three disciplines.', 'Built for production.']}
        highlightWord="production."
        subtitle="Industry-aligned engineering and management tracks combining lab hardware, cloud systems, and real mentor code reviews."
      />

      {/* Signature Motion: Sticky Stacking Cards on desktop, vertical stack on mobile */}
      <section className="mx-auto max-w-6xl px-6 py-20 sm:px-10 md:px-14">
        <div className="space-y-10 md:space-y-16">
          {DEPARTMENTS.map((dept, deptIdx) => (
            <motion.article
              key={dept.id}
              initial={reduced ? { opacity: 1 } : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6 }}
              style={{
                top: `${88 + deptIdx * 24}px`,
              }}
              className="rounded-2xl border border-rx-line bg-rx-wine-deep/90 p-7 shadow-2xl backdrop-blur-md md:sticky md:p-10"
            >
              <div className="grid gap-8 lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <span className="font-mono text-xs uppercase tracking-[0.22em] text-rx-gold">
                    TRACK {dept.num} · {dept.shortName}
                  </span>
                  <h2 className="mt-3 font-display text-2xl font-semibold text-rx-cream sm:text-3xl">
                    {dept.name}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-rx-cream/70">
                    {dept.summary}
                  </p>

                  {/* Skill chips with spring.snap stagger */}
                  <div className="mt-6 flex flex-wrap gap-2">
                    {dept.skills.map((skill, sIdx) => (
                      <motion.span
                        key={skill}
                        initial={reduced ? { opacity: 1 } : { opacity: 0, scale: 0.85 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ ...spring.snap, delay: reduced ? 0 : sIdx * 0.04 }}
                        className="rounded-md border border-rx-ember/30 bg-rx-ink/60 px-3 py-1 font-mono text-[11px] text-rx-cream/85"
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>

                  <div className="mt-8">
                    <MagneticButton to="/contact" variant="primary">
                      Apply for {dept.shortName}
                    </MagneticButton>
                  </div>
                </div>

                {/* Curriculum Accordion (one open at a time) */}
                <div className="lg:col-span-7">
                  <p className="rx-micro-label mb-4">Curriculum Modules</p>
                  <div className="divide-y divide-rx-line rounded-xl border border-rx-line bg-rx-ink/50">
                    {dept.modules.map((mod, mIdx) => {
                      const isOpen = openModules[dept.id] === mIdx;
                      return (
                        <div key={mod.title} className="px-5 py-4">
                          <button
                            type="button"
                            onClick={() => toggleModule(dept.id, mIdx)}
                            aria-expanded={isOpen}
                            className="flex w-full items-center justify-between gap-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rx-ember rounded-sm"
                          >
                            <span className="font-medium text-sm text-rx-cream sm:text-base">
                              {mod.title}
                            </span>
                            <motion.span
                              animate={{ rotate: isOpen ? 45 : 0 }}
                              transition={spring.snap}
                              className="shrink-0 text-rx-ember"
                            >
                              <Plus className="h-4 w-4" />
                            </motion.span>
                          </button>
                          <AnimatePresence initial={false}>
                            {isOpen && (
                              <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                transition={{ duration: 0.25 }}
                                className="overflow-hidden"
                              >
                                <p className="pt-3 text-sm leading-relaxed text-rx-cream/65">
                                  {mod.detail}
                                </p>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      );
                    })}
                  </div>

                  <div className="mt-5 rounded-xl border border-rx-line bg-rx-ink/40 px-5 py-4">
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-rx-gold">
                      Career Outcomes
                    </p>
                    <p className="mt-1.5 text-sm text-rx-cream/75">
                      {dept.careers.join(' · ')}
                    </p>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>
    </main>
  );
};
