import React from 'react';
import { Text, TextProps } from 'react-native';
import { useTheme } from '../../theme/useTheme';

interface Props extends TextProps {
  size?: keyof ReturnType<typeof useTheme>['fontSize'];
  weight?: 'regular' | 'medium' | 'bold';
  muted?: boolean;
  mono?: boolean;
}

export default function AppText({
  size = 'md',
  weight = 'regular',
  muted,
  mono,
  style,
  ...rest
}: Props) {
  const t = useTheme();
  return (
    <Text
      maxFontSizeMultiplier={1.3}
      style={[
        {
          fontSize: t.fontSize[size],
          fontFamily: mono ? t.fontFamily.mono : t.fontFamily[weight],
          color: muted ? t.colors.textMuted : t.colors.text,
        },
        style,
      ]}
      {...rest}
    />
  );
}
