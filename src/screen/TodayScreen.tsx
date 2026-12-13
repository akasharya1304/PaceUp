import React, { useMemo } from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import { Flame, Gauge, Route } from 'lucide-react-native';
import type { LucideIcon } from 'lucide-react-native';
import Card from '../components/comman/Cards';
import AppText from '../components/comman/AppText';
import { useTheme } from '../theme/useTheme';
import { useAppSelector } from '../hooks/CustomReduxHook';
import { buildTodaySummary, selectDays, selectGoal, selectStepLengthCm, selectWeightKg } from '../components/steps/stepsSelectors';
import { useRewards } from '../hooks/useRewards';
import ScreenWrapper from '../components/comman/ScreenWrapper';
import { formatKm, formatLongDate, formatNumber, todayKey } from '../utils/format';
import ProgressRing from '../components/comman/ProgressRing';


interface StatProps {
  label: string;
  Icon: LucideIcon;
  iconColor: string;
  value: string;
  unit?: string;
}

function StatCard({ label, Icon, iconColor, value, unit }: StatProps) {
  const t = useTheme();
  return (
    <Card style={styles.stat}>
      <View style={styles.statTop}>
        <AppText size="xs" weight="medium" muted>{label}</AppText>
        <Icon size={16} color={iconColor} />
      </View>
      <View style={styles.statValue}>
        <AppText size="lg" weight="bold">{value}</AppText>
        {unit ? (
          <AppText size="sm" weight="medium" style={{ marginLeft: t.spacing.xs }}>
            {unit}
          </AppText>
        ) : null}
      </View>
    </Card>
  );
}

export default function TodayScreen() {
  const t = useTheme();
  const { width } = useWindowDimensions();

  const days = useAppSelector(selectDays);
  const goal = useAppSelector(selectGoal);
  const stepLengthCm = useAppSelector(selectStepLengthCm);
  const weightKg = useAppSelector(selectWeightKg);

  const { levelInfo } = useRewards(); // also unlocks new milestones in the background

  const today = useMemo(
    () => buildTodaySummary(days, goal, stepLengthCm, weightKg),
    [days, goal, stepLengthCm, weightKg],
  );

  const ringSize = Math.min(240, width - 96);
  const goalReached = today.steps >= today.goal;

  return (
    <ScreenWrapper>
      {/* sub header: date + level on the left, steps left on the right */}
      <View style={styles.subHeader}>
        <AppText size="sm" muted style={styles.flex}>
          {formatLongDate(todayKey())} · Level {levelInfo.level} {levelInfo.name}
        </AppText>
        <AppText mono size="sm" style={{ color: t.colors.primary }}>
          {goalReached ? 'Goal reached' : `${formatNumber(today.left)} left`}
        </AppText>
      </View>

      {/* goal ring */}
      <Card style={styles.ringCard}>
        <ProgressRing progress={today.steps / today.goal} size={ringSize}>
          <AppText size="display" weight="bold">{formatNumber(today.steps)}</AppText>
          <AppText size="xs" weight="medium">of {formatNumber(today.goal)} steps</AppText>
        </ProgressRing>

        <View
          style={[styles.divider, { backgroundColor: t.colors.border, marginTop: t.spacing.md }]}
        />

        <View style={styles.legend}>
          <View style={[styles.dot, { backgroundColor: t.colors.primary }]} />
          <AppText size="sm" weight="bold">{today.percent}% goal</AppText>
        </View>
      </Card>

      {/* distance / burned / cadence */}
      <View style={styles.statsRow}>
        <StatCard
          label="Distance"
          Icon={Route}
          iconColor={t.colors.primary}
          value={formatKm(today.distanceKm)}
          unit="km"
        />
        <StatCard
          label="Burned"
          Icon={Flame}
          iconColor={t.colors.accent}
          value={formatNumber(today.kcal)}
          unit="kcal"
        />
        <StatCard
          label="Cadence"
          Icon={Gauge}
          iconColor={t.colors.primary}
          value={today.cadence > 0 ? String(today.cadence) : '--'}
          unit={today.cadence > 0 ? 'spm' : undefined}
        />
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  subHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  ringCard: { alignItems: 'center', paddingVertical: 24 },
  divider: { height: 1, alignSelf: 'stretch' },
  legend: { flexDirection: 'row', alignItems: 'center', marginTop: 14 },
  dot: { width: 10, height: 10, borderRadius: 5, marginRight: 8 },
  statsRow: { flexDirection: 'row', gap: 12 },
  stat: { flex: 1, paddingHorizontal: 12 },
  statTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  statValue: { flexDirection: 'row', alignItems: 'baseline', marginTop: 10 },
});