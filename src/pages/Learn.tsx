import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Search } from 'lucide-react';
import { LEARN_ARTICLES } from '@/data/siteData';
import { PageHero } from '@/motion/PageHero';
import { spring } from '@/motion/tokens';

const TOPICS = ['All', 'IoT', 'Hardware', 'AI', 'Full-Stack'] as const;

export const Learn: React.FC = () => {
  const [topic, setTopic] = useState<(typeof TOPICS)[number]>('All');
  const [query, setQuery] = useState('');
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);

  const filtered = LEARN_ARTICLES.filter((a) => {
    const matchTopic = topic === 'All' || a.topic === topic;
    const matchQuery =
      !query.trim() ||
      a.title.toLowerCase().includes(query.toLowerCase()) ||
      a.summary.toLowerCase().includes(query.toLowerCase());
    return matchTopic && matchQuery;
  });

  return (
    <main className="bg-rx-ink text-rx-cream">
      <PageHero
        breadcrumb="LEARN"
        lines={['Engineering guides', '& field manuals.']}
        highlightWord="field manuals."
        subtitle="Deep technical notes from the Techroxx R&D bench — ESP32 telemetry, PCB layout, Agentic AI, and MERN production."
      />

      <section className="mx-auto max-w-6xl px-6 py-16 sm:px-10 md:px-14">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div className="flex flex-wrap gap-2">
            {TOPICS.map((t) => {
              const active = topic === t;
              return (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTopic(t)}
                  className={`relative rounded-lg px-3.5 py-1.5 font-mono text-xs uppercase tracking-[0.16em] ${
                    active ? 'text-white' : 'text-rx-cream/60 hover:text-rx-cream'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="learn-topic-pill"
                      transition={spring.snap}
                      className="absolute inset-0 rounded-lg border border-rx-ember/40 bg-rx-wine"
                    />
                  )}
                  <span className="relative z-10">{t}</span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-rx-cream/40" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search guides..."
              className="w-full rounded-lg border border-rx-line bg-rx-steel/25 py-2.5 pl-10 pr-4 text-sm text-rx-cream placeholder:text-rx-cream/40 focus:border-rx-ember focus:outline-none"
            />
          </div>
        </div>

        {/* Signature Motion: Expanding Guide Rows on Hover */}
        <motion.div layout className="mt-10 divide-y divide-rx-line border-y border-rx-line">
          <AnimatePresence mode="popLayout">
            {filtered.map((article) => {
              const hovered = hoveredSlug === article.slug;
              return (
                <motion.div
                  key={article.slug}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={spring.soft}
                  onMouseEnter={() => setHoveredSlug(article.slug)}
                  onMouseLeave={() => setHoveredSlug(null)}
                >
                  <Link
                    to={`/learn/${article.slug}`}
                    className="group block py-7 px-3 transition-colors hover:bg-white/[0.02] sm:px-5"
                  >
                    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                      <div className="flex items-baseline gap-5">
                        <span className="font-mono text-xs text-rx-gold">
                          {article.num}
                        </span>
                        <div>
                          <h2 className="font-display text-xl font-semibold text-rx-cream transition-colors group-hover:text-rx-ember sm:text-2xl">
                            {article.title}
                          </h2>
                          <span className="mt-1 inline-block font-mono text-[11px] uppercase tracking-[0.18em] text-rx-cream/45">
                            {article.topic} · {article.readTime}
                          </span>
                        </div>
                      </div>
                      <ArrowRight className="h-5 w-5 shrink-0 text-rx-cream/40 transition-transform duration-200 group-hover:translate-x-2 group-hover:text-rx-ember" />
                    </div>

                    <AnimatePresence initial={false}>
                      {hovered && (
                        <motion.p
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.22 }}
                          className="overflow-hidden pl-9 pt-3 text-sm leading-relaxed text-rx-cream/70"
                        >
                          {article.summary}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </Link>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </section>
    </main>
  );
};
