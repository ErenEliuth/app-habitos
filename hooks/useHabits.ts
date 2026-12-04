import { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/utils/supabase';
import { useAuth } from '@/utils/auth';
import type { Habit, HabitLog } from '@/types';
import { todayStr } from '@/utils/date';
import { XP_PER_HABIT } from '@/utils/gamification';
import { evaluateAchievements } from '@/utils/achievements';

export function useHabits() {
  const { user, profile, updateProfile, refreshProfile } = useAuth();
  const [habits, setHabits] = useState<Habit[]>([]);
  const [logs, setLogs] = useState<HabitLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    if (!user) return;
    setLoading(true);
    setError(null);
    try {
      const { data: h, error: he } = await supabase
        .from('habits')
        .select('*')
        .eq('archived', false)
        .order('created_at', { ascending: true });
      if (he) throw he;

      // Crear hábito de bienvenida la primera vez
      if ((h?.length ?? 0) === 0) {
        const { data: created } = await supabase
          .from('habits')
          .insert({ user_id: user.id, title: 'Tomar Agua 💧', color: '#3B82F6', icon: 'water' })
          .select()
          .single();
        if (created) {
          setHabits([created as Habit]);
          await evaluateAchievements({ habits: [created as Habit], logs: [], xp: profile?.xp ?? 0 });
        }
      } else {
        setHabits(h as Habit[]);
      }

      const since = new Date(Date.now() - 400 * 86400000).toISOString().split('T')[0];
      const { data: l, error: le } = await supabase
        .from('habit_logs')
        .select('*')
        .gte('completed_date', since);
      if (le) throw le;
      setLogs((l as HabitLog[]) ?? []);
    } catch (e: any) {
      setError(e.message ?? 'No pudimos cargar tus hábitos');
    } finally {
      setLoading(false);
    }
  }, [user, profile?.xp]);

  useEffect(() => {
    load();
  }, [load]);

  const toggle = async (habitId: string) => {
    const today = todayStr();
    const existing = logs.find((l) => l.habit_id === habitId && l.completed_date === today);
    try {
      if (existing) {
        await supabase.from('habit_logs').delete().eq('id', existing.id);
        setLogs((prev) => prev.filter((l) => l.id !== existing.id));
      } else {
        const { data: inserted } = await supabase
          .from('habit_logs')
          .insert({ user_id: user!.id, habit_id: habitId, completed_date: today })
          .select()
          .single();
        if (inserted) setLogs((prev) => [...prev, inserted as HabitLog]);

        // XP + logros
        const newXp = (profile?.xp ?? 0) + XP_PER_HABIT;
        await updateProfile({ xp: newXp });
        const newLogs = inserted ? [...logs, inserted as HabitLog] : logs;
        const unlocked = await evaluateAchievements({
          habits,
          logs: newLogs,
          xp: newXp,
          justCompleted: { hour: new Date().getHours() },
        });
        return unlocked;
      }
    } catch (e: any) {
      setError(e.message ?? 'No se pudo actualizar');
    }
    return [];
  };

  const addHabit = async (partial: Partial<Habit> & { title: string }) => {
    const { data } = await supabase
      .from('habits')
      .insert({ user_id: user!.id, ...partial })
      .select()
      .single();
    if (data) {
      setHabits((prev) => [...prev, data as Habit]);
      await evaluateAchievements({ habits: [...habits, data as Habit], logs, xp: profile?.xp ?? 0 });
    }
    return data as Habit | null;
  };

  const updateHabit = async (id: string, patch: Partial<Habit>) => {
    await supabase.from('habits').update(patch).eq('id', id);
    setHabits((prev) => prev.map((h) => (h.id === id ? { ...h, ...patch } : h)));
  };

  const deleteHabit = async (id: string) => {
    await supabase.from('habits').delete().eq('id', id);
    setHabits((prev) => prev.filter((h) => h.id !== id));
    setLogs((prev) => prev.filter((l) => l.habit_id !== id));
  };

  const addLogAmount = async (habitId: string, amount: number) => {
    const today = todayStr();
    const existing = logs.find((l) => l.habit_id === habitId && l.completed_date === today);
    if (existing) {
      await supabase.from('habit_logs').update({ amount }).eq('id', existing.id);
      setLogs((prev) => prev.map((l) => (l.id === existing.id ? { ...l, amount } : l)));
    } else {
      const { data: inserted } = await supabase
        .from('habit_logs')
        .insert({ user_id: user!.id, habit_id: habitId, completed_date: today, amount })
        .select()
        .single();
      if (inserted) setLogs((prev) => [...prev, inserted as HabitLog]);
    }
  };

  return {
    habits,
    logs,
    loading,
    error,
    reload: load,
    refreshProfile,
    toggle,
    addHabit,
    updateHabit,
    deleteHabit,
    addLogAmount,
  };
}