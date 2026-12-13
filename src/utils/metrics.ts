export const calcDistanceKm = (steps: number, stepLengthCm: number) => 
  (steps * stepLengthCm) / 100000 ;

export const calcKcal = (distanceKm: number, weightKg: number) => 
  Math.round(weightKg * distanceKm * 0.6);

export const calcCadence = (steps: number, activeMinutes: number) =>
  activeMinutes > 0 ? Math.round(steps / activeMinutes) : 0;

export const goalPercent = (steps: number, goal: number) => 
  goal > 0 ? Math.min(100, Math.round((steps / goal) * 100)) : 0;

export const stepsLeft = (steps: number, goal: number) =>
  Math.max(0, goal - steps);

export const sum = (values: number[]) => values.reduce((a,b) => a + b, 0);

export const average = (values: number[]) => 
  values.length ? Math.round(sum(values) / values.length) : 0;

export const percentChange = (current: number, previous: number) =>
  previous > 0 ? Math.round(((current - previous) / previous) * 100) : null;
