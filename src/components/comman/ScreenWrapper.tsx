import React from 'react';
import { ScrollView, StyleProp, View, ViewStyle } from 'react-native';
import { useTheme } from '../../theme/useTheme';

interface Props {
  children: React.ReactNode;
  scroll?: boolean; // default true
  contentStyle?: StyleProp<ViewStyle>;
}

export default function ScreenWrapper({
  children,
  scroll = true,
  contentStyle,
}: Props) {
  const t = useTheme();
  const padding = {
    padding: t.spacing.md,
    paddingBottom: t.spacing.xl,
    gap: t.spacing.md,
  };

  if (!scroll) {
    return (
      <View
        style={[
          { flex: 1, backgroundColor: t.colors.background },
          padding,
          contentStyle,
        ]}
      >
        {children}
      </View>
    );
  }

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: t.colors.background }}
      contentContainerStyle={[padding, contentStyle]}
      showsVerticalScrollIndicator={false}
    >
      {children}
    </ScrollView>
  );
}
