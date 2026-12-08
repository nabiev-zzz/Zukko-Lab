export type ThemeMode = 'dark' | 'light';

const shared = {
  spacing: {
    0: 0, 1: 4, 2: 8, 3: 12, 4: 16, 5: 20,
    6: 24, 7: 28, 8: 32, 10: 40, 12: 48, 16: 64,
  },
  radius: {
    sm: 9, md: 15, lg: 24, xl: 26, pill: 999,
  },
  typography: {
    display: 32, title: 26, headline: 21, subheadline: 17,
    body: 15, bodySmall: 13, caption: 12, micro: 11,
  },
  fontWeight: {
    regular: '400', medium: '500', semibold: '600',
    bold: '700', extraBold: '800',
  },
  component: {
    buttonHeight: 46,
    inputHeight: 46,
    iconButtonSize: 42,
    tabBarHeight: 68,
    avatarSmall: 36,
    avatarMedium: 48,
    avatarLarge: 88,
    progressHeight: 8,
    modalTopRadius: 28,
    tabBarBottomOffset: 12,
  },
  blur: {
    subtle: 12, medium: 24, strong: 40,
  },
  opacity: {
    disabled: 0.45, muted: 0.65, overlay: 0.55,
    glass: 0.12, pressed: 0.75,
  },
  animation: {
    fast: 150, normal: 250, slow: 350,
  },
  zIndex: {
    base: 0, content: 1, sticky: 10,
    tabBar: 20, backdrop: 90, modal: 100, toast: 200,
  },
} as const;

const darkColors = {
  background: '#0C1016',
  backgroundSecondary: '#141A22',
  surface: '#191F28',
  surfaceElevated: '#222B36',
  surfaceGlass: '#191F28',
  primary: '#82A9C5',
  primarySoft: 'rgba(130, 169, 197, 0.12)',
  primaryLight: '#B4CADB',
  primaryDark: '#527A98',
  secondary: '#AAB4C0',
  text: '#F5F7FA',
  textSecondary: '#B8C0CC',
  textMuted: '#818A98',
  textInverse: '#FFFFFF',
  border: 'rgba(255, 255, 255, 0.075)',
  borderStrong: 'rgba(255, 255, 255, 0.13)',
  glassBorder: 'rgba(255, 255, 255, 0.075)',
  success: '#78D6B0',
  successSurface: 'rgba(101, 201, 154, 0.14)',
  danger: '#FF647C',
  dangerSurface: 'rgba(255, 100, 124, 0.14)',
  warning: '#D4AF37',
  warningSurface: 'rgba(212, 175, 55, 0.15)',
  info: '#B6D4E8',
  infoSurface: 'rgba(182, 212, 232, 0.14)',
  overlay: 'rgba(5, 11, 23, 0.82)',
  inputBackground: '#151C25',
  disabled: '#3B414B',
} as const;

const lightColors = {
  background: '#FFFFFF',
  backgroundSecondary: '#F5F6F8',
  surface: '#FFFFFF',
  surfaceElevated: '#FFFFFF',
  surfaceGlass: 'rgba(255, 255, 255, 0.82)',
  primary: '#247DB8',
  primarySoft: 'rgba(36, 125, 184, 0.12)',
  primaryLight: '#55A8E8',
  primaryDark: '#155B8E',
  secondary: '#718096',
  text: '#151A22',
  textSecondary: '#4C5665',
  textMuted: '#7C8795',
  textInverse: '#FFFFFF',
  border: 'rgba(21, 32, 48, 0.08)',
  borderStrong: 'rgba(21, 32, 48, 0.13)',
  glassBorder: 'rgba(21, 32, 48, 0.10)',
  success: '#258A69',
  successSurface: 'rgba(40, 125, 89, 0.10)',
  danger: '#D9435B',
  dangerSurface: 'rgba(217, 67, 91, 0.10)',
  warning: '#9A741F',
  warningSurface: 'rgba(183, 121, 31, 0.10)',
  info: '#247CC5',
  infoSurface: 'rgba(36, 124, 197, 0.10)',
  overlay: 'rgba(8, 19, 33, 0.44)',
  inputBackground: '#F5F6F8',
  disabled: '#C6CDDA',
} as const;

export const themeTokens = {
  dark: {
    ...shared,
    colors: darkColors,
    gradients: {
      primary: ['#527A98', '#82A9C5'],
      secondary: ['#626D7A', '#AAB4C0'],
      background: ['#0C1016', '#171E28'],
      success: ['#159B70', '#36D6A0'],
      danger: ['#D9435B', '#FF647C'],
    },
    shadows: {
      card: {
        color: '#000000',
        opacity: 0.22,
        radius: 22,
        offset: { width: 0, height: 10 },
        elevation: 5,
      },
      primary: {
        color: '#B6D4E8',
        opacity: 0.28,
        radius: 16,
        offset: { width: 0, height: 6 },
        elevation: 6,
      },
    },
  },
  light: {
    ...shared,
    colors: lightColors,
    gradients: {
      primary: ['#247DB8', '#75C1F6'],
      secondary: ['#258A69', '#B8C7D8'],
      background: ['#FFFFFF', '#FFFFFF'],
      success: ['#159B70', '#36C99A'],
      danger: ['#D9435B', '#FF647C'],
    },
    shadows: {
      card: {
        color: '#34466B',
        opacity: 0.10,
        radius: 18,
        offset: { width: 0, height: 8 },
        elevation: 4,
      },
      primary: {
        color: '#347EA9',
        opacity: 0.20,
        radius: 16,
        offset: { width: 0, height: 6 },
        elevation: 5,
      },
    },
  },
} as const;

export type ThemeTokens = (typeof themeTokens)[ThemeMode];