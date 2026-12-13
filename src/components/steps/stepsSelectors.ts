import dayjs from 'dayjs';
import { daysOfMonth, lastNDays, todayKey } from '../../utils/format';
import {
  average, calcCadence, calcDistanceKm, calcKcal,
  goalPercent, percentChange, stepsLeft, sum,
} from '../../utils/metrics';
import type { DayRecord, DaysMap } from './types';
import { RootState } from '../../redux/store';

/* ---------- plain selectors (use with useAppSelector) ---------- */

export const selectDays = (s: RootState) => s.steps.days;
export const selectGoal = (s: RootState) => s.steps.dailyGoal;
export const selectStepLengthCm = (s: RootState) => s.settings.stepLengthCm;
export const selectWeightKg = (s: RootState) => s.settings.weightKg;

/* ---------- helpers ---------- */

const EMPTY_DAY: DayRecord = {
  steps: 0,
  hourly: Array(24).fill(0),
  activeMinutes: 0,
};

export const getDay = (days: DaysMap, key: string): DayRecord =>
  days[key] ?? EMPTY_DAY;

/* ---------- TODAY screen ---------- */

export interface TodaySummary {
  steps: number;
  goal: number;
  percent: number;
  left: number;
  distanceKm: number;
  kcal: number;
  cadence: number;
}

export const buildTodaySummary = (
  days: DaysMap,
  goal: number,
  stepLengthCm: number,
  weightKg: number,
): TodaySummary => {
  const day = getDay(days, todayKey());
  const distanceKm = calcDistanceKm(day.steps, stepLengthCm);
  return {
    steps: day.steps,
    goal,
    percent: goalPercent(day.steps, goal),
    left: stepsLeft(day.steps, goal),
    distanceKm,
    kcal: calcKcal(distanceKm, weightKg),
    cadence: calcCadence(day.steps, day.activeMinutes),
  };
};

/* ---------- PROGRESS screen: Week and Month ---------- */

export interface RangeStats {
  keys: string[];                              // every day in the range
  values: number[];                            // steps per day (0 if no data)
  total: number;
  average: number;                             // daily average
  best: { key: string; steps: number } | null; // best day
  goalsMet: number;                            // days that reached the goal
  countedDays: number;                         // days up to today
  change: number | null;                       // % vs previous period, null = hide
}

export const buildRangeStats = (
  days: DaysMap,
  keys: string[],
  prevKeys: string[],
  goal: number,
): RangeStats => {
  const today = todayKey();
  const values = keys.map(k => days[k]?.steps ?? 0);

  // future days of the month are not counted in totals or averages
  const counted = keys
    .map((k, i) => ({ key: k, steps: values[i] }))
    .filter(d => d.key <= today);

  const countedValues = counted.map(d => d.steps);
  const avg = average(countedValues);

  const prevValues = prevKeys.map(k => days[k]?.steps ?? 0);
  const prevHasData = sum(prevValues) > 0;

  let best: RangeStats['best'] = null;
  counted.forEach(d => {
    if (d.steps > 0 && (!best || d.steps > best.steps)) best = d;
  });

  return {
    keys,
    values,
    total: sum(countedValues),
    average: avg,
    best,
    goalsMet: countedValues.filter(v => v >= goal).length,
    countedDays: counted.length,
    change: prevHasData ? percentChange(avg, average(prevValues)) : null,
  };
};

// last 7 days, compared with the 7 days before
export const buildWeekStats = (days: DaysMap, goal: number) => {
  const keys = lastNDays(7);
  const prevKeys = lastNDays(7, dayjs(keys[0]).subtract(1, 'day').toDate());
  return buildRangeStats(days, keys, prevKeys, goal);
};

// current calendar month, compared with the previous month
export const buildMonthStats = (days: DaysMap, goal: number) => {
  const keys = daysOfMonth();
  const prevKeys = daysOfMonth(dayjs().subtract(1, 'month').toDate());
  return buildRangeStats(days, keys, prevKeys, goal);
};

/* ---------- PROGRESS screen: Day (hourly) ---------- */

export interface DayStats {
  steps: number;
  hourly: number[];      // 24 values
  peakHour: number;      // busiest hour (0-23), -1 if no steps
  hourAverage: number;   // average steps per active hour
  activeHours: number;
}

export const buildDayStats = (days: DaysMap, key: string = todayKey()): DayStats => {
  const day = getDay(days, key);
  const activeHours = day.hourly.filter(v => v > 0).length;
  const max = Math.max(...day.hourly);
  return {
    steps: day.steps,
    hourly: day.hourly,
    peakHour: max > 0 ? day.hourly.indexOf(max) : -1,
    hourAverage: activeHours ? Math.round(day.steps / activeHours) : 0,
    activeHours,
  };
};