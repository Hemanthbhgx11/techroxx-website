import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { dur, ease, viewportOnce } from './tokens';
import { useReducedMotionSafe } from './useReducedMotionSafe';

gsap.registerPlugin(ScrollTrigger);

interface MaskImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  direction?: 'up' | 'left';
  parallax?: boolean;
  hoverZoom?: boolean;
  delay?: number;
}

export const MaskImage: React.FC<MaskImageProps> = ({
  src,
  alt,
  className = '',
  imgClassName = '',
  direction = 'up',
  parallax = false,
  hoverZoom = false,
  delay = 0,
}) => {
  const reduced = useReducedMotionSafe();
  const [loaded, setLoaded] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (!parallax || reduced || !containerRef.current || !imgRef.current) return;
    const isDesktop = window.matchMedia('(min-width: 768px)').matches;
    if (!isDesktop) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        imgRef.current,
        { y: -40 },
        {
          y: 40,
          ease: 'none',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [parallax, reduced]);

  const initialClip =
    direction === 'left' ? 'inset(0 100% 0 0)' : 'inset(100% 0 0 0)';

  return (
    <motion.div
      ref={containerRef}
      initial={reduced ? { opacity: 0 } : { clipPath: initialClip, opacity: 0.4 }}
      whileInView={reduced ? { opacity: 1 } : { clipPath: 'inset(0 0% 0 0)', opacity: 1 }}
      viewport={viewportOnce}
      transition={{
        duration: reduced ? 0.15 : dur.slow,
        delay: reduced ? 0 : delay,
        ease: ease.out,
      }}
      className={`relative overflow-hidden bg-rx-steel/40 ${className}`}
    >
      {!loaded && (
        <div
          className="absolute inset-0 rx-skeleton blur-md transition-opacity duration-300"
          aria-hidden="true"
        />
      )}
      <motion.img
        ref={imgRef}
        src={src}
        alt={alt}
        loading="lazy"
        onLoad={() => setLoaded(true)}
        initial={reduced ? undefined : { scale: 1.15 }}
        whileInView={reduced ? undefined : { scale: parallax ? 1.12 : 1 }}
        viewport={viewportOnce}
        transition={{
          duration: reduced ? 0.15 : dur.slow,
          delay: reduced ? 0 : delay,
          ease: ease.out,
        }}
        className={`h-full w-full object-cover transition-transform duration-600 ease-out ${
          hoverZoom ? 'group-hover:scale-[1.04]' : ''
        } ${loaded ? 'opacity-100' : 'opacity-0'} ${imgClassName}`}
      />
    </motion.div>
  );
};
