import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import { dur, spring, distance } from './tokens';
import { useReducedMotionSafe } from './useReducedMotionSafe';

interface MagneticButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'text';
  to?: string;
  href?: string;
  type?: 'button' | 'submit' | 'reset';
  onClick?: (e: React.MouseEvent) => void;
  className?: string;
  showArrow?: boolean;
  loading?: boolean;
  success?: boolean;
  disabled?: boolean;
}

export const MagneticButton: React.FC<MagneticButtonProps> = ({
  children,
  variant = 'primary',
  to,
  href,
  type = 'button',
  onClick,
  className = '',
  showArrow = true,
  loading = false,
  success = false,
  disabled = false,
}) => {
  const reduced = useReducedMotionSafe();
  const ref = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (reduced || !ref.current || disabled) return;
    const rect = ref.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = ((e.clientX - cx) / (rect.width / 2)) * distance.magneticMax;
    const dy = ((e.clientY - cy) / (rect.height / 2)) * distance.magneticMax;
    setOffset({
      x: Math.max(-distance.magneticMax, Math.min(distance.magneticMax, dx)),
      y: Math.max(-distance.magneticMax, Math.min(distance.magneticMax, dy)),
    });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
    setHovered(false);
  };

  const baseClasses =
    variant === 'primary'
      ? `relative overflow-hidden inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-lg text-sm font-medium text-white shadow-[0_0_32px_-8px_rgba(255,77,109,0.55)] transition-colors duration-200 ${
          success ? 'bg-[#2E7D5B]' : 'bg-rx-ember'
        }`
      : variant === 'secondary'
      ? 'relative inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-lg border border-rx-line text-rx-cream text-sm font-medium hover:bg-white/5 transition-colors duration-200'
      : 'relative inline-flex items-center gap-1.5 text-sm font-medium text-rx-cream hover:text-rx-ember transition-colors duration-200';

  const innerContent = (
    <>
      {variant === 'primary' && !success && !loading && (
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 origin-left bg-[#ff6682] transition-transform duration-200 ease-out ${
            hovered ? 'scale-x-100' : 'scale-x-0'
          }`}
        />
      )}

      {variant === 'secondary' && (
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full rounded-lg"
          preserveAspectRatio="none"
        >
          <rect
            x="0.5"
            y="0.5"
            width="99%"
            height="98%"
            rx="8"
            fill="none"
            stroke="#FF4D6D"
            strokeWidth="1.2"
            pathLength={100}
            strokeDasharray="100"
            strokeDashoffset={hovered ? 0 : 100}
            style={{ transition: 'stroke-dashoffset 300ms cubic-bezier(0.16, 1, 0.3, 1)' }}
          />
        </svg>
      )}

      <span className="relative z-10 flex items-center gap-2">
        {loading ? (
          <span className="flex items-center gap-1.5 py-0.5" aria-label="Loading">
            {[0, 1, 2].map((i) => (
              <motion.span
                key={i}
                animate={{ opacity: [0.3, 1, 0.3], scale: [0.85, 1.1, 0.85] }}
                transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.15 }}
                className="h-1.5 w-1.5 bg-current"
              />
            ))}
          </span>
        ) : success ? (
          <motion.span
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={spring.snap}
            className="flex items-center gap-1.5"
          >
            <Check className="h-4 w-4" />
            <span>Sent</span>
          </motion.span>
        ) : (
          <>
            <span>{children}</span>
            {showArrow && variant !== 'text' && (
              <span className="relative inline-flex h-4 w-4 overflow-hidden">
                <ArrowRight
                  className={`h-4 w-4 transition-transform duration-200 ${
                    hovered ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
                <ArrowRight
                  className={`absolute inset-0 h-4 w-4 transition-transform duration-200 ${
                    hovered ? 'translate-x-0' : '-translate-x-5'
                  }`}
                />
              </span>
            )}
          </>
        )}
      </span>

      {variant === 'text' && (
        <span
          aria-hidden="true"
          className={`absolute bottom-0 left-0 h-[1px] w-full bg-rx-ember transition-transform duration-200 ${
            hovered ? 'origin-left scale-x-100' : 'origin-right scale-x-0'
          }`}
        />
      )}
    </>
  );

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleMouseLeave}
      animate={reduced ? undefined : { x: offset.x, y: offset.y }}
      whileTap={reduced || disabled ? undefined : { scale: 0.97 }}
      transition={spring.soft}
      className="inline-block"
    >
      {to ? (
        <Link
          to={to}
          onClick={onClick}
          className={`${baseClasses} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rx-ember focus-visible:ring-offset-2 focus-visible:ring-offset-rx-ink ${className}`}
        >
          {innerContent}
        </Link>
      ) : href ? (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          onClick={onClick}
          className={`${baseClasses} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rx-ember focus-visible:ring-offset-2 focus-visible:ring-offset-rx-ink ${className}`}
        >
          {innerContent}
        </a>
      ) : (
        <button
          type={type}
          disabled={disabled || loading}
          onClick={onClick}
          className={`${baseClasses} cursor-pointer disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rx-ember focus-visible:ring-offset-2 focus-visible:ring-offset-rx-ink ${className}`}
        >
          {innerContent}
        </button>
      )}
    </motion.div>
  );
};
