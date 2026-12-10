import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Calendar, MapPin, X } from 'lucide-react';
import { PageHero } from '@/motion/PageHero';
import { MagneticButton } from '@/motion/MagneticButton';
import { spring } from '@/motion/tokens';
import { useToast } from '@/motion/Toast';

type EventCategory = 'All' | 'Hackathons' | 'Bootcamps' | 'Sprints' | 'Past';

interface EventItem {
  id: string;
  title: string;
  category: Exclude<EventCategory, 'All' | 'Past'>;
  date: string;
  venue: string;
  status: 'upcoming' | 'past';
  summary: string;
}

const EVENTS_LIST: EventItem[] = [
  {
    id: 'evt-1',
    title: 'Hyderabad Telemetry Hackathon 2027',
    category: 'Hackathons',
    date: 'JAN 24, 2027',
    venue: 'Techroxx R&D Lab, Hyderabad',
    status: 'upcoming',
    summary: '24-hour hardware + cloud sprint building ESP32 telemetry nodes and live anomaly dashboards.',
  },
  {
    id: 'evt-2',
    title: 'Cloud & Agentic AI Bootcamp',
    category: 'Bootcamps',
    date: 'FEB 12, 2027',
    venue: 'SNIST × Techroxx',
    status: 'upcoming',
    summary: '5-day hands-on cohort covering LangGraph, Zod contracts, Docker, and production deployment.',
  },
  {
    id: 'evt-3',
    title: 'MERN Production Code Sprint',
    category: 'Sprints',
    date: 'MAR 06, 2027',
    venue: 'Techroxx Hub',
    status: 'upcoming',
    summary: 'Weekend sprint focused on query indexing, auth hardening, and CI/CD.',
  },
  {
    id: 'evt-4',
    title: 'Ignite AI 2026 Bootcamp',
    category: 'Bootcamps',
    date: 'JUN 08, 2026',
    venue: 'SDC SNIST × Techroxx',
    status: 'past',
    summary: '500+ student builders shipped capstone AI portfolios and earned IBM & Google Cloud badges.',
  },
  {
    id: 'evt-5',
    title: 'KiCad 4-Layer PCB Workshop',
    category: 'Sprints',
    date: 'SEP 19, 2026',
    venue: 'Hyderabad Hardware Bench',
    status: 'past',
    summary: 'Practical differential pair routing, ground plane stitching, and Gerber export.',
  },
];

const FlipDigit: React.FC<{ value: string; label: string }> = ({ value, label }) => {
  return (
    <div className="flex flex-col items-center">
      <div className="relative flex h-16 w-16 items-center justify-center overflow-hidden rounded-lg border border-rx-ember/40 bg-rx-ink/80 font-mono text-2xl font-semibold text-rx-gold shadow-inner sm:h-20 sm:w-20 sm:text-3xl">
        <AnimatePresence mode="popLayout">
          <motion.span
            key={value}
            initial={{ rotateX: -90, opacity: 0 }}
            animate={{ rotateX: 0, opacity: 1 }}
            exit={{ rotateX: 90, opacity: 0 }}
            transition={{ duration: 0.3 }}
            style={{ transformPerspective: 400 }}
          >
            {value}
          </motion.span>
        </AnimatePresence>
        <div className="pointer-events-none absolute inset-x-0 top-1/2 h-px bg-rx-line" />
      </div>
      <span className="mt-2 font-mono text-[10px] uppercase tracking-[0.2em] text-rx-cream/50">
        {label}
      </span>
    </div>
  );
};

