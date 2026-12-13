export interface DayRecord {
  steps: number;
  hourly: number[];
  activeMinutes: number;
}

export type DaysMap = Record<string, DayRecord>;

export interface StepsState {
  dailyGoal: number;
  days: DaysMap;
}