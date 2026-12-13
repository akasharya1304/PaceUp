import React, { useMemo } from 'react';
import { Pressable, StyleSheet, useColorScheme, View } from 'react-native';
import { Contrast, Minus, Moon, Plus, Sun } from 'lucide-react-native';
import type { LucideIcon } from 'lucide-react-native';
import { useTheme } from '../theme/useTheme';
import AppText from '../components/comman/AppText';
import { useAppDispatch, useAppSelector } from '../hooks/CustomReduxHook';
import { buildMonthStats, selectDays, selectGoal, selectStepLengthCm, selectWeightKg } from '../components/steps/stepsSelectors';
import { useRewards } from '../hooks/useRewards';
import { buildRewardStats } from '../components/rewards/rewardsSelector';
import ScreenWrapper from '../components/comman/ScreenWrapper';
import Card from '../components/comman/Cards';
import { formatNumber } from '../utils/format';
import { setThemeMode, updateProfile } from '../redux/slices/settingsSlices';
import { setDailyGoal } from '../redux/slices/stepsSlice';


type Mode = 'light' | 'dark' | 'system';

// dummy name for now (not stored anywhere yet)
const USER_NAME = 'Akash Kumar';

const THEME_OPTIONS: { label: string; value: Mode; Icon: LucideIcon }[] = [
  { label: 'Light', value: 'light', Icon: Sun },
  { label: 'Dark', value: 'dark', Icon: Moon },
  { label: 'System', value: 'system', Icon: Contrast },
];

const initials = (name: string) =>
  name.split(' ').filter(Boolean).slice(0, 2).map(w => w[0].toUpperCase()).join('');

// 274800 -> "274.8k"
const formatCompact = (n: number) =>
  n >= 1000 ? `${(n / 1000).toFixed(1).replace(/\.0$/, '')}k` : String(Math.round(n));

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

/* ---------- small pieces ---------- */

function StatTile({ value, label, color }: { value: string; label: string; color: string }) {
  const t = useTheme();
  return (
    <View style={[styles.tile, { backgroundColor: t.colors.background, borderRadius: t.radius.md }]}>
      <AppText size="lg" weight="bold" style={{ color }}>{value}</AppText>
      <AppText size="xs" weight="medium" muted>{label}</AppText>
    </View>
  );
}

interface StepperProps {
  label: string;
  value: string;
  onMinus: () => void;
  onPlus: () => void;
  isFirst?: boolean;
}

function StepperRow({ label, value, onMinus, onPlus, isFirst }: StepperProps) {
  const t = useTheme();
  const button = (Icon: LucideIcon, onPress: () => void, name: string) => (
    <Pressable
      onPress={onPress}
      hitSlop={8}
      accessibilityRole="button"
      accessibilityLabel={`${name} ${label}`}
      style={[styles.stepBtn, { backgroundColor: t.colors.primarySoft }]}
    >
      <Icon size={16} color={t.colors.primary} />
    </Pressable>
  );

  return (
    <View
      style={[
        styles.stepRow,
        !isFirst && { borderTopWidth: 1, borderTopColor: t.colors.border },
      ]}
    >
      <AppText size="sm" weight="medium" style={styles.flex}>{label}</AppText>
      {button(Minus, onMinus, 'Decrease')}
      <AppText weight="bold" style={styles.stepValue}>{value}</AppText>
      {button(Plus, onPlus, 'Increase')}
    </View>
  );
}

/* ---------- screen ---------- */

