export const dur = {
  fast: 0.18,
  base: 0.3,
  reveal: 0.65,
} as const;

export const ease = {
  out: [0.16, 1, 0.3, 1] as const,
  in: [0.7, 0, 0.84, 0] as const,
} as const;

export const spring = {
  snap: { type: 'spring' as const, stiffness: 400, damping: 34 },
} as const;

export const stagger = {
  list: 0.06,
  cards: 0.08,
  plates: 0.025,
} as const;

export const rise = 20;

export const viewportOnce = {
  once: true,
  amount: 0.2,
} as const;
