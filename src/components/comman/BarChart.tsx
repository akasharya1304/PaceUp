import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Svg, { Line } from 'react-native-svg';
import { useTheme } from '../../theme/useTheme';
import AppText from './AppText';

interface Props {
  values: number[];
  labels: string[];                 // same length as values
  height?: number;                  // plot height, default 160
  goal?: number;                    // draws the dashed goal line
  goalLabel?: string;               // e.g. "10k goal"
  selectedIndex?: number;           // highlighted bar (accent colour)
  onSelect?: (index: number) => void;
  labelEvery?: number;              // show every Nth label, default 1
  gap?: number;                     // space between bars, default 8
  barRadius?: number;               // default 6
}

const LABEL_HEIGHT = 22;

export default function BarChart({
  values, labels, height = 160, goal, goalLabel,
  selectedIndex, onSelect, labelEvery = 1, gap = 8, barRadius = 6,
}: Props) {
  const t = useTheme();
  const max = Math.max(...values, goal ?? 0, 1) * 1.08; // a little headroom
  const goalY = goal ? (goal / max) * height : 0;

  return (
    <View style={{ height: height + LABEL_HEIGHT }}>
      <View style={[styles.row, { gap }]}>
        {values.map((v, i) => {
          const selected = i === selectedIndex;
          const barH = v > 0 ? Math.max(4, (v / max) * height) : 3;
          const color = v === 0 ? t.colors.track : selected ? t.colors.accent : t.colors.primary;

          return (
            <Pressable
              key={i}
              style={styles.col}
              onPress={onSelect ? () => onSelect(i) : undefined}
              disabled={!onSelect}
              accessibilityRole="button"
              accessibilityLabel={`${labels[i]}, ${v} steps`}
            >
              <View style={{ height, justifyContent: 'flex-end', alignSelf: 'stretch' }}>
                <View style={{ height: barH, backgroundColor: color, borderRadius: barRadius }} />
              </View>
              <View style={styles.labelBox}>
                {i % labelEvery === 0 && (
                  <AppText
                    mono
                    size="xxs"
                    numberOfLines={1}
                    style={[
                      styles.label,
                      { color: selected ? t.colors.accent : t.colors.textMuted },
                    ]}
                  >
                    {labels[i]}
                  </AppText>
                )}
              </View>
            </Pressable>
          );
        })}
      </View>

      {goal ? (
        <View
          pointerEvents="none"
          style={[styles.goalLine, { top: height - goalY }]}
        >
          <Svg height={2} width="100%">
            <Line
              x1="0" y1="1" x2="100%" y2="1"
              stroke={t.colors.textMuted} strokeWidth={1} strokeDasharray="4 4"
            />
          </Svg>
          {goalLabel ? (
            <AppText
              mono
              size="xs"
              style={[styles.goalLabel, { backgroundColor: t.colors.card }]}
            >
              {goalLabel}
            </AppText>
          ) : null}
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'flex-end' },
  col: { flex: 1, alignItems: 'center' },
  labelBox: { height: LABEL_HEIGHT, justifyContent: 'center', alignSelf: 'stretch', alignItems: 'center' },
  label: { width: 48, textAlign: 'center' },
  goalLine: { position: 'absolute', left: 0, right: 0 },
  goalLabel: { position: 'absolute', right: 0, top: -9, paddingLeft: 4 },
});