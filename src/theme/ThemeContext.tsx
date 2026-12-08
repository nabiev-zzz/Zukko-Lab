import React, {
  createContext,
  useContext,
  useMemo,
} from 'react';

import { useAppSettings } from '../context/AppSettingsContext';
import {
  themeTokens,
  type ThemeMode,
  type ThemeTokens,
} from './tokens';

interface ThemeContextValue {
  mode: ThemeMode;
  visualStyle: 'classic' | 'liquid-glass';
  isLiquidGlass: boolean;
  isDark: boolean;
  tokens: ThemeTokens;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(
  undefined,
);

export function ThemeProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const { theme, visualStyle } = useAppSettings();

  const value = useMemo<ThemeContextValue>(() => {
    const isLiquidGlass = visualStyle === 'liquid-glass';
    const base = themeTokens[theme];
    const glassColors = isLiquidGlass ? (theme === 'dark' ? {
      ...base.colors,
      background: '#071426',
      backgroundSecondary: '#142A49',
      surface: 'rgba(18,34,58,0.58)',
      surfaceElevated: 'rgba(31,54,84,0.72)',
      surfaceGlass: 'rgba(19,39,67,0.52)',
      primary: '#A9D9FF',
      primarySoft: 'rgba(169,217,255,0.16)',
      primaryLight: '#D7EEFF',
      primaryDark: '#639BCB',
      text: '#F5FAFF',
      textSecondary: '#C1D3E6',
      textMuted: '#8FA8C2',
      textInverse: '#102033',
      border: 'rgba(191,220,255,0.16)',
      borderStrong: 'rgba(191,220,255,0.26)',
      glassBorder: 'rgba(214,235,255,0.24)',
      inputBackground: 'rgba(10,25,45,0.46)',
    } : {
      ...base.colors,
      background: '#DCEEFF',
      backgroundSecondary: '#EAE4FF',
      surface: 'rgba(255,255,255,0.48)',
      surfaceElevated: 'rgba(255,255,255,0.68)',
      surfaceGlass: 'rgba(255,255,255,0.38)',
      primary: '#397DB8',
      primarySoft: 'rgba(57,125,184,0.13)',
      primaryLight: '#75B8EC',
      primaryDark: '#285F91',
      text: '#17263A',
      textSecondary: '#465D78',
      textMuted: '#71859C',
      border: 'rgba(255,255,255,0.46)',
      borderStrong: 'rgba(255,255,255,0.68)',
      glassBorder: 'rgba(255,255,255,0.78)',
      inputBackground: 'rgba(255,255,255,0.38)',
    }) : {
      ...base.colors,
      // Classic mode uses fully opaque surfaces and ordinary borders everywhere.
      surfaceGlass: base.colors.surface,
      glassBorder: base.colors.border,
    };
    return {
      mode: theme, visualStyle, isLiquidGlass,
      isDark: theme === 'dark',
      tokens: { ...base, colors: glassColors } as ThemeTokens,
    };
  }, [theme, visualStyle]);

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error(
      'useTheme ThemeProvider ichida ishlatilishi kerak.',
    );
  }

  return context;
}