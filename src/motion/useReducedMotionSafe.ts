import { useReducedMotion } from 'framer-motion';

/**
 * Safe wrapper around framer-motion's useReducedMotion.
 * Always returns a boolean (defaults to false during SSR/initial hydration).
 */
export function useReducedMotionSafe(): boolean {
  const prefersReduced = useReducedMotion();
  return Boolean(prefersReduced);
}