export const Events: React.FC = () => {
  const { showToast } = useToast();
  const [filter, setFilter] = useState<EventCategory>('All');
  const [registerEvent, setRegisterEvent] = useState<EventItem | null>(null);
  const [countdown, setCountdown] = useState({ d: '14', h: '08', m: '42', s: '19' });

  useEffect(() => {
    const target = Date.now() + 14 * 86400000 + 8 * 3600000 + 42 * 60000;
    const id = window.setInterval(() => {
      const diff = Math.max(0, target - Date.now());
      const d = String(Math.floor(diff / 86400000)).padStart(2, '0');
      const h = String(Math.floor((diff % 86400000) / 3600000)).padStart(2, '0');
      const m = String(Math.floor((diff % 3600000) / 60000)).padStart(2, '0');
      const s = String(Math.floor((diff % 60000) / 1000)).padStart(2, '0');
      setCountdown({ d, h, m, s });
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const filtered = EVENTS_LIST.filter((e) => {
    if (filter === 'All') return true;
    if (filter === 'Past') return e.status === 'past';
    return e.category === filter;
  });

  const tabs: EventCategory[] = ['All', 'Hackathons', 'Bootcamps', 'Sprints', 'Past'];

  return (
    <main className="bg-rx-ink text-rx-cream">
      <PageHero
        breadcrumb="EVENTS"
        lines={['Hackathons, sprints', '& cloud bootcamps.']}
        highlightWord="bootcamps."
        subtitle="Build real hardware and AI systems with peers and senior mentors across Hyderabad."
      />

      {/* Signature Motion: Flip-Digit Countdown */}
      <section className="mx-auto max-w-5xl px-6 pt-16 sm:px-10 md:px-14">
        <div className="flex flex-col items-center justify-between gap-6 rounded-2xl border border-rx-line bg-rx-wine-deep/40 p-8 md:flex-row">
          <div>
            <span className="rx-micro-label text-rx-ember">NEXT HACKATHON</span>
            <h2 className="mt-2 font-display text-2xl font-semibold text-rx-cream sm:text-3xl">
              Hyderabad Telemetry Hackathon
            </h2>
            <p className="mt-1 text-sm text-rx-cream/65">
              24 hours · ESP32 + MQTT + Cloud Dashboards
            </p>
          </div>
          <div className="flex items-center gap-3">
            <FlipDigit value={countdown.d} label="Days" />
            <FlipDigit value={countdown.h} label="Hours" />
            <FlipDigit value={countdown.m} label="Min" />
            <FlipDigit value={countdown.s} label="Sec" />
          </div>
        </div>
      </section>

      {/* Filter Tabs + Animated Grid */}
      <section className="mx-auto max-w-7xl px-6 py-16 sm:px-10 md:px-14">
        <div className="flex flex-wrap gap-2">
          {tabs.map((tab) => {
            const active = filter === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`relative rounded-lg px-4 py-2 font-mono text-xs uppercase tracking-[0.16em] transition-colors ${
                  active ? 'text-white' : 'text-rx-cream/60 hover:text-rx-cream'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="events-tab-pill"
                    transition={spring.snap}
                    className="absolute inset-0 rounded-lg bg-rx-wine border border-rx-ember/40"
                  />
                )}
                <span className="relative z-10">{tab}</span>
              </button>
            );
          })}
        </div>

        <motion.div layout className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((evt) => (
              <motion.div
                key={evt.id}
                layout
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={spring.soft}
                className={`group flex flex-col justify-between rounded-xl border border-rx-line bg-rx-steel/20 p-6 transition-all duration-200 hover:border-rx-ember/50 ${
                  evt.status === 'past' ? 'grayscale hover:grayscale-0' : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 rounded-md bg-rx-wine px-2.5 py-1 font-mono text-[11px] text-rx-gold">
                      <Calendar className="h-3 w-3" />
                      {evt.date}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-rx-cream/50">
                      {evt.category}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-xl font-semibold text-rx-cream">
                    {evt.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-rx-cream/70">
                    {evt.summary}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-rx-line pt-4">
                  <span className="inline-flex items-center gap-1.5 text-xs text-rx-cream/55">
                    <MapPin className="h-3.5 w-3.5 text-rx-ember" />
                    {evt.venue}
                  </span>
                  {evt.status === 'upcoming' ? (
                    <button
                      type="button"
                      onClick={() => setRegisterEvent(evt)}
                      className="font-mono text-xs uppercase tracking-[0.15em] text-rx-ember hover:text-rx-gold transition-colors"
                    >
                      Register →
                    </button>
                  ) : (
                    <span className="font-mono text-[11px] text-rx-cream/40">
                      Completed
                    </span>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* Register Modal */}
      <AnimatePresence>
        {registerEvent && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[75] flex items-center justify-center bg-rx-ink/75 p-4 backdrop-blur-sm"
            onClick={() => setRegisterEvent(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              transition={spring.soft}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-2xl border border-rx-line bg-rx-ink p-7 shadow-2xl"
            >
              <div className="flex items-start justify-between">
                <div>
                  <span className="rx-micro-label text-rx-gold">EVENT REGISTRATION</span>
                  <h3 className="mt-1 font-display text-2xl font-semibold text-rx-cream">
                    {registerEvent.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setRegisterEvent(null)}
                  aria-label="Close modal"
                  className="rounded-lg border border-rx-line p-1.5 text-rx-cream/60 hover:text-rx-cream"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setRegisterEvent(null);
                  showToast('Registration received! Details sent to your email.');
                }}
                className="mt-6 space-y-4"
              >
                <input
                  required
                  type="text"
                  placeholder="Full Name"
                  className="w-full rounded-lg border border-rx-line bg-rx-steel/30 px-4 py-3 text-sm text-rx-cream placeholder:text-rx-cream/40 focus:border-rx-ember focus:outline-none"
                />
                <input
                  required
                  type="email"
                  placeholder="Email Address"
                  className="w-full rounded-lg border border-rx-line bg-rx-steel/30 px-4 py-3 text-sm text-rx-cream placeholder:text-rx-cream/40 focus:border-rx-ember focus:outline-none"
                />
                <input
                  type="text"
                  placeholder="College / Organization"
                  className="w-full rounded-lg border border-rx-line bg-rx-steel/30 px-4 py-3 text-sm text-rx-cream placeholder:text-rx-cream/40 focus:border-rx-ember focus:outline-none"
                />
                <MagneticButton type="submit" variant="primary" className="w-full">
                  Confirm Seat
                </MagneticButton>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
};
