import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { getLenis } from './useLenis';
import { useReducedMotionSafe } from './useReducedMotionSafe';
import { ease } from './tokens';

export const ScrollProgress: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 300, damping: 35, restDelta: 0.001 });

  return (
    <motion.div
      aria-hidden="true"
      style={{
        scaleX,
        originX: 0,
        background: 'linear-gradient(90deg, #FF4D6D, #F5B971)',
      }}
      className="fixed left-0 right-0 top-0 z-[60] h-[2px]"
    />
  );
};

export const BackToTop: React.FC = () => {
  const [visible, setVisible] = useState(false);
  const reduced = useReducedMotionSafe();

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 600);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleClick = () => {
    const lenis = getLenis();
    if (lenis) {
      lenis.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
    }
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={handleClick}
          aria-label="Back to top"
          initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.8 }}
          animate={reduced ? { opacity: 1 } : { opacity: 1, scale: 1 }}
          exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.8 }}
          transition={{ duration: 0.2, ease: ease.out }}
          className="fixed bottom-6 right-6 z-40 flex h-11 w-11 items-center justify-center rounded-lg border border-rx-line bg-rx-ink/85 text-rx-cream backdrop-blur-md transition-colors duration-200 hover:border-rx-ember/50 hover:text-rx-ember focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rx-ember"
        >
          <ArrowUp className="h-4 w-4" />
        </motion.button>
      )}
    </AnimatePresence>
  );
};
