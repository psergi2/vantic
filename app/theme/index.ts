export const colors = {
  // Base
  background: '#0A0A0F',
  surface: '#13131A',
  surfaceElevated: '#1C1C28',
  border: '#2A2A3A',

  // Brand
  primary: '#6C63FF',      // Electric violet
  primaryLight: '#8B83FF',
  primaryDark: '#4E47CC',
  accent: '#FF6B6B',       // Coral for hearts / mistakes
  accentGold: '#FFD166',   // Gold for streaks / achievements

  // Semantic
  success: '#2DD4BF',      // Teal-green
  successBg: '#0D3330',
  error: '#FF6B6B',
  errorBg: '#3D1515',
  warning: '#FFD166',
  warningBg: '#3D2E00',

  // Text
  textPrimary: '#F0F0FF',
  textSecondary: '#9090B0',
  textMuted: '#5A5A7A',
  textInverse: '#0A0A0F',

  // States
  locked: '#2A2A3A',
  lockedText: '#4A4A6A',
  completed: '#2DD4BF',
  completedBg: '#0D3330',

  // Tab bar
  tabActive: '#6C63FF',
  tabInactive: '#5A5A7A',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const radius = {
  sm: 8,
  md: 12,
  lg: 20,
  xl: 28,
  full: 999,
};

export const typography = {
  // Font families — using system fonts until custom fonts load
  fontFamily: {
    regular: 'System',
    medium: 'System',
    bold: 'System',
  },
  sizes: {
    xs: 11,
    sm: 13,
    md: 15,
    lg: 17,
    xl: 22,
    xxl: 28,
    xxxl: 36,
  },
  lineHeights: {
    tight: 1.2,
    normal: 1.5,
    relaxed: 1.7,
  },
  weights: {
    regular: '400' as const,
    medium: '500' as const,
    semibold: '600' as const,
    bold: '700' as const,
    extrabold: '800' as const,
  },
};

export const shadows = {
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
    elevation: 2,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 5,
  },
  primary: {
    shadowColor: '#6C63FF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 8,
  },
};
