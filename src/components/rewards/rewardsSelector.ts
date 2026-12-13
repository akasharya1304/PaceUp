import dayjs from 'dayjs';
import type { DaysMap } from '../steps/types';
import { calcDistanceKm } from '../../utils/metrics';
import { LEVELS, MILESTONES, type Milestone, type MilestoneMetric } from './config';
import { RootState } from '../../redux/store';

export const selectUnlocked = (s: RootState) => s.rewards.unlocked;

/* ---------- lifetime stats taken from the days map ---------- */

export type RewardStats = Record<MilestoneMetric, number>;

export const buildRewardStats = (
  days: DaysMap,
  goal: number,
  stepLengthCm: number,
): RewardStats => {
  const keys = Object.keys(days).sort(); // 'YYYY-MM-DD' sorts correctly
  let bestDaySteps = 0;
  let totalSteps = 0;
  let streak = 0;
  let goalStreak = 0;
  let prevKey: string | null = null;

  keys.forEach(key => {
    const steps = days[key].steps;
    totalSteps += steps;
    bestDaySteps = Math.max(bestDaySteps, steps);

    if (steps >= goal) {
      const continues =
        prevKey !== null && dayjs(key).diff(dayjs(prevKey), 'day') === 1;
      streak = continues ? streak + 1 : 1;
      prevKey = key;
      goalStreak = Math.max(goalStreak, streak);
    } else {
      streak = 0;
      prevKey = null;
    }
  });

  return {
    bestDaySteps,
    totalSteps,
    goalStreak,
    bestDayKm: calcDistanceKm(bestDaySteps, stepLengthCm),
  };
};

/* ---------- level ---------- */

export interface LevelInfo {
  level: number;
  name: string;
  xp: number;            // current XP
  levelStartXp: number;  // XP where this level began
  nextLevelXp: number;   // XP needed for the next level (same as current if max)
  xpToNext: number;      // 0 if max
  progress: number;      // 0..1 inside the current level
  isMax: boolean;
}

export const getLevelInfo = (xp: number): LevelInfo => {
  let idx = 0;
  LEVELS.forEach((l, i) => { if (xp >= l.xp) idx = i; });

  const current = LEVELS[idx];
  const next = LEVELS[idx + 1];
  const isMax = !next;

  return {
    level: current.level,
    name: current.name,
    xp,
    levelStartXp: current.xp,
    nextLevelXp: next ? next.xp : current.xp,
    xpToNext: next ? next.xp - xp : 0,
    progress: next ? (xp - current.xp) / (next.xp - current.xp) : 1,
    isMax,
  };
};

/* ---------- milestones as the screen needs them ---------- */

export interface MilestoneView extends Milestone {
  value: number;        // current value of this milestone's metric
  progress: number;     // 0..1
  remaining: number;    // how much is left (0 if reached)
  unlocked: boolean;
  unlockedOn?: string;  // 'YYYY-MM-DD'
}

export interface RewardState {
  xp: number;
  levelInfo: LevelInfo;
  milestones: MilestoneView[];            // same order as config
  next: MilestoneView | null;             // locked milestone closest to done
  newlyMet: string[];                     // reached but not saved yet
  unlockedCount: number;
}

export const buildRewardState = (
  stats: RewardStats,
  unlocked: Record<string, string>,
): RewardState => {
  const milestones: MilestoneView[] = MILESTONES.map(m => {
    const value = stats[m.metric];
    return {
      ...m,
      value,
      progress: Math.min(1, value / m.target),
      remaining: Math.max(0, m.target - value),
      unlocked: Boolean(unlocked[m.id]),
      unlockedOn: unlocked[m.id],
    };
  });

  const xp = milestones.filter(m => m.unlocked).reduce((s, m) => s + m.points, 0);

  // locked and not yet reached, the one with the highest progress
  let next: MilestoneView | null = null;
  milestones.forEach(m => {
    if (!m.unlocked && m.remaining > 0 && (!next || m.progress > next.progress)) {
      next = m;
    }
  });

  return {
    xp,
    levelInfo: getLevelInfo(xp),
    milestones,
    next,
    newlyMet: milestones.filter(m => !m.unlocked && m.remaining === 0).map(m => m.id),
    unlockedCount: milestones.filter(m => m.unlocked).length,
  };
};