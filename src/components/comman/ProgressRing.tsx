import React from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { useTheme } from '../../theme/useTheme';

interface Props {
  progress: number;          // 0..1
  size?: number;             // default 220
  strokeWidth?: number;      // default 18
  color?: string;            // default theme primary
  trackColor?: string;       // default theme track
  children?: React.ReactNode;
}

export default function ProgressRing({
  progress, size = 220, strokeWidth = 18, color, trackColor, children,
}: Props) {
  const t = useTheme();
  const p = Math.min(1, Math.max(0, progress));
  const r = (size - strokeWidth) / 2;
  const c = 2 * Math.PI * r;
  const mid = size / 2;

  return (
    <View style={{ width: size, height: size }}>
      <Svg width={size} height={size}>
        <Circle
          cx={mid} cy={mid} r={r} fill="none"
          stroke={trackColor ?? t.colors.track} strokeWidth={strokeWidth}
        />
        {p > 0 && (
          <Circle
            cx={mid} cy={mid} r={r} fill="none"
            stroke={color ?? t.colors.primary}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={`${c} ${c}`}
            strokeDashoffset={c * (1 - p)}
            rotation={-90}
            origin={`${mid}, ${mid}`}
          />
        )}
      </Svg>
      <View style={[StyleSheet.absoluteFill, styles.center]}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  center: { alignItems: 'center', justifyContent: 'center' },
});