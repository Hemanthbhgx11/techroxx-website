import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { ease, spring } from '@/motion/tokens';
import { useReducedMotionSafe } from '@/motion/useReducedMotionSafe';

export const NAV_LINKS = [
  { label: 'About', to: '/about' },
  { label: 'Departments', to: '/departments' },
  { label: 'Services', to: '/services' },
  { label: 'Events', to: '/events' },
  { label: 'Learn', to: '/learn' },
  { label: 'Careers', to: '/careers' },
  { label: 'Gallery', to: '/gallery' },
] as const;

interface NavbarProps {
  visible?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({ visible = true }) => {
  const { pathname } = useLocation();
  const reduced = useReducedMotionSafe();
  const [scrolled, setScrolled] = useState(false);
  const [hiddenOnScroll, setHiddenOnScroll] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      if (y > 120 && y > lastY.current + 6) {
        setHiddenOnScroll(true);
      } else if (y < lastY.current - 6 || y <= 80) {
        setHiddenOnScroll(false);
      }
      lastY.current = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  const isActive = (to: string) =>
    pathname === to || (to !== '/' && pathname.startsWith(`${to}/`));

  return (
    <>
      <motion.header
        initial={reduced ? { opacity: 1 } : { opacity: visible ? 1 : 0 }}
        animate={{
          opacity: visible ? 1 : 0,
          y: hiddenOnScroll && !mobileOpen ? '-100%' : '0%',
        }}
        transition={{
          opacity: { duration: reduced ? 0.15 : 0.6, ease: ease.out },
          y: { duration: 0.3, ease: ease.out },
        }}
        style={{ pointerEvents: visible ? 'auto' : 'none' }}
        className={`fixed inset-x-0 top-0 z-50 px-6 py-4 transition-colors duration-300 sm:px-10 sm:py-5 md:px-14 ${
          scrolled
            ? 'border-b border-rx-line bg-rx-ink/70 backdrop-blur-md'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <nav
          aria-label="Primary navigation"
          className="mx-auto flex max-w-7xl items-center justify-between"
        >
          {/* Left: Logo + Wordmark */}
          <Link
            to="/"
            className="flex items-center gap-2.5 text-rx-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rx-ember focus-visible:ring-offset-2 focus-visible:ring-offset-rx-ink rounded-md"
          >
            <img
              src="/logo_techroxx.webp"
              alt="Techroxx logo"
              className="h-8 w-8 rounded-full object-contain"
            />
            <span className="font-display text-lg font-semibold tracking-tight">
              Techroxx
            </span>
          </Link>

          {/* Centre: Links (hidden below lg) */}
          <ul className="hidden items-center gap-7 lg:flex">
            {NAV_LINKS.map((link) => {
              const active = isActive(link.to);
              return (
                <li key={link.to} className="relative">
                  <Link
                    to={link.to}
                    className={`relative py-1 text-sm transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rx-ember rounded-sm ${
                      active
                        ? 'text-rx-cream font-medium'
                        : 'text-rx-cream/70 hover:text-rx-cream'
                    }`}
                  >
                    {link.label}
                    {active && (
                      <motion.span
                        layoutId="nav-active-dot"
                        transition={spring.snap}
                        className="absolute -bottom-1.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-rx-ember"
                      />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Right: CTA + Mobile menu button */}
          <div className="flex items-center gap-3">
            <Link
              to="/contact"
              className="hidden sm:inline-flex items-center justify-center rounded-lg bg-rx-cream px-5 py-2.5 text-sm font-medium text-rx-ink transition-colors duration-200 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rx-ember focus-visible:ring-offset-2 focus-visible:ring-offset-rx-ink"
            >
              Join the Ecosystem
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              aria-expanded={mobileOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-rx-line text-rx-cream transition-colors hover:border-rx-ember/50 lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile full-screen sheet */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: ease.out }}
            className="fixed inset-0 z-[65] flex flex-col bg-rx-ink px-6 py-6 sm:px-10"
          >
            <div className="flex items-center justify-between">
              <Link
                to="/"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2.5 text-rx-cream"
              >
                <img
                  src="/techroxx-logo.svg"
                  alt="Techroxx logo"
                  className="h-7 w-auto"
                />
                <span className="font-display text-lg font-semibold tracking-tight">
                  Techroxx
                </span>
              </Link>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-rx-line text-rx-cream"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="mt-12 flex flex-1 flex-col justify-between pb-8">
              <ul className="flex flex-col gap-4">
                {NAV_LINKS.map((link, idx) => (
                  <motion.li
                    key={link.to}
                    initial={reduced ? { opacity: 0 } : { opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{
                      duration: reduced ? 0.15 : 0.35,
                      delay: reduced ? 0 : idx * 0.04,
                      ease: ease.out,
                    }}
                  >
                    <Link
                      to={link.to}
                      onClick={() => setMobileOpen(false)}
                      className={`flex items-center justify-between border-b border-rx-line py-3 font-display text-2xl font-medium ${
                        isActive(link.to) ? 'text-rx-ember' : 'text-rx-cream'
                      }`}
                    >
                      <span>{link.label}</span>
                      <span className="font-mono text-xs text-rx-cream/40">
                        0{idx + 1}
                      </span>
                    </Link>
                  </motion.li>
                ))}
              </ul>

              <Link
                to="/contact"
                onClick={() => setMobileOpen(false)}
                className="mt-8 inline-flex w-full items-center justify-center rounded-lg bg-rx-ember px-6 py-3.5 text-sm font-medium text-white"
              >
                Join the Ecosystem
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
