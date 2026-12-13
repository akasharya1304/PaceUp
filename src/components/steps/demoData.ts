import { lastNDays } from "../../utils/format";
import { DayRecord, DaysMap } from "./types";

// Fixed numbers, so the demo looks the same on every launch.
// Oldest first, the last 7 are Fri..Thu like your design (total 68,450).
const DEMO_STEPS = [
  // 23 earlier days
  9100, 7600, 10400, 8800, 9500, 6900, 10800, 9200, 8100, 11000, 7400, 9900,
  8600, 10200, 7800, 9400, 8300, 10700, 9000, 7200, 9600, 8800, 10100,
  // last 7 days (today is the last one)
  8300, 11200, 10300, 8900, 12340, 8990, 8420,
];

// share of a day's steps that happen in each hour (sums to 1)
const HOUR_WEIGHTS = [
  0, 0, 0, 0, 0, 0.01, 0.04, 0.09, 0.08, 0.05, 0.04, 0.06,
  0.09, 0.06, 0.04, 0.04, 0.06, 0.1, 0.12, 0.08, 0.03, 0.01, 0, 0,
];

const DEMO_CADENCE = 114; // steps per minute

const buildHourly = (steps: number, dayIndex: number): number[] => {
  // small change per day so the charts are not identical
  const raw = HOUR_WEIGHTS.map(
    (w, h) => w * (1 + (((dayIndex * 7 + h * 3) % 5) - 2) * 0.05),
  );
  const total = raw.reduce((a, b) => a + b, 0);
  const hourly = raw.map(w => Math.floor((w / total) * steps));

  // put the rounding leftover into the busiest hour so the sum is exact
  const leftover = steps - hourly.reduce((a, b) => a + b, 0);
  hourly[hourly.indexOf(Math.max(...hourly))] += leftover;
  return hourly;
};

export const buildDemoDays = (): DaysMap => {
  const keys = lastNDays(DEMO_STEPS.length); // ends today
  const days: DaysMap = {};

  keys.forEach((key, i) => {
    const steps = DEMO_STEPS[i];
    const record: DayRecord = {
      steps,
      hourly: buildHourly(steps, i),
      activeMinutes: Math.round(steps / DEMO_CADENCE),
    };
    days[key] = record;
  });

  return days;
};