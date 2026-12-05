import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView, ActivityIndicator } from 'react-native';
import { MaterialIcons, Ionicons } from '@expo/vector-icons';
import { supabase } from '@/utils/supabase';
import { useAuth } from '@/utils/auth';
import { useTheme } from '@/utils/theme';
import { GYM_DAYS, GYM_MACHINES, GYM_EXERCISES, GymDay } from '@/data/gymCatalog';

type RoutineItem = {
  key: string;
  name: string;
  target: string;
  sets: number;
  reps: number;
  targetWeight: string;
  completed: boolean;
  actualWeight: string;
  difficulty: string;
};

const machineById = (id: string) => GYM_MACHINES.find((m) => m.id === id);

export default function GymScreen() {
  const { user } = useAuth();
  const { palette: colors } = useTheme();

  const [loading, setLoading] = useState(true);
  const [phase, setPhase] = useState<'setup' | 'routine'>('setup');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [myMachines, setMyMachines] = useState<string[]>([]);
  const [saving, setSaving] = useState(false);

  const [day, setDay] = useState<GymDay>('piernas');
  const [routine, setRoutine] = useState<RoutineItem[]>([]);
  const [routineLoading, setRoutineLoading] = useState(false);

  // ---------- Carga de máquinas guardadas ----------
  useEffect(() => {
    let alive = true;
    (async () => {
      if (!user) return;
      const { data, error } = await supabase
        .from('gym_machines')
        .select('machine_name')
        .eq('user_id', user.id);
      if (!alive) return;
      if (!error && data) {
        const known = data.map((r) => r.machine_name).filter((n) => !!machineById(n));
        if (known.length > 0) {
          setMyMachines(known);
          setPhase('routine');
          const firstDay = GYM_DAYS.find((d) =>
            known.some((id) => machineById(id)?.day === d.id)
          );
          setDay((firstDay?.id as GymDay) ?? 'piernas');
        }
      }
      setLoading(false);
    })();
    return () => {
      alive = false;
    };
  }, [user]);

  // ---------- Selección tipo Tinder ----------
  const saveMachines = useCallback(
    async (ids: string[]) => {
      if (!user) return;
      setSaving(true);
      // Reemplazo completo: borro lo anterior y guardo la nueva selección
      const del = await supabase.from('gym_machines').delete().eq('user_id', user.id);
      if (!del.error && ids.length > 0) {
        await supabase.from('gym_machines').upsert(
          ids.map((id) => ({ user_id: user.id, machine_name: id, is_available: true }))
        );
      }
      setSaving(false);
    },
    [user]
  );

  const answer = (hasMachine: boolean) => {
    const machine = GYM_MACHINES[currentIndex];
    const next = hasMachine ? [...myMachines, machine.id] : myMachines;
    if (hasMachine) setMyMachines(next);

    if (currentIndex < GYM_MACHINES.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      finishSetup(next);
    }
  };

  const finishSetup = async (ids: string[]) => {
    await saveMachines(ids);
    const firstDay = GYM_DAYS.find((d) => ids.some((id) => machineById(id)?.day === d.id));
    setDay((firstDay?.id as GymDay) ?? 'piernas');
    setPhase('routine');
    setCurrentIndex(0);
  };

  // ---------- Generación de rutina por día ----------
  const generateRoutine = useCallback(
    async (selectedDay: GymDay, machines: string[]) => {
      if (!user) return;
      setRoutineLoading(true);

      const ids = new Set(machines);
      const isFull = selectedDay === 'fullbody';

      // 1) Ejercicios de máquina del día (o de todos los días si es cuerpo completo)
      let machineEx = GYM_EXERCISES.filter((e) => {
        if (!e.machine || !ids.has(e.machine)) return false;
        if (isFull) return true;
        return machineById(e.machine)?.day === selectedDay;
      });

      // Cuerpo completo: como máximo 2 por máquina para variar
      if (isFull) {
        const count: Record<string, number> = {};
        machineEx = machineEx
          .sort((a, b) => Number(b.compound) - Number(a.compound))
          .filter((e) => {
            count[e.machine!] = (count[e.machine!] || 0) + 1;
            return count[e.machine!] <= 2;
          });
      } else {
        machineEx = machineEx.sort((a, b) => Number(b.compound) - Number(a.compound));
      }

      const target = selectedDay === 'cardio' ? 4 : 5;
      let picks = machineEx.slice(0, target);

      // 2) Relleno con peso corporal del día
      if (picks.length < target) {
        const free = GYM_EXERCISES.filter(
          (e) => !e.machine && e.day === selectedDay && !picks.some((p) => p.id === e.id)
        );
        picks = picks.concat(free.slice(0, target - picks.length));
      }

      // 3) Último recurso: peso corporal de otros días (evita pantalla vacía)
      if (picks.length < 3) {
        const free = GYM_EXERCISES.filter(
          (e) => !e.machine && !picks.some((p) => p.id === e.id)
        ).sort((a, b) => Number(b.compound) - Number(a.compound));
        picks = picks.concat(free.slice(0, 3 - picks.length));
      }

      // 4) Pesos sugeridos desde el progreso anterior
      const names = picks.map((p) => p.name);
      const lastBy: Record<string, { actual_weight?: string | null; difficulty?: string | null }> = {};
      if (names.length > 0) {
        const { data } = await supabase
          .from('gym_progress')
          .select('exercise_name, actual_weight, difficulty')
          .eq('user_id', user.id)
          .in('exercise_name', names)
          .order('created_at', { ascending: false });
        if (data) {
          for (const row of data) {
            if (!lastBy[row.exercise_name]) lastBy[row.exercise_name] = row;
          }
        }
      }

      const items: RoutineItem[] = picks.map((p, i) => {
        const last = lastBy[p.name];
        const base = parseInt(String(last?.actual_weight ?? ''), 10);
        let targetWeight = last?.actual_weight || '40kg';
        if (last && last.difficulty === 'Fácil' && !Number.isNaN(base)) {
          targetWeight = `${base + 5}kg`;
        }
        const compound = p.compound;
        return {
          key: `${p.id}-${i}`,
          name: p.name,
          target: p.target,
          sets: compound ? 4 : 3,
          reps: compound ? 10 : 12,
          targetWeight,
          completed: false,
          actualWeight: '',
          difficulty: '',
        };
      });

      setRoutine(items);
      setRoutineLoading(false);
    },
    [user]
  );

  // Regenera cuando cambia el día o al entrar en la fase de rutina
  useEffect(() => {
    if (phase === 'routine' && !loading) {
      generateRoutine(day, myMachines);
    }
  }, [phase, day, loading]);

  const completeExercise = async (index: number, weight: string, diff: string) => {
    if (!user) return;
    const updated = [...routine];
    updated[index].completed = true;
    updated[index].actualWeight = weight;
    updated[index].difficulty = diff;
    setRoutine(updated); // check al instante, sin recargas

    const { error } = await supabase.from('gym_progress').insert({
      user_id: user.id,
      exercise_name: updated[index].name,
      actual_weight: weight,
      difficulty: diff,
    });
    if (error) console.warn('Error guardando progreso:', error.message);
  };

  if (loading) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: colors.background, justifyContent: 'center' }]}>
        <ActivityIndicator size="large" color={colors.accent} />
      </SafeAreaView>
    );
  }

  const current = GYM_MACHINES[currentIndex];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>Smart Gym</Text>
        <Text style={[styles.subtitle, { color: colors.text + '80' }]}>
          {phase === 'setup'
            ? 'Elige las máquinas de tu gimnasio 🔍'
            : `${myMachines.length} máquinas · ${GYM_DAYS.find((d) => d.id === day)?.name ?? ''} 💪`}
        </Text>
      </View>

      {phase === 'setup' ? (
        <View style={styles.cardContainer}>
          <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <View style={styles.progress}>
              <Text style={{ color: colors.text }}>
                {currentIndex + 1} / {GYM_MACHINES.length}
              </Text>
            </View>
            <View style={styles.chip}>
              <Text style={{ color: colors.accent, fontWeight: '600' }}>
                {current.group} · {GYM_DAYS.find((d) => d.id === current.day)?.name}
              </Text>
            </View>
            <MaterialIcons
              name={(current.icon as any) || 'fitness-center'}
              size={80}
              color={colors.accent}
              style={{ marginVertical: 20 }}
            />
            <Text style={[styles.cardTitle, { color: colors.text }]}>{current.name}</Text>
            <Text style={[styles.cardDesc, { color: colors.text + '80' }]}>
              ¿Tu gimnasio tiene esta máquina?
            </Text>

            <View style={styles.swipeButtons}>
              <TouchableOpacity style={[styles.btn, styles.btnNo]} onPress={() => answer(false)}>
                <MaterialIcons name="close" size={36} color="#EF4444" />
              </TouchableOpacity>
              <TouchableOpacity style={[styles.btn, styles.btnYes]} onPress={() => answer(true)}>
                <MaterialIcons name="check" size={36} color="#10B981" />
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              style={styles.skipBtn}
              onPress={() => finishSetup(myMachines)}
              disabled={saving}
            >
              <Text style={{ color: colors.text + '80' }}>
                {saving ? 'Guardando…' : `Terminar (${myMachines.length} elegidas)`}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      ) : (
        <ScrollView style={styles.routineContainer} contentContainerStyle={{ paddingBottom: 40 }}>
          {/* Días de entrenamiento */}
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 16 }}>
            <View style={{ flexDirection: 'row', gap: 8 }}>
              {GYM_DAYS.map((d) => {
                const active = d.id === day;
                return (
                  <TouchableOpacity
                    key={d.id}
                    style={[
                      styles.dayChip,
                      {
                        backgroundColor: active ? colors.accent : colors.card,
                        borderColor: active ? colors.accent : colors.border,
                      },
                    ]}
                    onPress={() => setDay(d.id as GymDay)}
                  >
                    <Text style={{ color: active ? '#fff' : colors.text, fontWeight: '600' }}>
                      {d.name}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </ScrollView>

          {routineLoading ? (
            <ActivityIndicator size="large" color={colors.accent} style={{ marginTop: 40 }} />
          ) : routine.length === 0 ? (
            <View style={styles.empty}>
              <MaterialIcons name="fitness-center" size={48} color={colors.text + '60'} />
              <Text style={{ color: colors.text, textAlign: 'center', marginTop: 12, lineHeight: 22 }}>
                {'No tienes máquinas para este día.\nAñade algunas para generar la rutina.'}
              </Text>
              <TouchableOpacity
                style={[styles.resetBtn, { backgroundColor: colors.accent, marginTop: 20, marginBottom: 0 }]}
                onPress={() => {
                  setPhase('setup');
                  setCurrentIndex(0);
                }}
              >
                <Text style={{ color: 'white', fontWeight: 'bold' }}>Elegir máquinas</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <>
              {routine.map((ex, i) => (
                <View
                  key={ex.key}
                  style={[styles.exerciseCard, { backgroundColor: colors.card, borderColor: colors.border, borderWidth: 1 }]}
                >
                  <View style={styles.exHeader}>
                    <View style={{ flex: 1, paddingRight: 8 }}>
                      <Text style={[styles.exName, { color: colors.text }]}>
                        {i + 1}. {ex.name}
                      </Text>
                      <Text style={{ color: colors.text + '60', fontSize: 13, marginTop: 2 }}>
                        {ex.target}
                      </Text>
                    </View>
                    {ex.completed ? <Ionicons name="checkmark-circle" size={24} color="#10B981" /> : null}
                  </View>

                  <Text style={[styles.exDetails, { color: colors.text + '80' }]}>
                    Series: {ex.sets} • Reps: {ex.reps}
                  </Text>

                  {!ex.completed ? (
                    <View style={styles.actionArea}>
                      <Text style={[styles.targetLabel, { color: colors.accent }]}>
                        Peso sugerido: {ex.targetWeight}
                      </Text>

                      <View style={styles.finishRow}>
                        <TouchableOpacity
                          style={[styles.finishBtn, { backgroundColor: '#10B98120' }]}
                          onPress={() => completeExercise(i, ex.targetWeight, 'Fácil')}
                        >
                          <Text style={[styles.finishBtnText, { color: '#10B981' }]}>
                            ¡Fácil! (subir después)
                          </Text>
                        </TouchableOpacity>
                      </View>
                      <View style={[styles.finishRow, { marginTop: 8 }]}>
                        <TouchableOpacity
                          style={[styles.finishBtn, { backgroundColor: colors.accent + '20' }]}
                          onPress={() => completeExercise(i, ex.targetWeight, 'Normal')}
                        >
                          <Text style={[styles.finishBtnText, { color: colors.accent }]}>
                            Normal ({ex.targetWeight})
                          </Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                          style={[styles.finishBtn, { backgroundColor: '#EF444420' }]}
                          onPress={() => completeExercise(i, 'Menos peso', 'Difícil')}
                        >
                          <Text style={[styles.finishBtnText, { color: '#EF4444' }]}>
                            Me costó / menos peso
                          </Text>
                        </TouchableOpacity>
                      </View>
                    </View>
                  ) : (
                    <View style={[styles.completedBadge, { backgroundColor: '#10B98120' }]}>
                      <Text style={{ color: '#10B981', fontWeight: 'bold', textAlign: 'center' }}>
                        Registrado: {ex.actualWeight} ({ex.difficulty})
                      </Text>
                    </View>
                  )}
                </View>
              ))}

              <TouchableOpacity
                style={[styles.resetBtn, { backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border }]}
                onPress={() => {
                  setPhase('setup');
                  setCurrentIndex(0);
                }}
              >
                <Text style={{ color: colors.text, fontWeight: 'bold' }}>
                  Cambiar mis máquinas ({myMachines.length})
                </Text>
              </TouchableOpacity>
            </>
          )}
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { padding: 24, paddingTop: 40 },
  title: { fontSize: 32, fontWeight: 'bold' },
  subtitle: { fontSize: 16, marginTop: 8 },
  cardContainer: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  card: {
    width: '100%',
    padding: 32,
    borderRadius: 24,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 8,
  },
  progress: {
    position: 'absolute',
    top: 16,
    right: 16,
    backgroundColor: '#00000030',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  chip: {
    marginTop: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: '#00000010',
  },
  cardTitle: { fontSize: 26, fontWeight: 'bold', marginTop: 12, marginBottom: 12, textAlign: 'center' },
  cardDesc: { fontSize: 16, textAlign: 'center', lineHeight: 24, marginBottom: 32 },
  swipeButtons: { flexDirection: 'row', gap: 30, justifyContent: 'center', width: '100%' },
  btn: { width: 80, height: 80, borderRadius: 40, alignItems: 'center', justifyContent: 'center', borderWidth: 2 },
  btnNo: { borderColor: '#EF4444', backgroundColor: '#EF444415' },
  btnYes: { borderColor: '#10B981', backgroundColor: '#10B98115' },
  skipBtn: { marginTop: 24, paddingVertical: 8, paddingHorizontal: 16 },
  routineContainer: { flex: 1, paddingHorizontal: 24 },
  dayChip: { paddingHorizontal: 16, paddingVertical: 10, borderRadius: 999, borderWidth: 1 },
  exerciseCard: { padding: 20, borderRadius: 16, marginBottom: 16 },
  exHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  exName: { fontSize: 18, fontWeight: 'bold' },
  exDetails: { fontSize: 14, marginTop: 8, marginBottom: 16 },
  actionArea: { marginTop: 8 },
  targetLabel: { fontSize: 16, fontWeight: '600', marginBottom: 12 },
  finishRow: { flexDirection: 'row', gap: 12 },
  finishBtn: { flex: 1, padding: 16, borderRadius: 12, alignItems: 'center' },
  finishBtnText: { fontWeight: 'bold', fontSize: 14, textAlign: 'center' },
  completedBadge: { marginTop: 12, padding: 12, borderRadius: 8, alignItems: 'center' },
  resetBtn: { padding: 18, borderRadius: 16, alignItems: 'center', marginTop: 20 },
  empty: { alignItems: 'center', paddingTop: 40, paddingHorizontal: 16 },
});
