export const RX_COLORS = {
  bg: '#1A0E14',
  bg2: '#270915',
  surface: '#FFFFFF',
  bgLight: '#FBFBFD',
  primary: '#3B1021',
  primaryHover: '#521830',
  accent: '#C9B6C0',
  accentLight: '#F4EFF2',
  text: '#1A0E14',
  textMuted: '#6B5B53',
  line: 'rgba(201, 182, 192, 0.25)',
} as const;

export const RX_EASINGS = {
  out: [0.16, 1, 0.3, 1] as const,
  inOut: [0.65, 0, 0.35, 1] as const,
  in: [0.7, 0, 0.84, 0] as const,
  gsapOut: 'power3.out',
  gsapInOut: 'power2.inOut',
} as const;
