import { useState, useEffect, useCallback, useRef } from 'react';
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

  // Referencias para no disparar recargas cuando cambia el perfil (XP, etc.)
  const profileRef = useRef(profile);
  profileRef.current = profile;
  const loadedRef = useRef(false);

  const load = useCallback(async (opts?: { silent?: boolean }) => {
    if (!user) {
      setLoading(false);
      return;
    }
    // Solo la primera vez se muestra el indicador de carga; después se refresca en segundo plano
    // para que marcar un hábito no "recargue" la pantalla entera.
    if (opts?.silent) setError(null);
    else setLoading(true);
    try {
      const { data: h, error: he } = await supabase
        .from('habits')
        .select('*')
        .eq('archived', false)
        .order('created_at', { ascending: true });
      if (he) throw he;

      // Crear elementos de bienvenida la primera vez (para no arrancar vacío)
      if ((h?.length ?? 0) === 0) {
        const welcome = [
          {
            user_id: user.id, title: 'Trabajo', item_type: 'event', start_time: '09:00',
            duration_min: 120, category: 'Trabajo', color: '#3B82F6', icon: 'briefcase',
          },
          {
            user_id: user.id, title: 'Estudio', item_type: 'event', start_time: '16:00',
            duration_min: 90, category: 'Estudio', color: '#8B5CF6', icon: 'school',
          },
          {
            user_id: user.id, title: 'Tomar Agua 💧', item_type: 'habit', start_time: null,
            duration_min: null, category: 'Salud', color: '#10B981', icon: 'water',
            goal: 8, goal_unit: 'vasos',
          },
          {
            user_id: user.id, title: 'Leer 10 minutos', item_type: 'habit', start_time: '21:30',
            duration_min: 15, category: 'Personal', color: '#F59E0B', icon: 'book',
          },
        ];
        const { data: created, error: seedError } = await supabase
          .from('habits')
          .insert(welcome)
          .select();
        if (seedError) {
          // Si schema_v2.sql no está ejecutado, no se rompe la app:
          // se avisa y se crea al menos el hábito básico.
          console.warn('Seed de bienvenida falló (¿schema_v2.sql ejecutado?):', seedError.message);
          const { data: fallback } = await supabase
            .from('habits')
            .insert({ user_id: user.id, title: 'Tomar Agua 💧', color: '#3B82F6', icon: 'water' })
            .select()
            .single();
          if (fallback) setHabits([fallback as Habit]);
        } else {
          setHabits((created as Habit[]) ?? []);
          await evaluateAchievements({ habits: (created as Habit[]) ?? [], logs: [], xp: profileRef.current?.xp ?? 0 });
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
      loadedRef.current = true;
    }
    // NOTA: solo depende de `user`. Antes dependía de `profile?.xp`, y como marcar un hábito
    // sube el XP, se volvía a ejecutar `load()` con `setLoading(true)` -> pantalla negra + recarga.
  }, [user]);

  useEffect(() => {
    if (loadedRef.current) load({ silent: true });
    else load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [load]);

  const toggle = async (habitId: string, date: string = todayStr()) => {
    const existing = logs.find((l) => l.habit_id === habitId && l.completed_date === date);
    try {
      if (existing) {
        await supabase.from('habit_logs').delete().eq('id', existing.id);
        setLogs((prev) => prev.filter((l) => l.id !== existing.id));
      } else {
        // Insert y retorno de la fila en una sola petición (antes eran dos: se veía lento)
        const { data: row, error } = await supabase
          .from('habit_logs')
          .insert({ user_id: user!.id, habit_id: habitId, completed_date: date })
          .select()
          .single();
        if (error) throw error;
        if (row) setLogs((prev) => [...prev, row as HabitLog]);

        // XP + logros (solo al marcar el día de hoy)
        if (date === todayStr()) {
          const newXp = (profile?.xp ?? 0) + XP_PER_HABIT;
          await updateProfile({ xp: newXp });
          const newLogs = row ? [...logs, row as HabitLog] : logs;
          return await evaluateAchievements({
            habits,
            logs: newLogs,
            xp: newXp,
            justCompleted: { hour: new Date().getHours() },
          });
        }
      }
    } catch (e: any) {
      setError(e.message ?? 'No se pudo actualizar');
    }
    return [];
  };

  const addHabit = async (partial: Partial<Habit> & { title: string }) => {
    setError(null);
    const { data, error: insertError } = await supabase
      .from('habits')
      .insert({ user_id: user!.id, ...partial })
      .select()
      .single();
    if (insertError) {
      setError(
        'No se pudo guardar: ' +
          (insertError.message?.includes('schema')
            ? 'ejecuta supabase/schema_v2.sql en Supabase.'
            : insertError.message)
      );
      return null;
    }
    if (data) {
      setHabits((prev) => [...prev, data as Habit]);
      await evaluateAchievements({ habits: [...habits, data as Habit], logs, xp: profile?.xp ?? 0 });
    }
    return data as Habit | null;
  };

  const updateHabit = async (id: string, patch: Partial<Habit>) => {
    setError(null);
    const { error: updateError } = await supabase.from('habits').update(patch).eq('id', id);
    if (updateError) {
      setError('No se pudo actualizar: ' + updateError.message);
      return false;
    }
    setHabits((prev) => prev.map((h) => (h.id === id ? { ...h, ...patch } : h)));
    return true;
  };

  const deleteHabit = async (id: string) => {
    setError(null);
    const { error: deleteError } = await supabase.from('habits').delete().eq('id', id);
    if (deleteError) {
      setError('No se pudo eliminar: ' + deleteError.message);
      return false;
    }
    setHabits((prev) => prev.filter((h) => h.id !== id));
    setLogs((prev) => prev.filter((l) => l.habit_id !== id));
    return true;
  };

  const addLogAmount = async (habitId: string, amount: number, date: string = todayStr()) => {
    const existing = logs.find((l) => l.habit_id === habitId && l.completed_date === date);
    if (existing) {
      const { error: upError } = await supabase.from('habit_logs').update({ amount }).eq('id', existing.id);
      if (upError) return setError('No se pudo actualizar: ' + upError.message);
      setLogs((prev) => prev.map((l) => (l.id === existing.id ? { ...l, amount } : l)));
    } else {
      const { data: inserted, error: insError } = await supabase
        .from('habit_logs')
        .insert({ user_id: user!.id, habit_id: habitId, completed_date: date, amount })
        .select()
        .single();
      if (insError) return setError('No se pudo guardar: ' + insError.message);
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