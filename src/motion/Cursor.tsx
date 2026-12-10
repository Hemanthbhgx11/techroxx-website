import React, { useEffect, useRef, useState } from 'react';
import { useReducedMotionSafe } from './useReducedMotionSafe';

export const Cursor: React.FC = () => {
  const reduced = useReducedMotionSafe();
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string>('');
  const [mode, setMode] = useState<'default' | 'link' | 'view' | 'hidden'>('default');

  useEffect(() => {
    if (reduced) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      }

      const target = e.target as HTMLElement | null;
      if (!target) return;

      if (target.closest('input, textarea, select, [contenteditable="true"]')) {
        setMode('hidden');
        setLabel('');
        return;
      }

      const cursorEl = target.closest('[data-cursor]') as HTMLElement | null;
      if (cursorEl) {
        setMode('view');
        setLabel(cursorEl.getAttribute('data-cursor') || 'VIEW');
        return;
      }

      if (target.closest('a, button, [role="button"]')) {
        setMode('link');
        setLabel('');
        return;
      }

      setMode('default');
      setLabel('');
    };

    const tick = () => {
      ringX += (mouseX - ringX) * 0.15;
      ringY += (mouseY - ringY) * 0.15;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(rafId);
    };
  }, [reduced]);

  if (reduced) return null;

  const ringSize =
    mode === 'view' ? 'h-[72px] w-[72px] bg-rx-ink/80 border-rx-ember/60' :
    mode === 'link' ? 'h-12 w-12 bg-rx-ember/15 border-rx-ember/50' :
    'h-8 w-8 border-rx-cream/40';

  return (
    <div
      aria-hidden="true"
      className={`rx-custom-cursor pointer-events-none fixed inset-0 z-[100] transition-opacity duration-150 ${
        mode === 'hidden' ? 'opacity-0' : 'opacity-100'
      }`}
    >
      <div
        ref={dotRef}
        className="fixed left-0 top-0 h-1.5 w-1.5 rounded-full bg-rx-cream mix-blend-difference"
      />
      <div
        ref={ringRef}
        className={`fixed left-0 top-0 flex items-center justify-center rounded-full border transition-[width,height,background-color,border-color] duration-200 ${ringSize}`}
      >
        {mode === 'view' && label && (
          <span className="font-mono text-[10px] tracking-[0.2em] text-rx-cream">
            {label}
          </span>
        )}
      </div>
    </div>
  );
};
