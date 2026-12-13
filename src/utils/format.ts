import dayjs from "dayjs";


const KEY = 'YYYY-MM-DD';

export const formatNumber = (n: number) => Math.round(n).toLocaleString('en-US');

export const formatKm = (km: number) => km.toFixed(1)

export const toDateKey = (d: Date | string | dayjs.Dayjs  = new Date()) => 
  dayjs(d).format(KEY);

export const todayKey = () => toDateKey(new Date());

export const lastNDays = (n: number, end: Date | string  = new Date()) =>
  Array.from({ length: n}, (_, i) => 
    dayjs(end).subtract(n - 1 - i, 'day').format(KEY)
  );

export const daysOfMonth = (date: Date | string = new Date()) => {
  const start = dayjs(date).startOf('month');
  return Array.from({ length: start.daysInMonth() }, (_, i) =>
    start.add(i, 'day').format(KEY)
  )
}


export const formatLongDate = (key: string) => dayjs(key).format('ddd, MMM D');
export const formatShortDate = (key: string) => dayjs(key).format('ddd, MMM D');

export const formatWeekday = (key: string) => dayjs(key).format('ddd');


export const formatRange = (keys: string[]) => {
  if(!keys.length) return '';
  const first = dayjs(keys[0]);
  const last = dayjs(keys[keys.length - 1]);

  return `${first.format('MMM D')} - ${last.format('MMM D, YYYY')}`;
}

export const formatHour = (h: number) => {
  const suffix = h < 12 ? 'a' : 'p';
  const hour12 = h % 12 === 0 ? 12 : h % 12;

  return `${hour12}${suffix}`;
}