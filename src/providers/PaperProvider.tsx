import { Colors, appColors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import React, { ReactNode } from 'react';
import { PaperProvider as RNPaperProvider } from 'react-native-paper';

// Create custom theme for React Native Paper
const createPaperTheme = (isDark: boolean) => ({
  colors: {
    primary: appColors.primary,
    onPrimary: appColors.onPrimary,
    primaryContainer: appColors.primaryContainer,
    onPrimaryContainer: appColors.onPrimaryContainer,
    secondary: appColors.secondary,
    onSecondary: appColors.onSecondary,
    secondaryContainer: appColors.secondaryContainer,
    onSecondaryContainer: appColors.onSecondaryContainer,
    tertiary: appColors.tertiary,
    onTertiary: appColors.onTertiary,
    error: appColors.error,
    onError: appColors.onError,
    errorContainer: appColors.errorContainer,
    onErrorContainer: appColors.onErrorContainer,
    background: isDark ? Colors.dark.background : Colors.light.background,
    onBackground: isDark ? Colors.dark.text : Colors.light.text,
    surface: isDark ? Colors.dark.surface : Colors.light.surface,
    onSurface: isDark ? Colors.dark.text : Colors.light.text,
    surfaceVariant: isDark ? '#49454F' : '#E7E0EC',
    onSurfaceVariant: isDark ? '#CAC4D0' : '#49454F',
    outline: isDark ? '#938F99' : '#79747E',
    outlineVariant: isDark ? '#49454F' : '#CAC4D0',
    shadow: '#000000',
    scrim: '#000000',
    inverseSurface: isDark ? '#E6E1E5' : '#313033',
    inverseOnSurface: isDark ? '#313033' : '#F4EFF4',
    inversePrimary: isDark ? '#6750A4' : '#D0BCFF',
    elevation: {
      level0: 'transparent',
      level1: isDark ? '#22212126' : '#F7F2FA',
      level2: isDark ? '#28272D2E' : '#F1EDF7',
      level3: isDark ? '#2E2D35' : '#ECE6F0',
      level4: isDark ? '#30303A' : '#E9E3F0',
      level5: isDark ? '#34333D' : '#E6DFF2',
    },
    surfaceDisabled: isDark ? '#E6E1E51F' : '#1C1B1F1F',
    onSurfaceDisabled: isDark ? '#E6E1E561' : '#1C1B1F61',
    backdrop: '#00000040',
  },
});

interface PaperProviderProps {
  children: ReactNode;
}

export function PaperProvider({ children }: PaperProviderProps) {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  
  // Create theme based on color scheme
  const theme = createPaperTheme(isDark);

  return (
    <RNPaperProvider theme={theme}>
      {children}
    </RNPaperProvider>
  );
}