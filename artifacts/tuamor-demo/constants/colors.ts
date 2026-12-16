export const TUAMOR_LETTERS = ['T', 'U', 'A', 'M', 'O', 'R'] as const;
export type TuAmorLetter = (typeof TUAMOR_LETTERS)[number];

export const LETTER_COLORS: Record<TuAmorLetter, string> = {
  T: '#F3C969',
  U: '#E99E52',
  A: '#DC7844',
  M: '#D45534',
  O: '#D62E2B',
  R: '#D81E28',
};

export const PHASE_COLORS = {
  faisca: '#F4C9BE',
  chama: '#E8836B',
  fogueira: '#DC7844',
  lareira: '#C1472F',
  lar: '#B5332B',
} as const;

export const FONTS = {
  serif: 'InstrumentSerif_400Regular',
  serifItalic: 'InstrumentSerif_400Regular_Italic',
  sans: 'BricolageGrotesque_400Regular',
  sansMedium: 'BricolageGrotesque_500Medium',
  sansSemiBold: 'BricolageGrotesque_600SemiBold',
  sansBold: 'BricolageGrotesque_700Bold',
  letter: 'Nunito_900Black',
} as const;

const palette = {
  // Legacy aliases
  text: '#382319',
  tint: '#D45534',

  // Core cream & brown surfaces
  background: '#F7F0E5',
  foreground: '#382319',

  // Cards / elevated surfaces on light
  card: '#FDF9F3',
  cardWarm: '#EFE5D6',
  cardForeground: '#382319',

  // Dark cards & dark screen backgrounds
  darkBg: '#2B1A12',
  darkCard: '#382319',
  darkCardElevated: '#432B1F',
  darkText: '#F7F0E5',
  darkMuted: '#C7B4A6',
  darkBorder: 'rgba(247, 240, 229, 0.14)',

  // Primary & secondary brand actions
  primary: '#D45534',
  primaryForeground: '#FDF9F3',
  brick: '#A63F2B',
  brickForeground: '#FDF9F3',

  // Soft pills & badges
  pillWarm: '#F4E4D8',
  pillLight: '#FDF9F3',
  secondary: '#EFE5D6',
  secondaryForeground: '#382319',

  // Muted / borders
  muted: '#EAE0D2',
  mutedForeground: '#7A6356',
  accent: '#F4E4D8',
  accentForeground: '#A63F2B',
  destructive: '#D62E2B',
  destructiveForeground: '#FDF9F3',
  border: '#E4D7C5',
  input: '#E4D7C5',
  glowWarm: 'rgba(233, 158, 82, 0.28)',
  glowFlame: 'rgba(212, 85, 52, 0.34)',
};

const colors = {
  light: palette,
  radius: 22,
};

export default colors;
