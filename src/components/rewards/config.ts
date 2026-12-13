/* Everything here is static. Edit freely, nothing else needs to change. */

export interface LevelDef {
  level: number;
  name: string;
  xp: number; // XP needed to reach this level
}

export const LEVELS: LevelDef[] = [
  { level: 1,  name: 'Beginner',    xp: 0 },
  { level: 2,  name: 'Walker',      xp: 100 },
  { level: 3,  name: 'Explorer',    xp: 300 },
  { level: 4,  name: 'Wanderer',    xp: 700 },
  { level: 5,  name: 'Pathfinder',  xp: 1300 },
  { level: 6,  name: 'Trailblazer', xp: 2000 },
  { level: 7,  name: 'Ranger',      xp: 3000 },
  { level: 8,  name: 'Voyager',     xp: 4500 },
  { level: 9,  name: 'Champion',    xp: 6500 },
  { level: 10, name: 'Legend',      xp: 9000 },
];

export type MilestoneMetric =
  | 'bestDaySteps' // most steps in a single day
  | 'bestDayKm'    // longest distance in a single day
  | 'totalSteps'   // all steps ever
  | 'goalStreak';  // longest run of days that met the daily goal

export type MilestoneUnit = 'steps' | 'km' | 'days';

export interface Milestone {
  id: string;           // never change an id after release
  label: string;
  metric: MilestoneMetric;
  target: number;
  unit: MilestoneUnit;
  points: number;       // XP rewarded
}

export const MILESTONES: Milestone[] = [
  // single-day steps
  { id: 'day5k',   label: '5,000 steps in a day',   metric: 'bestDaySteps', target: 5000,  unit: 'steps', points: 25 },
  { id: 'day10k',  label: '10,000 steps in a day',  metric: 'bestDaySteps', target: 10000, unit: 'steps', points: 100 },
  { id: 'day15k',  label: '15,000 steps in a day',  metric: 'bestDaySteps', target: 15000, unit: 'steps', points: 250 },
  { id: 'day20k',  label: '20,000 steps in a day',  metric: 'bestDaySteps', target: 20000, unit: 'steps', points: 400 },
  { id: 'day30k',  label: '30,000 steps in a day',  metric: 'bestDaySteps', target: 30000, unit: 'steps', points: 700 },
  { id: 'day50k',  label: '50,000 steps in a day',  metric: 'bestDaySteps', target: 50000, unit: 'steps', points: 1500 },

  // single-day distance
  { id: 'half',     label: 'Half marathon in a day', metric: 'bestDayKm', target: 21.0975, unit: 'km', points: 400 },
  { id: 'marathon', label: 'Marathon in a day',      metric: 'bestDayKm', target: 42.195,  unit: 'km', points: 800 },

  // lifetime steps
  { id: 'total100k', label: '100,000 total steps',   metric: 'totalSteps', target: 100000,  unit: 'steps', points: 200 },
  { id: 'total250k', label: '250,000 total steps',   metric: 'totalSteps', target: 250000,  unit: 'steps', points: 400 },
  { id: 'total500k', label: '500,000 total steps',   metric: 'totalSteps', target: 500000,  unit: 'steps', points: 800 },
  { id: 'total1m',   label: '1,000,000 total steps', metric: 'totalSteps', target: 1000000, unit: 'steps', points: 1500 },

  // consistency
  { id: 'streak7',  label: 'Hit your goal 7 days in a row',  metric: 'goalStreak', target: 7,  unit: 'days', points: 300 },
  { id: 'streak30', label: 'Hit your goal 30 days in a row', metric: 'goalStreak', target: 30, unit: 'days', points: 1000 },
];