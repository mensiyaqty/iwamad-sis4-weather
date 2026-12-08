import { Platform, useColorScheme } from 'react-native';

export interface AppTheme {
  isDark: boolean;
  colors: {
    background: string;
    surface: string;
    surfaceAlt: string;
    text: string;
    textSecondary: string;
    primary: string;
    primaryText: string;
    border: string;
    error: string;
  };
  fontSizes: {
    xs: number;
    sm: number;
    md: number;
    lg: number;
    xl: number;
    hero: number;
  };
  fontFamily: string;
}

const baseFont = Platform.select({
  ios: 'Avenir Next',
  android: 'sans-serif-medium',
  default: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
}) as string;

export const lightTheme: AppTheme = {
  isDark: false,
  colors: {
    background: '#F4F7FB',
    surface: '#FFFFFF',
    surfaceAlt: '#E6EEF8',
    text: '#10213A',
    textSecondary: '#4E617D',
    primary: '#1E6FD9',
    primaryText: '#FFFFFF',
    border: '#CBD8EA',
    error: '#C92A2A',
  },
  fontSizes: {
    xs: 12,
    sm: 14,
    md: 16,
    lg: 20,
    xl: 26,
    hero: 56,
  },
  fontFamily: baseFont,
};

export const darkTheme: AppTheme = {
  isDark: true,
  colors: {
    background: '#0B1320',
    surface: '#142033',
    surfaceAlt: '#1D2D47',
    text: '#F0F5FC',
    textSecondary: '#9FB1CC',
    primary: '#4DA3FF',
    primaryText: '#071426',
    border: '#273A59',
    error: '#FF6B6B',
  },
  fontSizes: {
    xs: 12,
    sm: 14,
    md: 16,
    lg: 20,
    xl: 26,
    hero: 56,
  },
  fontFamily: baseFont,
};

export function useTheme(): AppTheme {
  const scheme = useColorScheme();
  return scheme === 'dark' ? darkTheme : lightTheme;
}