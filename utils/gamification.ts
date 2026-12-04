import { HabitLog } from '@/types';
import { addDays, isScheduled, todayStr } from './date';
import type { Frequency } from '@/types';

// Racha actual: cuenta hacia atrás desde hoy (o ayer si hoy aún no se marcó)
// considerando solo los días programados.
export const currentStreak = (
  habitId: string,
  logs: HabitLog[],
  frequency: Frequency
): number => {
  const done = new Set(logs.filter((l) => l.habit_id === habitId).map((l) => l.completed_date));
  let streak = 0;
  let cursor = todayStr();

  // Si hoy está programado pero no marcado, empezamos desde ayer.
  if (isScheduled(frequency, cursor) && !done.has(cursor)) {
    cursor = addDays(cursor, -1);
  }

  for (let i = 0; i < 3650; i++) {
    if (isScheduled(frequency, cursor)) {
      if (done.has(cursor)) streak++;
      else break;
    }
    cursor = addDays(cursor, -1);
  }
  return streak;
};

// Mejor racha histórica.
export const bestStreak = (
  habitId: string,
  logs: HabitLog[],
  frequency: Frequency
): number => {
  const dates = logs
    .filter((l) => l.habit_id === habitId)
    .map((l) => l.completed_date)
    .sort();
  let best = 0;
  let run = 0;
  let prev: string | null = null;
  for (const d of dates) {
    if (prev && isScheduled(frequency, d)) {
      // ¿hubo días programados sin marcar entre prev y d?
      let gap = addDays(prev, 1);
      let missed = false;
      while (gap < d) {
        if (isScheduled(frequency, gap)) { missed = true; break; }
        gap = addDays(gap, 1);
      }
      run = missed ? 1 : run + 1;
    } else {
      run = 1;
    }
    best = Math.max(best, run);
    prev = d;
  }
  return best;
};

// ---------- XP / Niveles ----------
export const XP_PER_HABIT = 10;
export const XP_PER_DAY_BONUS = 5;

// Nivel a partir de XP (curva simple: cada nivel cuesta 100 * nivel).
export const levelFromXp = (xp: number) => {
  let level = 1;
  let remaining = xp;
  let need = 100;
  while (remaining >= need) {
    remaining -= need;
    level++;
    need = 100 + (level - 1) * 50;
  }
  return { level, intoLevel: remaining, forNext: need };
};