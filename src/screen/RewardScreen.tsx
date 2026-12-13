import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Check, Lock, Trophy } from 'lucide-react-native';
import { MilestoneUnit } from '../components/rewards/config';
import { formatLongDate, formatNumber } from '../utils/format';
import { useTheme } from '../theme/useTheme';
import { useRewards } from '../hooks/useRewards';
import ScreenWrapper from '../components/comman/ScreenWrapper';
import Card from '../components/comman/Cards';
import AppText from '../components/comman/AppText';


/* "10,000 steps" / "42.2 km" / "7 days" */
const formatAmount = (value: number, unit: MilestoneUnit, roundUp = false) => {
  if (unit === 'km') {
    const v = roundUp ? Math.ceil(value * 10) / 10 : value;
    return `${v.toFixed(1)} km`;
  }
  if (unit === 'days') {
    const v = Math.ceil(value);
    return `${v} ${v === 1 ? 'day' : 'days'}`;
  }
  return `${formatNumber(roundUp ? Math.ceil(value) : value)} steps`;
};

function Bar({ progress, color, height = 10 }: { progress: number; color: string; height?: number }) {
  const t = useTheme();
  const p = Math.min(1, Math.max(0, progress));
  return (
    <View style={{ height, borderRadius: height / 2, backgroundColor: t.colors.track, overflow: 'hidden' }}>
      <View style={{ width: `${p * 100}%`, height, borderRadius: height / 2, backgroundColor: color }} />
    </View>
  );
}

export default function RewardScreen() {
  const t = useTheme();
  const { xp, levelInfo, milestones, next, unlockedCount } = useRewards();

  return (
    <ScreenWrapper>
      {/* rank card */}
      <Card>
        <View style={styles.rankTop}>
          <View style={styles.flex}>
            <AppText size="sm" weight="medium" muted>Current Rank</AppText>
            <AppText size="xl" weight="bold">
              Level {levelInfo.level} {levelInfo.name}
            </AppText>
          </View>
          <View style={[styles.badge, { backgroundColor: t.colors.primary }]}>
            <AppText size="sm" weight="bold" style={{ color: '#FFFFFF' }}>
              {formatNumber(xp)} XP
            </AppText>
          </View>
        </View>

        <View style={{ marginTop: t.spacing.md }}>
          <Bar progress={levelInfo.progress} color={t.colors.primary} />
        </View>

        <View style={styles.rankBottom}>
          <AppText mono size="xs" muted>
            {levelInfo.isMax
              ? 'Max level reached'
              : `${formatNumber(levelInfo.xpToNext)} XP to Level ${levelInfo.level + 1}`}
          </AppText>
          {!levelInfo.isMax && (
            <AppText mono size="xs" style={{ color: t.colors.primary }}>
              {formatNumber(levelInfo.nextLevelXp)} XP
            </AppText>
          )}
        </View>
      </Card>

      {/* next milestone */}
      {next && (
        <Card>
          <View style={styles.row}>
            <Trophy size={18} color={t.colors.accent} />
            <AppText size="sm" weight="medium" muted style={{ marginLeft: t.spacing.sm }}>
              Next milestone
            </AppText>
          </View>
          <AppText weight="bold" style={{ marginTop: t.spacing.sm }}>{next.label}</AppText>
          <View style={{ marginTop: t.spacing.sm }}>
            <Bar progress={next.progress} color={t.colors.accent} height={8} />
          </View>
          <View style={styles.rankBottom}>
            <AppText mono size="xs" muted>
              {formatAmount(next.remaining, next.unit, true)} to go
            </AppText>
            <AppText mono size="xs" style={{ color: t.colors.accent }}>
              +{formatNumber(next.points)} XP
            </AppText>
          </View>
        </Card>
      )}

      {/* all milestones */}
      <View style={styles.listHeader}>
        <AppText weight="bold">Milestones</AppText>
        <AppText mono size="sm" style={{ color: t.colors.primary }}>
          {unlockedCount} / {milestones.length}
        </AppText>
      </View>

      <Card padded={false}>
        {milestones.map((m, i) => (
          <View
            key={m.id}
            style={[
              styles.item,
              i > 0 && { borderTopWidth: 1, borderTopColor: t.colors.border },
            ]}
          >
            <View
              style={[
                styles.icon,
                { backgroundColor: m.unlocked ? t.colors.success : t.colors.track },
              ]}
            >
              {m.unlocked
                ? <Check size={16} color="#FFFFFF" strokeWidth={3} />
                : <Lock size={14} color={t.colors.textMuted} />}
            </View>

            <View style={styles.flex}>
              <AppText size="sm" weight="medium" style={{ opacity: m.unlocked ? 1 : 0.85 }}>
                {m.label}
              </AppText>
              {m.unlocked ? (
                <AppText mono size="xxs" muted style={{ marginTop: 2 }}>
                  Unlocked {m.unlockedOn ? formatLongDate(m.unlockedOn) : ''}
                </AppText>
              ) : (
                <View style={{ marginTop: 6 }}>
                  <Bar progress={m.progress} color={t.colors.primary} height={5} />
                  <AppText mono size="xxs" muted style={{ marginTop: 4 }}>
                    {formatAmount(m.remaining, m.unit, true)} to go
                  </AppText>
                </View>
              )}
            </View>

            <AppText
              mono
              size="xs"
              style={{ color: m.unlocked ? t.colors.success : t.colors.textMuted }}
            >
              +{formatNumber(m.points)} XP
            </AppText>
          </View>
        ))}
      </Card>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  row: { flexDirection: 'row', alignItems: 'center' },
  rankTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  badge: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 999 },
  rankBottom: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 8 },
  listHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  item: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14 },
  icon: { width: 30, height: 30, borderRadius: 15, alignItems: 'center', justifyContent: 'center' },
});