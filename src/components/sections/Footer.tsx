import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { NAV_LINKS } from '../Navbar';
import { ease, viewportOnce } from '@/motion/tokens';
import { useReducedMotionSafe } from '@/motion/useReducedMotionSafe';

const WORDMARK = 'TECHROXX'.split('');

export const Footer: React.FC = () => {
  const reduced = useReducedMotionSafe();

  return (
    <footer className="relative overflow-hidden border-t border-rx-line bg-rx-ink text-rx-cream">
      <div className="mx-auto max-w-7xl px-6 pt-16 pb-8 sm:px-10 md:px-14">
        <div className="grid gap-12 md:grid-cols-12">
          {/* Brand */}
          <div className="md:col-span-5">
            <Link to="/" className="inline-flex items-center gap-2.5 text-rx-cream">
              <img src="/techroxx-logo.svg" alt="Techroxx" className="h-7 w-auto" />
              <span className="font-display text-xl font-semibold tracking-tight">
                Techroxx Ecosystem
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-rx-cream/65">
              An R&amp;D lab, consultancy, and engineering talent ecosystem in Hyderabad
              where students, engineers, and companies ship real products together.
            </p>
            <p className="mt-4 font-mono text-xs uppercase tracking-[0.2em] text-rx-gold/80">
              Hyderabad, India
            </p>
          </div>

          {/* Navigation Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
            <div>
              <p className="rx-micro-label mb-4">Ecosystem</p>
              <ul className="space-y-2.5 text-sm">
                {NAV_LINKS.slice(0, 4).map((l) => (
                  <li key={l.to}>
                    <Link
                      to={l.to}
                      className="group relative inline-block text-rx-cream/70 transition-colors hover:text-rx-cream"
                    >
                      <span>{l.label}</span>
                      <span className="absolute bottom-0 left-0 h-[1px] w-full origin-right scale-x-0 bg-rx-ember transition-transform duration-200 group-hover:origin-left group-hover:scale-x-100" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="rx-micro-label mb-4">Community</p>
              <ul className="space-y-2.5 text-sm">
                {NAV_LINKS.slice(4).map((l) => (
                  <li key={l.to}>
                    <Link
                      to={l.to}
                      className="group relative inline-block text-rx-cream/70 transition-colors hover:text-rx-cream"
                    >
                      <span>{l.label}</span>
                      <span className="absolute bottom-0 left-0 h-[1px] w-full origin-right scale-x-0 bg-rx-ember transition-transform duration-200 group-hover:origin-left group-hover:scale-x-100" />
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    to="/contact"
                    className="group relative inline-block text-rx-cream/70 transition-colors hover:text-rx-cream"
                  >
                    <span>Contact</span>
                    <span className="absolute bottom-0 left-0 h-[1px] w-full origin-right scale-x-0 bg-rx-ember transition-transform duration-200 group-hover:origin-left group-hover:scale-x-100" />
                  </Link>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <p className="rx-micro-label mb-4">Connect</p>
              <ul className="space-y-2.5 text-sm text-rx-cream/70">
                <li>
                  <a
                    href="mailto:hello@techroxx.in"
                    className="transition-colors hover:text-rx-ember"
                  >
                    hello@techroxx.in
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-rx-ember"
                  >
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a
                    href="https://github.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-rx-ember"
                  >
                    GitHub
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Large letter-by-letter wordmark */}
        <div className="mt-16 overflow-hidden border-t border-rx-line pt-8">
          <div
            aria-hidden="true"
            className="flex select-none justify-between font-display text-[13vw] font-semibold leading-none tracking-tight text-rx-cream/[0.06]"
          >
            {WORDMARK.map((char, i) => (
              <motion.span
                key={i}
                initial={reduced ? { opacity: 0 } : { y: '100%', opacity: 0 }}
                whileInView={reduced ? { opacity: 1 } : { y: '0%', opacity: 1 }}
                viewport={viewportOnce}
                transition={{
                  duration: reduced ? 0.15 : 0.6,
                  delay: reduced ? 0 : i * 0.04,
                  ease: ease.out,
                }}
              >
                {char}
              </motion.span>
            ))}
          </div>

          <div className="mt-6 flex flex-col items-start justify-between gap-4 border-t border-rx-line/60 pt-6 text-xs text-rx-cream/50 sm:flex-row sm:items-center">
            <p>© 2026 Techroxx Ecosystem. All rights reserved.</p>
            <p className="font-mono uppercase tracking-[0.2em]">
              Built in Hyderabad · R&amp;D &amp; Talent Hub
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
