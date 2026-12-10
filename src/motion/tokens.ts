export const dur = {
  instant: 0.12,
  fast: 0.2,
  base: 0.32,
  slow: 0.6,
  reveal: 0.8,
} as const;

export const ease = {
  out: [0.16, 1, 0.3, 1] as const,
  inOut: [0.65, 0, 0.35, 1] as const,
  in: [0.7, 0, 0.84, 0] as const,
} as const;

export const spring = {
  snap: { type: 'spring' as const, stiffness: 420, damping: 32 },
  soft: { type: 'spring' as const, stiffness: 220, damping: 26 },
} as const;

export const stagger = {
  list: 0.06,
  cards: 0.09,
  plates: 0.02,
} as const;

export const distance = {
  revealY: 24,
  hoverLift: 4,
  magneticMax: 6,
} as const;

export const viewportOnce = {
  once: true,
  amount: 0.2,
} as const;
