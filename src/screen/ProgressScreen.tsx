import React, { useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import dayjs from 'dayjs';
import { useTheme } from '../theme/useTheme';
import { useAppSelector } from '../hooks/CustomReduxHook';
import { buildDayStats, buildMonthStats, buildWeekStats, selectDays, selectGoal } from '../components/steps/stepsSelectors';
import { formatHour, formatLongDate, formatNumber, formatRange, formatShortDate, formatWeekday, todayKey } from '../utils/format';
import ScreenWrapper from '../components/comman/ScreenWrapper';
import AppText from '../components/comman/AppText';
import SegmentedControl from '../components/comman/SegmentedControl';
import BarChart from '../components/comman/BarChart';
import Card from '../components/comman/Cards';


type Mode = 'day' | 'week' | 'month';
type Tone = 'primary' | 'accent' | 'muted';

interface InfoCard { label: string; value: string; sub: string; tone: Tone }

interface ViewModel {
  range: string;
  right: string;
  totalLabel: string;
  total: number;
  values: number[];
  labels: string[];
  labelEvery: number;
  gap: number;
  radius: number;
  showGoal: boolean;
  defaultIndex: number;
  selectedText: (i: number) => string;
  cards: [InfoCard, InfoCard];
}

const MODES = [
  { label: 'Day', value: 'day' as Mode },
  { label: 'Week', value: 'week' as Mode },
  { label: 'Month', value: 'month' as Mode },
];

const changeText = (change: number | null, suffix: string) =>
  change === null ? '' : `${change >= 0 ? '+' : ''}${change}% ${suffix}`;

export default function ProgressScreen() {
  const t = useTheme();
  const days = useAppSelector(selectDays);
  const goal = useAppSelector(selectGoal);

  const [mode, setMode] = useState<Mode>('week');
  const [selected, setSelected] = useState<number | null>(null);

  const vm = useMemo<ViewModel>(() => {
    if (mode === 'day') {
      const d = buildDayStats(days);
      return {
        range: formatLongDate(todayKey()),
        right: `${d.activeHours} active hrs`,
        totalLabel: 'Steps Today',
        total: d.steps,
        values: d.hourly,
        labels: d.hourly.map((_, h) => formatHour(h)),
        labelEvery: 6,
        gap: 3,
        radius: 3,
        showGoal: false,
        defaultIndex: new Date().getHours(),
        selectedText: i => `${formatHour(i)} · ${formatNumber(d.hourly[i])}`,
        cards: [
          {
            label: 'Hourly Average',
            value: formatNumber(d.hourAverage),
            sub: 'per active hour',
            tone: 'muted',
          },
          {
            label: 'Peak Hour',
            value: d.peakHour >= 0 ? formatHour(d.peakHour) : '--',
            sub: d.peakHour >= 0 ? `${formatNumber(d.hourly[d.peakHour])} steps` : 'no steps yet',
            tone: 'accent',
          },
        ],
      };
    }

    const isWeek = mode === 'week';
    const s = isWeek ? buildWeekStats(days, goal) : buildMonthStats(days, goal);
    const sub = changeText(s.change, isWeek ? 'vs last wk' : 'vs last mo');

    return {
      range: isWeek ? formatRange(s.keys) : dayjs().format('MMMM YYYY'),
      right: `${s.goalsMet} / ${s.countedDays} goals`,
      totalLabel: 'Total Steps',
      total: s.total,
      values: s.values,
      labels: s.keys.map(k => (isWeek ? formatWeekday(k) : dayjs(k).format('D'))),
      labelEvery: isWeek ? 1 : 5,
      gap: isWeek ? 8 : 3,
      radius: isWeek ? 6 : 3,
      showGoal: true,
      defaultIndex: Math.max(0, s.keys.indexOf(todayKey())),
      selectedText: i => `${formatShortDate(s.keys[i])} · ${formatNumber(s.values[i])}`,
      cards: [
        {
          label: 'Daily Average',
          value: formatNumber(s.average),
          sub,
          tone: s.change !== null && s.change < 0 ? 'accent' : 'primary',
        },
        {
          label: 'Best Day',
          value: s.best ? formatNumber(s.best.steps) : '--',
          sub: s.best ? formatLongDate(s.best.key) : 'no data yet',
          tone: 'accent',
        },
      ],
    };
  }, [mode, days, goal]);

  const index = selected ?? vm.defaultIndex;
  const toneColor = (tone: Tone) =>
    tone === 'primary' ? t.colors.primary : tone === 'accent' ? t.colors.accent : t.colors.textMuted;

  const goalLabel = `${Math.round(goal / 100) / 10}k goal`;

  return (
    <ScreenWrapper>
      {/* sub header */}
      <View style={styles.subHeader}>
        <AppText size="sm" muted style={styles.flex}>{vm.range}</AppText>
        <AppText mono size="sm" style={{ color: t.colors.primary }}>{vm.right}</AppText>
      </View>

      <SegmentedControl
        options={MODES}
        value={mode}
        onChange={m => { setMode(m); setSelected(null); }}
      />

      {/* chart card */}
      <Card>
        <View style={styles.totalRow}>
          <View>
            <AppText size="sm" weight="medium" muted>{vm.totalLabel}</AppText>
            <AppText size="xxl" weight="bold">{formatNumber(vm.total)}</AppText>
          </View>
          <View style={styles.selected}>
            <AppText size="sm" weight="medium" muted>Selected</AppText>
            <AppText mono size="sm" style={{ color: t.colors.accent }}>
              {vm.selectedText(index)}
            </AppText>
          </View>
        </View>

        <View style={{ marginTop: t.spacing.lg }}>
          <BarChart
            values={vm.values}
            labels={vm.labels}
            height={170}
            goal={vm.showGoal ? goal : undefined}
            goalLabel={vm.showGoal ? goalLabel : undefined}
            selectedIndex={index}
            onSelect={setSelected}
            labelEvery={vm.labelEvery}
            gap={vm.gap}
            barRadius={vm.radius}
          />
        </View>
      </Card>

      {/* two info cards */}
      <View style={styles.cardsRow}>
        {vm.cards.map(c => (
          <Card key={c.label} style={styles.infoCard}>
            <AppText size="sm" weight="medium" muted>{c.label}</AppText>
            <AppText size="xl" weight="bold" style={{ marginTop: t.spacing.xs }}>
              {c.value}
            </AppText>
            {c.sub ? (
              <AppText mono size="xs" style={{ color: toneColor(c.tone), marginTop: 2 }}>
                {c.sub}
              </AppText>
            ) : null}
          </Card>
        ))}
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  subHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between' },
  selected: { alignItems: 'flex-end' },
  cardsRow: { flexDirection: 'row', gap: 12 },
  infoCard: { flex: 1 },
});