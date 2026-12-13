import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useTheme } from '../../theme/useTheme';
import AppText from './AppText';

interface Option<T extends string> { label: string; value: T }

interface Props<T extends string> {
  options: Option<T>[];
  value: T;
  onChange: (value: T) => void;
}

export default function SegmentedControl<T extends string>({
  options, value, onChange,
}: Props<T>) {
  const t = useTheme();

  return (
    <View
      style={[
        styles.row,
        { backgroundColor: t.colors.card, borderColor: t.colors.border, borderRadius: t.radius.full },
      ]}
    >
      {options.map(o => {
        const active = o.value === value;
        return (
          <Pressable
            key={o.value}
            onPress={() => onChange(o.value)}
            accessibilityRole="button"
            accessibilityState={{ selected: active }}
            style={[
              styles.item,
              { borderRadius: t.radius.full, backgroundColor: active ? t.colors.primary : 'transparent' },
            ]}
          >
            <AppText
              weight="medium"
              style={{ color: active ? '#FFFFFF' : t.colors.textMuted }}
            >
              {o.label}
            </AppText>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', padding: 4, borderWidth: 1 },
  item: { flex: 1, alignItems: 'center', paddingVertical: 10 },
});