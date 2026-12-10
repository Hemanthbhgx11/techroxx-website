import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { spring, viewportOnce } from './tokens';
import { useReducedMotionSafe } from './useReducedMotionSafe';

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  clickable?: boolean;
  onClick?: () => void;
  tilt?: boolean;
  cursorText?: string;
}

export const SpotlightCard: React.FC<SpotlightCardProps> = ({
  children,
  className = '',
  delay = 0,
  clickable = false,
  onClick,
  tilt = true,
  cursorText,
}) => {
  const reduced = useReducedMotionSafe();
  const cardRef = useRef<HTMLDivElement>(null);
  const [rot, setRot] = useState({ rx: 0, ry: 0 });
  const [spot, setSpot] = useState({ x: -999, y: -999, opacity: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduced || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setSpot({ x, y, opacity: 1 });

    if (tilt && window.matchMedia('(pointer: fine)').matches) {
      const px = (x / rect.width - 0.5) * 2;
      const py = (y / rect.height - 0.5) * 2;
      setRot({ rx: -py * 4, ry: px * 4 });
    }
  };

  const handleMouseLeave = () => {
    setSpot((s) => ({ ...s, opacity: 0 }));
    setRot({ rx: 0, ry: 0 });
  };

  return (
    <motion.div
      ref={cardRef}
      data-cursor={cursorText}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={reduced ? { opacity: 0 } : { opacity: 0, y: 32, scale: 0.98 }}
      whileInView={reduced ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
      viewport={viewportOnce}
      animate={
        reduced
          ? undefined
          : {
              rotateX: rot.rx,
              rotateY: rot.ry,
            }
      }
      whileHover={reduced ? undefined : { y: -4 }}
      whileTap={reduced || !clickable ? undefined : { scale: 0.985 }}
      transition={{
        ...spring.soft,
        delay: reduced ? 0 : delay,
      }}
      style={{ transformPerspective: 900 }}
      className={`group relative overflow-hidden rounded-xl border border-rx-line bg-rx-ink/60 transition-colors duration-200 hover:border-rx-ember/50 ${
        clickable ? 'cursor-pointer' : ''
      } ${className}`}
    >
      {/* Radial spotlight following cursor */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px transition-opacity duration-200"
        style={{
          opacity: spot.opacity,
          background: `radial-gradient(240px circle at ${spot.x}px ${spot.y}px, rgba(255, 77, 109, 0.12), transparent 70%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
};