export default function ProfileScreen() {
  const t = useTheme();
  const dispatch = useAppDispatch();
  const system = useColorScheme();

  const mode = useAppSelector(s => s.settings.themeMode) as Mode;
  const days = useAppSelector(selectDays);
  const goal = useAppSelector(selectGoal);
  const stepLengthCm = useAppSelector(selectStepLengthCm);
  const weightKg = useAppSelector(selectWeightKg);

  const { xp, levelInfo, milestones, unlockedCount } = useRewards();

  const monthTotal = useMemo(() => buildMonthStats(days, goal).total, [days, goal]);
  const bestStreak = useMemo(
    () => buildRewardStats(days, goal, stepLengthCm).goalStreak,
    [days, goal, stepLengthCm],
  );

  const resolved = mode === 'system' ? (system === 'dark' ? 'dark' : 'light') : mode;
  const ThemeIcon = resolved === 'dark' ? Moon : Sun;
  const themeText =
    mode === 'system'
      ? `Following system (${resolved})`
      : `${resolved === 'dark' ? 'Dark' : 'Light'} theme active`;

  return (
    <ScreenWrapper>
      {/* profile card */}
      <Card>
        <View style={styles.profileTop}>
          <View style={[styles.avatar, { backgroundColor: t.colors.primary }]}>
            <AppText size="lg" weight="bold" style={{ color: '#FFFFFF' }}>
              {initials(USER_NAME)}
            </AppText>
          </View>
          <View style={styles.flex}>
            <AppText size="xl" weight="bold">{USER_NAME}</AppText>
            <AppText size="sm" muted>
              Level {levelInfo.level} {levelInfo.name} · {formatNumber(xp)} XP
            </AppText>
          </View>
        </View>

        <View style={[styles.divider, { backgroundColor: t.colors.border }]} />

        <View style={styles.tiles}>
          <StatTile value={formatCompact(monthTotal)} label="Month" color={t.colors.text} />
          <StatTile value={`${bestStreak}d`} label="Best streak" color={t.colors.accent} />
          <StatTile
            value={`${unlockedCount} / ${milestones.length}`}
            label="Badges"
            color={t.colors.primary}
          />
        </View>
      </Card>

      {/* appearance */}
      <Card>
        <View style={styles.appearanceTop}>
          <View style={styles.flex}>
            <AppText size="lg" weight="bold">Appearance</AppText>
            <AppText size="sm" muted>{themeText}</AppText>
          </View>
          <ThemeIcon size={22} color={t.colors.primary} />
        </View>

        <View
          style={[
            styles.switch,
            { borderColor: t.colors.border, borderRadius: t.radius.full, marginTop: t.spacing.md },
          ]}
        >
          {THEME_OPTIONS.map(({ label, value, Icon }) => {
            const active = mode === value;
            return (
              <Pressable
                key={value}
                onPress={() => dispatch(setThemeMode(value))}
                accessibilityRole="button"
                accessibilityState={{ selected: active }}
                style={[
                  styles.switchItem,
                  { borderRadius: t.radius.full, backgroundColor: active ? t.colors.primary : 'transparent' },
                ]}
              >
                <Icon size={16} color={active ? '#FFFFFF' : t.colors.textMuted} />
                <AppText
                  size="sm"
                  weight="medium"
                  style={{ color: active ? '#FFFFFF' : t.colors.textMuted }}
                >
                  {label}
                </AppText>
              </Pressable>
            );
          })}
        </View>
      </Card>

      {/* personal settings */}
      <Card>
        <AppText size="lg" weight="bold">Personal settings</AppText>
        <AppText size="sm" muted style={{ marginBottom: t.spacing.sm }}>
          Used to calculate goals, distance and calories
        </AppText>

        <StepperRow
          isFirst
          label="Daily goal"
          value={`${formatNumber(goal)} steps`}
          onMinus={() => dispatch(setDailyGoal(clamp(goal - 500, 1000, 50000)))}
          onPlus={() => dispatch(setDailyGoal(clamp(goal + 500, 1000, 50000)))}
        />
        <StepperRow
          label="Step length"
          value={`${stepLengthCm} cm`}
          onMinus={() => dispatch(updateProfile({ stepLengthCm: clamp(stepLengthCm - 1, 30, 120) }))}
          onPlus={() => dispatch(updateProfile({ stepLengthCm: clamp(stepLengthCm + 1, 30, 120) }))}
        />
        <StepperRow
          label="Weight"
          value={`${weightKg} kg`}
          onMinus={() => dispatch(updateProfile({ weightKg: clamp(weightKg - 1, 30, 200) }))}
          onPlus={() => dispatch(updateProfile({ weightKg: clamp(weightKg + 1, 30, 200) }))}
        />
      </Card>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  profileTop: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  avatar: { width: 60, height: 60, borderRadius: 30, alignItems: 'center', justifyContent: 'center' },
  divider: { height: 1, marginVertical: 16 },
  tiles: { flexDirection: 'row', gap: 10 },
  tile: { flex: 1, alignItems: 'center', paddingVertical: 12 },
  appearanceTop: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  switch: { flexDirection: 'row', padding: 4, borderWidth: 1 },
  switchItem: {
    flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    gap: 6, paddingVertical: 10,
  },
  stepRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12, gap: 10 },
  stepBtn: { width: 32, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  stepValue: { minWidth: 96, textAlign: 'center' },
});