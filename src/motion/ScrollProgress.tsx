import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

export const ScrollProgress: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 300,
    damping: 35,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{
        scaleX,
        originX: 0,
        background: 'linear-gradient(90deg, #3B1021, #C9B6C0)',
      }}
      className="fixed left-0 right-0 top-0 z-[9999] h-[2px] pointer-events-none"
    />
  );
};
