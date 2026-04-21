import { StyleSheet } from 'react-native';

export const colors = {
  primary: '#8B5A8E',
  secondary: '#D8BFD8',
  lightGray: '#F5F5F5',
  accent: '#F5F5F5',
  background: '#FAFAFA',
  surface: '#FFFFFF',
  text: '#333333',
  textSecondary: '#666666',
  border: '#E0E0E0',
  error: '#EF4444',
  success: '#10B981',
  warning: '#F59E0B',
  dark: {
    background: '#0F0F23',
    surface: '#1F1F3D',
    text: '#F5F5F7',
    textSecondary: '#A1A1AA',
    border: '#33334D',
  },
} as const;

export const COLORS = colors;


export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  '2xl': 48,
} as const;

export const SPACING = spacing;


export const radii = {
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  '2xl': 24,
  full: 9999,
} as const;

export const BORDER_RADIUS = radii;


export const shadows = {
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 4,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 8,
  },
} as const;

export const FONTS = {
  regular: 'System',
  medium: 'System',
  semibold: 'System',
  bold: 'System',
  displayLarge: 'System',
  displayMedium: 'System',
  displaySmall: 'System',
  headlineLarge: 'System',
  headlineMedium: 'System',
  headlineSmall: 'System',
  titleLarge: 'System',
  titleMedium: 'System',
  titleSmall: 'System',
  bodyLarge: 'System',
  bodyMedium: 'System',
  bodySmall: 'System',
  labelLarge: 'System',
  labelMedium: 'System',
  labelSmall: 'System',
} as const;

export const typography = StyleSheet.create({
  h1: {
    fontSize: 32,
    fontWeight: 'bold' as const,
    lineHeight: 40,
  },
  h2: {
    fontSize: 28,
    fontWeight: '700' as const,
    lineHeight: 36,
  },
  h3: {
    fontSize: 24,
    fontWeight: '600' as const,
    lineHeight: 32,
  },
  h4: {
    fontSize: 20,
    fontWeight: '600' as const,
    lineHeight: 28,
  },
  h5: {
    fontSize: 18,
    fontWeight: '600' as const,
    lineHeight: 24,
  },
  h6: {
    fontSize: 16,
    fontWeight: '600' as const,
    lineHeight: 22,
  },
  bodyLarge: {
    fontSize: 16,
    fontWeight: '400' as const,
    lineHeight: 24,
  },
  bodyMedium: {
    fontSize: 14,
    fontWeight: '400' as const,
    lineHeight: 20,
  },
  bodySmall: {
    fontSize: 12,
    fontWeight: '400' as const,
    lineHeight: 16,
  },
  labelLarge: {
    fontSize: 14,
    fontWeight: '500' as const,
    lineHeight: 20,
  },
  labelMedium: {
    fontSize: 12,
    fontWeight: '500' as const,
    lineHeight: 16,
  },
  labelSmall: {
    fontSize: 11,
    fontWeight: '500' as const,
    lineHeight: 14,
  },
});

export const TYPOGRAPHY = typography;


export default {
  colors,
  spacing,
  radii,
  shadows,
  FONTS,
  typography,
};

