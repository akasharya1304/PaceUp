import React from 'react';
import { StyleSheet, View, ViewProps } from 'react-native';
import { useTheme } from '../../theme/useTheme';

interface Props extends ViewProps {
  padded?: boolean; // default true
}

export default function Card({ padded = true, style, ...rest }: Props) {
  const t = useTheme();
  return (
    <View
      style={[
        styles.shadow,
        {
          backgroundColor: t.colors.card,
          borderRadius: t.radius.lg,
          padding: padded ? t.spacing.md : 0,
        },
        style,
      ]}
      {...rest}
    />
  );
}

const styles = StyleSheet.create({
  shadow: {
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
});