import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { DEPARTMENTS } from '@/data/siteData';
import { SplitHeading } from '@/motion/SplitHeading';
import { spring } from '@/motion/tokens';
import { PlateDivider } from '@/motion/PlateDivider';

export const DepartmentsSection: React.FC = () => {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <section className="bg-rx-cream py-20 text-rx-ink sm:py-28">
      <div className="mx-auto max-w-7xl px-6 sm:px-10 md:px-14">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SplitHeading
            eyebrow="02 — ACADEMIC DEPARTMENTS"
            lines={['Industry tracks across', 'three core disciplines.']}
            className="font-display text-3xl font-semibold tracking-tight text-rx-ink sm:text-4xl md:text-5xl"
          />
          <Link
            to="/departments"
            className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.2em] text-rx-wine hover:text-rx-ember transition-colors"
          >
            <span>Explore full curriculum</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-12 divide-y divide-rx-ink/15 border-y border-rx-ink/15">
          {DEPARTMENTS.map((dept) => {
            const open = hoveredId === dept.id;
            return (
              <motion.div
                key={dept.id}
                layout
                transition={spring.soft}
                onMouseEnter={() => setHoveredId(dept.id)}
                onMouseLeave={() => setHoveredId(null)}
                onClick={() => setHoveredId(open ? null : dept.id)}
                className="group cursor-pointer py-7 transition-colors hover:bg-rx-wine/[0.03] px-3 sm:px-5"
              >
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                  <div className="flex items-baseline gap-5">
                    <span className="font-mono text-xs text-rx-wine/70">
                      {dept.num}
                    </span>
                    <div>
                      <h3 className="font-display text-2xl font-semibold text-rx-ink sm:text-3xl">
                        {dept.name}
                      </h3>
                      <p className="mt-1 text-sm text-rx-ink/70">{dept.tagline}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {dept.skills.slice(0, 4).map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md border border-rx-wine/20 bg-rx-wine/5 px-2.5 py-1 font-mono text-[11px] text-rx-wine"
                      >
                        {skill}
                      </span>
                    ))}
                    <ArrowUpRight className="ml-2 h-4 w-4 text-rx-wine/50 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-rx-ember" />
                  </div>
                </div>

                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <div className="mt-6 grid gap-6 border-t border-rx-ink/10 pt-5 md:grid-cols-3">
                        <p className="text-sm leading-relaxed text-rx-ink/75">
                          {dept.summary}
                        </p>
                        <div className="space-y-1.5">
                          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-rx-wine/70">
                            Core Modules
                          </p>
                          {dept.modules.map((m) => (
                            <p key={m.title} className="text-xs text-rx-ink/80">
                              • {m.title}
                            </p>
                          ))}
                        </div>
                        <div className="flex flex-col justify-between">
                          <div>
                            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-rx-wine/70">
                              Target Roles
                            </p>
                            <p className="mt-1 text-xs text-rx-ink/80">
                              {dept.careers.join(' · ')}
                            </p>
                          </div>
                          <Link
                            to="/departments"
                            className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-rx-wine hover:text-rx-ember"
                          >
                            View track details <ArrowUpRight className="h-3.5 w-3.5" />
                          </Link>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>

      <PlateDivider className="mt-10" />
    </section>
  );
};
