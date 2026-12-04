import { supabase } from './supabase';
import { currentStreak } from './gamification';
import { levelFromXp } from './gamification';
import { Habit, HabitLog } from '@/types';

// Desbloquea un logro si no existe ya. Devuelve true si es nuevo.
export async function unlock(code: string): Promise<boolean> {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return false;
  const { error } = await supabase
    .from('achievements')
    .insert({ user_id: user.id, code });
  return !error;
}

// Evalúa logros posibles tras una acción y desbloquea los que correspondan.
export async function evaluateAchievements(params: {
  habits: Habit[];
  logs: HabitLog[];
  xp: number;
  justCompleted?: { hour: number };
}): Promise<string[]> {
  const unlocked: string[] = [];
  const { habits, logs, xp, justCompleted } = params;

  const tryUnlock = async (code: string, cond: boolean) => {
    if (cond && (await unlock(code))) unlocked.push(code);
  };

  await tryUnlock('first_habit', habits.length > 0);
  await tryUnlock('first_check', logs.length > 0);
  await tryUnlock('checks_50', logs.length >= 50);
  await tryUnlock('checks_200', logs.length >= 200);

  const maxStreak = habits.reduce(
    (m, h) => Math.max(m, currentStreak(h.id, logs, h.frequency)),
    0
  );
  await tryUnlock('streak_3', maxStreak >= 3);
  await tryUnlock('streak_7', maxStreak >= 7);
  await tryUnlock('streak_30', maxStreak >= 30);
  await tryUnlock('streak_100', maxStreak >= 100);

  await tryUnlock('level_5', levelFromXp(xp).level >= 5);
  await tryUnlock('early_bird', !!justCompleted && justCompleted.hour < 8);

  return unlocked;
}