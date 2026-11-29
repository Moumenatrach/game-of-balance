import type { ActivityKey } from '../store';

export type Seg = [start: number, end: number, kind: ActivityKey];

export const ACTIVITY: Record<ActivityKey, { label: string; color: string; short: string }> = {
  sleep: { label: 'Sleep', color: '#8469D4', short: 'SLP' },
  uni: { label: 'University', color: '#F5F2EC', short: 'UNI' },
  study: { label: 'Studying', color: '#8ED8AE', short: 'STD' },
  care: { label: 'Meals & personal care', color: '#C9B79C', short: 'CARE' },
  social: { label: 'Family & friends', color: '#FFAC76', short: 'SOC' },
  exercise: { label: 'Exercise & outdoors', color: '#F7D488', short: 'EXR' },
  gaming: { label: 'Gaming', color: '#E87BAE', short: 'GAME' },
};

/** Fictional, illustrative schedules. Not data from any study. */
export const PLAYERS = {
  A: {
    name: 'MAYA',
    role: 'THE BALANCED GAMER',
    traits: ['Finishes assignments first', 'Protects a regular bedtime', 'Plays to relax and have fun', 'Makes time for friends and family'],
    day: [
      [0, 7.5, 'sleep'],
      [7.5, 9, 'care'],
      [9, 14, 'uni'],
      [14, 15, 'care'],
      [15, 17.5, 'study'],
      [17.5, 18.5, 'exercise'],
      [18.5, 20.5, 'social'],
      [20.5, 22.5, 'gaming'],
      [22.5, 23.5, 'care'],
      [23.5, 24, 'sleep'],
    ] as Seg[],
  },
  B: {
    name: 'OMAR',
    role: 'THE EXCESSIVE GAMER',
    traits: ['Often postpones studying', 'Stays up late playing', 'Finds it hard to stop', 'Lets responsibilities slip'],
    day: [
      [0, 2, 'gaming'],
      [2, 8.5, 'sleep'],
      [8.5, 9.5, 'care'],
      [9.5, 14, 'uni'],
      [14, 15, 'care'],
      [15, 16.5, 'gaming'],
      [16.5, 17.5, 'study'],
      [17.5, 19, 'social'],
      [19, 24, 'gaming'],
    ] as Seg[],
  },
};

export function totals(day: Seg[]) {
  const t: Partial<Record<ActivityKey, number>> = {};
  day.forEach(([a, b, k]) => (t[k] = (t[k] ?? 0) + (b - a)));
  return t;
}

export const fmtH = (h: number) => {
  const sign = h < 0 ? '−' : '';
  const a = Math.abs(h);
  const hh = Math.floor(a);
  const mm = Math.round((a - hh) * 60);
  return `${sign}${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
};
