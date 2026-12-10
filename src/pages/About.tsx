import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PageHero } from '@/motion/PageHero';
import { SplitHeading } from '@/motion/SplitHeading';
import { CountUp } from '@/motion/CountUp';
import { MaskImage } from '@/motion/MaskImage';
import { Reveal } from '@/motion/Reveal';
import { PlateDivider } from '@/motion/PlateDivider';
import { ease, viewportOnce } from '@/motion/tokens';
import { useReducedMotionSafe } from '@/motion/useReducedMotionSafe';

gsap.registerPlugin(ScrollTrigger);

const MILESTONES = [
  {
    year: '2024 · Q1',
    title: 'Techroxx Founded in Hyderabad',
    detail: 'Started as a small R&D consultancy bench bridging embedded hardware prototypes with cloud dashboards.',
  },
  {
    year: '2024 · Q4',
    title: 'Academic Department Tracks Launched',
    detail: 'Introduced industry-aligned CSE, ECE/EEE, and Management modules across partner engineering campuses.',
  },
  {
    year: '2025 · Q3',
    title: 'Hardware & IoT Telemetry Lab',
    detail: 'Expanded our Hyderabad lab with 4-layer KiCad PCB prototyping, ESP32 sensor benches, and intern pods.',
  },
  {
    year: '2026 · Q2',
    title: 'Ignite AI & 500+ Builder Ecosystem',
    detail: 'Co-hosted Ignite AI 2026 with SDC SNIST — 500+ builders shipping Agentic AI, MERN, and IoT systems.',
  },
];

const LEADERSHIP = [
  {
    name: 'Hemanth Goud Burra',
    role: 'CEO & Founder',
    image: '/assets/images/team/hemanth.webp',
    bio: 'Leads ecosystem strategy, corporate R&D partnerships, and Agentic AI architecture at Techroxx.',
  },
  {
    name: 'Srikanth',
    role: 'Chief Operating Officer',
    image: '/assets/images/team/srikanth.webp',
    bio: 'Oversees academic department operations, cohort execution, and industry placement pipelines.',
  },
  {
    name: 'Thirupathi Aashrith',
    role: 'Project Manager',
    image: '/assets/images/team/aashrith.webp',
    bio: 'Drives delivery sprints across client consultancy pods and intern engineering squads.',
  },
  {
    name: 'Prudhvi Sai Padamata',
    role: 'Operations Manager',
    image: '/assets/images/team/prudhvi-sai.webp',
    bio: 'Manages lab infrastructure, partner campus logistics, and hackathon operations.',
  },
];

