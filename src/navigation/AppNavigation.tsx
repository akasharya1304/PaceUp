import React, { useMemo } from 'react';
import { StatusBar } from 'react-native';
import { DarkTheme, DefaultTheme, NavigationContainer } from '@react-navigation/native';
import { useTheme } from '../theme/useTheme';
import RootNavigator from './RootNavigator';

export default function AppNavigation() {
  const t = useTheme();

  const navTheme = useMemo(() => {
    const base = t.isDark ? DarkTheme : DefaultTheme;
    return {
      ...base, // keeps the fonts and any other fields your version needs
      colors: {
        ...base.colors,
        primary: t.colors.primary,
        background: t.colors.background,
        card: t.colors.background,   // header and tab bar
        text: t.colors.text,
        border: t.colors.border,
        notification: t.colors.accent,
      },
    };
  }, [t]);

  return (
    <NavigationContainer theme={navTheme}>
      <StatusBar
        barStyle={t.isDark ? 'light-content' : 'dark-content'}
      />
      <RootNavigator />
    </NavigationContainer>
  );
}