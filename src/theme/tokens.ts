/**
 * Design tokens: every colour, spacing step, radius and font size used in the
 * app lives here so screens never hard-code visual values.
 */
export const palette = {
  tomato: '#E4572E',
  tomatoDark: '#B8401F',
  saffron: '#F3A712',
  basil: '#2E7D4F',
  ink: '#1B1B1F',
  slate: '#5B5F6B',
  mist: '#E7E5E0',
  cream: '#FBF8F3',
  white: '#FFFFFF',
  night: '#121214',
  charcoal: '#1E1E22',
  graphite: '#2C2C32',
  ash: '#A3A6B0',
  danger: '#C62828',
  dangerSoft: '#FDECEA',
  dangerSoftDark: '#3A1F1F',
} as const;

export type ColorTokens = {
  background: string;
  surface: string;
  surfaceMuted: string;
  border: string;
  text: string;
  textMuted: string;
  primary: string;
  primaryPressed: string;
  primaryTint: string;
  onPrimary: string;
  accent: string;
  success: string;
  danger: string;
  dangerSurface: string;
};

export const lightColors: ColorTokens = {
  background: palette.cream,
  surface: palette.white,
  surfaceMuted: palette.mist,
  border: palette.mist,
  text: palette.ink,
  textMuted: palette.slate,
  primary: palette.tomato,
  primaryPressed: palette.tomatoDark,
  primaryTint: '#FCE3DC',
  onPrimary: palette.white,
  accent: palette.saffron,
  success: palette.basil,
  danger: palette.danger,
  dangerSurface: palette.dangerSoft,
};

export const darkColors: ColorTokens = {
  background: palette.night,
  surface: palette.charcoal,
  surfaceMuted: palette.graphite,
  border: palette.graphite,
  text: palette.cream,
  textMuted: palette.ash,
  primary: palette.tomato,
  primaryPressed: palette.tomatoDark,
  primaryTint: '#3B2420',
  onPrimary: palette.white,
  accent: palette.saffron,
  success: '#4CAF7A',
  danger: '#EF6B6B',
  dangerSurface: palette.dangerSoftDark,
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
} as const;

export const radius = {
  sm: 8,
  md: 12,
  lg: 16,
  pill: 999,
} as const;

export const typography = {
  caption: { fontSize: 12, lineHeight: 16 },
  body: { fontSize: 15, lineHeight: 22 },
  bodyStrong: { fontSize: 15, lineHeight: 22, fontWeight: '600' },
  subtitle: { fontSize: 17, lineHeight: 24, fontWeight: '600' },
  title: { fontSize: 22, lineHeight: 28, fontWeight: '700' },
  display: { fontSize: 30, lineHeight: 36, fontWeight: '800' },
} as const;

/** Minimum touch target (44 pt iOS / 48 dp Android). */
export const touchTarget = 48;

/** Width above which list screens switch to two columns. */
export const wideBreakpoint = 700;

export type Theme = {
  dark: boolean;
  colors: ColorTokens;
  spacing: typeof spacing;
  radius: typeof radius;
  typography: typeof typography;
};

export const lightTheme: Theme = { dark: false, colors: lightColors, spacing, radius, typography };
export const darkTheme: Theme = { dark: true, colors: darkColors, spacing, radius, typography };