export const About: React.FC = () => {
  const reduced = useReducedMotionSafe();
  const timelineRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reduced || !timelineRef.current || !lineRef.current) return;
    const isDesktop = window.matchMedia('(min-width: 768px)').matches;
    if (!isDesktop) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: timelineRef.current,
            start: 'top 70%',
            end: 'bottom 70%',
            scrub: true,
          },
        }
      );
    }, timelineRef);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <main className="bg-rx-ink text-rx-cream">
      <PageHero
        breadcrumb="ABOUT"
        lines={['Built in Hyderabad.', 'Engineered for impact.']}
        highlightWord="impact."
        subtitle="Techroxx connects university engineering talent with real R&D benches, corporate consultancy, and production deployments."
      />

      {/* Mission & CountUp Figures */}
      <section className="mx-auto max-w-7xl px-6 py-20 sm:px-10 md:px-14">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SplitHeading
              eyebrow="MISSION & VISION"
              lines={['Closing the gap', 'between syllabus and', 'shipping software.']}
              className="font-display text-3xl font-semibold tracking-tight sm:text-4xl"
            />
            <Reveal delay={0.15}>
              <p className="mt-5 text-base leading-relaxed text-rx-cream/70">
                Traditional classrooms stop at theory. At Techroxx, students join
                active engineering squads building real PCB hardware, telemetry
                cloud pipelines, and enterprise web platforms alongside mentors.
              </p>
            </Reveal>
          </div>

          <div className="grid grid-cols-2 gap-4 lg:col-span-6">
            {[
              { label: 'Builders Trained', to: 500, suffix: '+' },
              { label: 'Projects Shipped', to: 120, suffix: '+' },
              { label: 'Partner Campuses', to: 14, suffix: '' },
              { label: 'Impact Score', to: 94, suffix: '%' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-rx-line bg-rx-wine-deep/30 p-6"
              >
                <div className="text-3xl font-semibold text-rx-gold sm:text-4xl">
                  <CountUp to={stat.to} suffix={stat.suffix} />
                </div>
                <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.2em] text-rx-cream/55">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <PlateDivider />

      {/* Signature Motion: Vertical Scroll-Scrubbed Timeline */}
      <section className="mx-auto max-w-5xl px-6 py-20 sm:px-10 md:px-14">
        <SplitHeading
          eyebrow="ECOSYSTEM TIMELINE"
          lines={['Milestones from lab', 'bench to ecosystem.']}
          className="font-display text-3xl font-semibold tracking-tight sm:text-4xl"
        />

        <div ref={timelineRef} className="relative mt-14">
          {/* Background track */}
          <div
            aria-hidden="true"
            className="absolute left-4 top-0 bottom-0 w-px bg-rx-line md:left-1/2 md:-translate-x-1/2"
          />
          {/* Scrubbed ember line */}
          <div
            ref={lineRef}
            aria-hidden="true"
            style={{ transformOrigin: 'top' }}
            className="absolute left-4 top-0 bottom-0 w-[2px] bg-rx-ember md:left-1/2 md:-translate-x-1/2"
          />

          <div className="space-y-12">
            {MILESTONES.map((m, idx) => {
              const isLeft = idx % 2 === 0;
              return (
                <div
                  key={m.year}
                  className="relative flex items-start md:justify-between"
                >
                  {/* Milestone dot */}
                  <motion.span
                    initial={reduced ? { opacity: 1 } : { scale: 0.5, opacity: 0.3 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={viewportOnce}
                    transition={{ duration: 0.4, ease: ease.out }}
                    className="absolute left-4 top-5 z-10 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-rx-ink bg-rx-ember shadow-[0_0_12px_rgba(255,77,109,0.9)] md:left-1/2"
                  />

                  <motion.div
                    initial={
                      reduced
                        ? { opacity: 0 }
                        : { opacity: 0, x: isLeft ? -28 : 28 }
                    }
                    whileInView={reduced ? { opacity: 1 } : { opacity: 1, x: 0 }}
                    viewport={viewportOnce}
                    transition={{ duration: 0.65, ease: ease.out }}
                    className={`ml-10 w-full rounded-xl border border-rx-line bg-rx-ink/80 p-6 md:ml-0 md:w-[45%] ${
                      isLeft ? 'md:mr-auto' : 'md:ml-auto'
                    }`}
                  >
                    <span className="font-mono text-xs text-rx-gold">
                      {m.year}
                    </span>
                    <h3 className="mt-2 font-display text-xl font-semibold text-rx-cream">
                      {m.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-rx-cream/65">
                      {m.detail}
                    </p>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <PlateDivider />

      {/* Leadership Cards */}
      <section className="mx-auto max-w-7xl px-6 py-20 sm:px-10 md:px-14">
        <SplitHeading
          eyebrow="LEADERSHIP"
          lines={['The team running', 'the ecosystem.']}
          className="font-display text-3xl font-semibold tracking-tight sm:text-4xl"
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {LEADERSHIP.map((person, idx) => (
            <div
              key={person.name}
              className="group relative overflow-hidden rounded-xl border border-rx-line bg-rx-steel/20"
            >
              <MaskImage
                src={person.image}
                alt={person.name}
                className="aspect-[4/5]"
                delay={idx * 0.06}
                hoverZoom
              />
              <div className="p-5">
                <h3 className="font-display text-lg font-semibold text-rx-cream">
                  {person.name}
                </h3>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.18em] text-rx-gold">
                  {person.role}
                </p>
              </div>
              {/* Bio panel sliding up on hover */}
              <div className="absolute inset-x-0 bottom-0 translate-y-full border-t border-rx-ember/40 bg-rx-ink/95 p-5 backdrop-blur-md transition-transform duration-300 ease-out group-hover:translate-y-0">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-rx-ember">
                  {person.role}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-rx-cream/80">
                  {person.bio}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
};
