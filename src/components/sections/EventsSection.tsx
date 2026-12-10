import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { SplitHeading } from '@/motion/SplitHeading';
import { PlateDivider } from '@/motion/PlateDivider';

const HOME_EVENTS = [
  {
    slug: 'ignite-ai-2026',
    title: 'Ignite AI 2026 Bootcamp',
    category: 'Bootcamp',
    date: 'JUN 2026',
    venue: 'SNIST × Techroxx',
    summary: '7-day intensive Agentic AI, LangGraph, and cloud deployment cohort for 500+ builders.',
  },
  {
    slug: 'hyderabad-telemetry-sprint',
    title: 'ESP32 Telemetry Hackathon',
    category: 'Hackathon',
    date: 'AUG 2026',
    venue: 'Hyderabad R&D Lab',
    summary: '24-hour hardware-to-cloud sprint building live sensor nodes and MQTT dashboards.',
  },
  {
    slug: 'mern-production-sprint',
    title: 'MERN Production Code Sprint',
    category: 'Code Sprint',
    date: 'OCT 2026',
    venue: 'Techroxx Hub',
    summary: 'Ship a tested, CI/CD-backed full-stack platform with mentor code reviews in 48 hours.',
  },
  {
    slug: 'pcb-signal-integrity-lab',
    title: 'KiCad 4-Layer PCB Workshop',
    category: 'Workshop',
    date: 'NOV 2026',
    venue: 'ECE Lab Bench',
    summary: 'Hands-on schematic capture, differential routing, and pre-fab Gerber verification.',
  },
];

export const EventsSection: React.FC = () => {
  const stripRef = useRef<HTMLDivElement>(null);

  return (
    <section className="bg-rx-cream py-20 text-rx-ink sm:py-28">
      <div className="mx-auto max-w-7xl px-6 sm:px-10 md:px-14">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SplitHeading
            eyebrow="04 — EVENTS & SPRINTS"
            lines={['Build under pressure.', 'Ship with mentors.']}
            className="font-display text-3xl font-semibold tracking-tight text-rx-ink sm:text-4xl md:text-5xl"
          />
          <Link
            to="/events"
            className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.2em] text-rx-wine hover:text-rx-ember transition-colors"
          >
            <span>All hackathons &amp; bootcamps</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div
          ref={stripRef}
          className="mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 cursor-grab active:cursor-grabbing"
        >
          {HOME_EVENTS.map((evt) => (
            <Link
              key={evt.slug}
              to="/events"
              className="group min-w-[290px] max-w-[320px] shrink-0 snap-start rounded-xl border border-rx-ink/15 bg-white p-6 transition-all duration-200 hover:-translate-y-1 hover:border-rx-ember/60"
            >
              <div className="flex items-center justify-between">
                <span className="rounded-md bg-rx-wine px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-rx-gold">
                  {evt.date}
                </span>
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-rx-ink/50">
                  {evt.category}
                </span>
              </div>
              <h3 className="mt-5 font-display text-xl font-semibold text-rx-ink">
                {evt.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-rx-ink/70">
                {evt.summary}
              </p>
              <div className="mt-5 flex items-center justify-between border-t border-rx-ink/10 pt-3 text-xs text-rx-ink/60">
                <span>{evt.venue}</span>
                <ArrowUpRight className="h-4 w-4 text-rx-wine/50 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-rx-ember" />
              </div>
            </Link>
          ))}
        </div>
      </div>

      <PlateDivider className="mt-8" />
    </section>
  );
};
