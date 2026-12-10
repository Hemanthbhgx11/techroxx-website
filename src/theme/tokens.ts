export const RX_COLORS = {
  wine: '#3B1021',
  wineDeep: '#1E0710',
  ink: '#0E0A0C',
  ember: '#FF4D6D',
  gold: '#F5B971',
  cream: '#F6EFEA',
  steel: '#2B2B31',
  line: 'rgba(246, 239, 234, 0.10)',
} as const;

export const RX_EASINGS = {
  out: [0.16, 1, 0.3, 1] as const,
  inOut: [0.65, 0, 0.35, 1] as const,
  in: [0.7, 0, 0.84, 0] as const,
  gsapOut: 'power3.out',
  gsapInOut: 'power2.inOut',
} as const;
