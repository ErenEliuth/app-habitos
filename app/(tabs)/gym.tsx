import React, { useState, useEffect, useCallback, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  Image,
} from 'react-native';
import { MaterialIcons, Ionicons } from '@expo/vector-icons';
import { supabase } from '@/utils/supabase';
import { useAuth } from '@/utils/auth';
import { useTheme } from '@/utils/theme';
import { GYM_DAYS, GYM_MACHINES, GYM_EXERCISES, GymDay, GymExercise } from '@/data/gymCatalog';
import { MACHINE_PHOTOS } from '@/data/machinePhotos';

type RoutineItem = {
  key: string;
  ex: GymExercise;
  sets: number;
  reps: number;
  targetWeight: string;
  completed: boolean;
  actualWeight: string;
  difficulty: string;
};

type Phase = 'setup' | 'plan' | 'routine';

const machineById = (id: string) => GYM_MACHINES.find((m) => m.id === id);

export default function GymScreen() {
  const { user } = useAuth();
  const { palette: colors } = useTheme();

  const [loading, setLoading] = useState(true);
  const [phase, setPhase] = useState<Phase>('setup');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [myMachines, setMyMachines] = useState<string[]>([]);
  const [saving, setSaving] = useState(false);

  const [day, setDay] = useState<GymDay>('piernas');
  const [routine, setRoutine] = useState<RoutineItem[]>([]);
  const [routineLoading, setRoutineLoading] = useState(false);
  const [regen, setRegen] = useState(0); // fuerza regenerar la rutina
  const [openGif, setOpenGif] = useState<string | null>(null); // GIF expandido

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
          const firstDay = GYM_DAYS.find((d) => known.some((id) => machineById(id)?.day === d.id));
          setDay((firstDay?.id as GymDay) ?? 'piernas');
          setPhase('plan');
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
    setCurrentIndex(0);
    setPhase('plan');
  };

  // ---------- Ejercicios disponibles por día (con las máquinas elegidas) ----------
  const ids = useMemo(() => new Set(myMachines), [myMachines]);

  const exercisesForDay = useCallback(
    (selectedDay: GymDay, all: boolean) => {
      const list = GYM_EXERCISES.filter((e) => {
        if (e.machine && !ids.has(e.machine)) return false;
        if (all) return true;
        return e.day === selectedDay;
      });
      // orden: compuestos primero, máximo 2 por máquina en cuerpo completo
      const sorted = [...list].sort((a, b) => Number(b.compound) - Number(a.compound));
      if (!all && selectedDay !== 'fullbody') return sorted;

      const count: Record<string, number> = {};
      return sorted.filter((e) => {
        const k = e.machine || 'free';
        count[k] = (count[k] || 0) + 1;
        return count[k] <= 2;
      });
    },
    [ids]
  );

  // Días con ejercicios disponibles (las tarjetas del plan)
  const planDays = useMemo(() => {
    return GYM_DAYS.map((d) => {
      const list = exercisesForDay(d.id as GymDay, d.id === 'fullbody');
      const machines = new Set(list.map((e) => e.machine).filter(Boolean) as string[]);
      return { ...d, count: list.length, machines: machines.size };
    }).filter((d) => d.count > 0);
  }, [exercisesForDay]);

  // ---------- Generación de la rutina de un día ----------
  const generateRoutine = useCallback(
    async (selectedDay: GymDay, machineIds: string[], shuffle: number) => {
      if (!user) return;
      setRoutineLoading(true);

      const target = selectedDay === 'cardio' ? 4 : 5;
      const candidates = exercisesForDay(selectedDay, selectedDay === 'fullbody');

      // barajado estable por regeneración: gira el orden de los compuestos
      let picks: GymExercise[];
      if (shuffle > 0 && candidates.length > target) {
        const offset = (shuffle * 3) % candidates.length;
        const rotated = candidates.slice(offset).concat(candidates.slice(0, offset));
        picks = rotated.slice(0, target);
      } else {
        picks = candidates.slice(0, target);
      }

      // relleno con peso corporal si faltan
      if (picks.length < target) {
        const free = GYM_EXERCISES.filter(
          (e) => !e.machine && e.day === selectedDay && !picks.some((p) => p.id === e.id)
        );
        picks = picks.concat(free.slice(0, target - picks.length));
      }

      // pesos sugeridos desde el progreso anterior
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
        return {
          key: `${p.id}-${i}-${shuffle}`,
          ex: p,
          sets: p.compound ? 4 : 3,
          reps: p.compound ? 10 : 12,
          targetWeight,
          completed: false,
          actualWeight: '',
          difficulty: '',
        };
      });

      setRoutine(items);
      setOpenGif(null);
      setRoutineLoading(false);
    },
    [user, exercisesForDay]
  );

  useEffect(() => {
    if (phase === 'routine' && !loading) {
      generateRoutine(day, myMachines, regen);
    }
  }, [phase, day, loading, regen]);

  const completeExercise = async (index: number, weight: string, diff: string) => {
    if (!user) return;
    const updated = [...routine];
    updated[index].completed = true;
    updated[index].actualWeight = weight;
    updated[index].difficulty = diff;
    setRoutine(updated); // check al instante, sin recargas

    const { error } = await supabase.from('gym_progress').insert({
      user_id: user.id,
      exercise_name: updated[index].ex.name,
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
  const currentPhoto = MACHINE_PHOTOS[current.id];

  // ---------- FASE SETUP: escaneo Tinder de máquinas ----------
  if (phase === 'setup') {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
        <View style={styles.header}>
          <Text style={[styles.title, { color: colors.text }]}>Smart Gym</Text>
          <Text style={[styles.subtitle, { color: colors.text + '80' }]}>
            Elige las máquinas de tu gimnasio 🔍
          </Text>
        </View>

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

            {currentPhoto ? (
              <Image source={{ uri: currentPhoto }} style={styles.machinePhoto} resizeMode="cover" />
            ) : (
              <MaterialIcons
                name={(current.icon as any) || 'fitness-center'}
                size={80}
                color={colors.accent}
                style={{ marginVertical: 20 }}
              />
            )}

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
      </SafeAreaView>
    );
  }

  // ---------- FASE PLAN: lista de rutinas por parte del cuerpo ----------
  if (phase === 'plan') {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
        <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>
          <View style={styles.planHeader}>
            <View style={{ flex: 1 }}>
              <Text style={[styles.title, { color: colors.text }]}>Plan</Text>
              <Text style={[styles.subtitle, { color: colors.text + '80' }]}>
                Tus rutinas · {myMachines.length} máquinas
              </Text>
            </View>
            <TouchableOpacity
              style={[styles.editBtn, { backgroundColor: colors.card, borderColor: colors.border }]}
              onPress={() => {
                setCurrentIndex(0);
                setPhase('setup');
              }}
            >
              <MaterialIcons name="edit" size={18} color={colors.accent} />
              <Text style={{ color: colors.accent, fontWeight: '600', marginLeft: 6 }}>Editar</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.planList}>
            {planDays.map((d) => {
              const photoId = GYM_EXERCISES.find(
                (e) => e.day === d.id && e.machine && MACHINE_PHOTOS[e.machine]
              )?.machine;
              const photo = photoId ? MACHINE_PHOTOS[photoId] : null;
              return (
                <TouchableOpacity
                  key={d.id}
                  style={[styles.planCard, { backgroundColor: colors.card, borderColor: colors.border }]}
                  onPress={() => {
                    setDay(d.id as GymDay);
                    setRegen(0);
                    setPhase('routine');
                  }}
                  activeOpacity={0.75}
                >
                  <View style={[styles.planIcon, { backgroundColor: colors.accent }]}>
                    <MaterialIcons name={d.icon as any} size={26} color="#fff" />
                  </View>

                  <View style={{ flex: 1 }}>
                    <Text style={[styles.planName, { color: colors.text }]}>{d.name}</Text>
                    <Text style={{ color: colors.text + '70', fontSize: 14, marginTop: 3 }}>
                      {d.count} ejercicios · {d.machines} {d.machines === 1 ? 'máquina' : 'máquinas'}
                    </Text>
                  </View>

                  {photo ? (
                    <Image source={{ uri: photo }} style={styles.planThumb} resizeMode="cover" />
                  ) : (
                    <MaterialIcons name={d.icon as any} size={34} color={colors.text + '40'} />
                  )}
                  <MaterialIcons name="chevron-right" size={26} color={colors.text + '50'} />
                </TouchableOpacity>
              );
            })}
          </View>

          {planDays.length === 0 && (
            <View style={styles.empty}>
              <MaterialIcons name="fitness-center" size={48} color={colors.text + '60'} />
              <Text style={{ color: colors.text, textAlign: 'center', marginTop: 12, lineHeight: 22 }}>
                {'No tienes máquinas seleccionadas.\nEscanea tu gimnasio para crear tus rutinas.'}
              </Text>
              <TouchableOpacity
                style={[styles.primaryBtn, { backgroundColor: colors.accent, marginTop: 20 }]}
                onPress={() => {
                  setCurrentIndex(0);
                  setPhase('setup');
                }}
              >
                <Text style={{ color: 'white', fontWeight: 'bold' }}>Elegir máquinas</Text>
              </TouchableOpacity>
            </View>
          )}

          <Text style={[styles.hint, { color: colors.text + '60' }]}>
            Toca una rutina para abrirla y registrar tu entrenamiento.
          </Text>
        </ScrollView>
      </SafeAreaView>
    );
  }

  // ---------- FASE ROUTINE: detalle de la rutina del día ----------
  const dayInfo = GYM_DAYS.find((d) => d.id === day);

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.routineHeader}>
        <TouchableOpacity
          style={[styles.backBtn, { backgroundColor: colors.card, borderColor: colors.border }]}
          onPress={() => setPhase('plan')}
        >
          <MaterialIcons name="arrow-back" size={22} color={colors.text} />
        </TouchableOpacity>
        <View style={{ flex: 1 }}>
          <Text style={[styles.routineTitle, { color: colors.text }]}>{dayInfo?.name}</Text>
          <Text style={{ color: colors.text + '70', fontSize: 14, marginTop: 2 }}>
            {routine.length} ejercicios · {myMachines.length} máquinas
          </Text>
        </View>
        <TouchableOpacity
          style={[styles.backBtn, { backgroundColor: colors.card, borderColor: colors.border }]}
          onPress={() => setRegen((r) => r + 1)}
        >
          <MaterialIcons name="refresh" size={20} color={colors.accent} />
        </TouchableOpacity>
      </View>

      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 40 }}>
        {routineLoading ? (
          <ActivityIndicator size="large" color={colors.accent} style={{ marginTop: 40 }} />
        ) : routine.length === 0 ? (
          <View style={styles.empty}>
            <MaterialIcons name="fitness-center" size={48} color={colors.text + '60'} />
            <Text style={{ color: colors.text, textAlign: 'center', marginTop: 12, lineHeight: 22 }}>
              {'No hay ejercicios para este día con tus máquinas.'}
            </Text>
            <TouchableOpacity
              style={[styles.primaryBtn, { backgroundColor: colors.accent, marginTop: 20 }]}
              onPress={() => {
                setCurrentIndex(0);
                setPhase('setup');
              }}
            >
              <Text style={{ color: 'white', fontWeight: 'bold' }}>Añadir máquinas</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <>
            {routine.map((item, i) => {
              const gifOpen = openGif === item.ex.gif && !!item.ex.gif;
              return (
                <View
                  key={item.key}
                  style={[styles.exerciseCard, { backgroundColor: colors.card, borderColor: colors.border }]}
                >
                  <View style={styles.exHeader}>
                    <View style={{ flex: 1, paddingRight: 8 }}>
                      <Text style={[styles.exName, { color: colors.text }]}>
                        {i + 1}. {item.ex.name}
                      </Text>
                      <Text style={{ color: colors.text + '60', fontSize: 13, marginTop: 2 }}>
                        {item.ex.target}
                      </Text>
                    </View>
                    {item.completed ? <Ionicons name="checkmark-circle" size={24} color="#10B981" /> : null}
                  </View>

                  {item.ex.gif ? (
                    gifOpen ? (
                      <View>
                        <Image
                          source={{ uri: item.ex.gif }}
                          style={styles.gif}
                          resizeMode="contain"
                          onError={() => setOpenGif(null)}
                        />
                        <TouchableOpacity onPress={() => setOpenGif(null)} style={{ alignSelf: 'center', padding: 6 }}>
                          <Text style={{ color: colors.text + '60', fontSize: 13 }}>Ocultar animación</Text>
                        </TouchableOpacity>
                      </View>
                    ) : (
                      <TouchableOpacity
                        style={[styles.gifBtn, { borderColor: colors.accent + '60' }]}
                        onPress={() => setOpenGif(item.ex.gif!)}
                      >
                        <MaterialIcons name="play-circle-outline" size={18} color={colors.accent} />
                        <Text style={{ color: colors.accent, fontSize: 13, fontWeight: '600', marginLeft: 6 }}>
                          Ver animación
                        </Text>
                      </TouchableOpacity>
                    )
                  ) : null}

                  <Text style={[styles.exDetails, { color: colors.text + '80' }]}>
                    Series: {item.sets} • Reps: {item.reps}
                  </Text>

                  {!item.completed ? (
                    <View style={styles.actionArea}>
                      <Text style={[styles.targetLabel, { color: colors.accent }]}>
                        Peso sugerido: {item.targetWeight}
                      </Text>

                      <View style={styles.finishRow}>
                        <TouchableOpacity
                          style={[styles.finishBtn, { backgroundColor: '#10B98120' }]}
                          onPress={() => completeExercise(i, item.targetWeight, 'Fácil')}
                        >
                          <Text style={[styles.finishBtnText, { color: '#10B981' }]}>
                            ¡Fácil! (subir después)
                          </Text>
                        </TouchableOpacity>
                      </View>
                      <View style={[styles.finishRow, { marginTop: 8 }]}>
                        <TouchableOpacity
                          style={[styles.finishBtn, { backgroundColor: colors.accent + '20' }]}
                          onPress={() => completeExercise(i, item.targetWeight, 'Normal')}
                        >
                          <Text style={[styles.finishBtnText, { color: colors.accent }]}>
                            Normal ({item.targetWeight})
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
                        Registrado: {item.actualWeight} ({item.difficulty})
                      </Text>
                    </View>
                  )}
                </View>
              );
            })}

            <TouchableOpacity
              style={[styles.primaryBtn, { backgroundColor: colors.accent, marginTop: 8 }]}
              onPress={() => setRegen((r) => r + 1)}
            >
              <Text style={{ color: 'white', fontWeight: 'bold' }}>Generar otra rutina</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.resetBtn, { backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border }]}
              onPress={() => {
                setCurrentIndex(0);
                setPhase('setup');
              }}
            >
              <Text style={{ color: colors.text, fontWeight: 'bold' }}>
                Cambiar mis máquinas ({myMachines.length})
              </Text>
            </TouchableOpacity>
          </>
        )}
      </ScrollView>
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
    padding: 28,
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
    zIndex: 2,
  },
  chip: {
    marginTop: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: '#00000010',
  },
  machinePhoto: {
    width: '100%',
    height: 170,
    borderRadius: 16,
    marginVertical: 16,
    backgroundColor: '#00000015',
  },
  cardTitle: { fontSize: 26, fontWeight: 'bold', marginTop: 4, marginBottom: 8, textAlign: 'center' },
  cardDesc: { fontSize: 16, textAlign: 'center', lineHeight: 24, marginBottom: 28 },
  swipeButtons: { flexDirection: 'row', gap: 30, justifyContent: 'center', width: '100%' },
  btn: { width: 80, height: 80, borderRadius: 40, alignItems: 'center', justifyContent: 'center', borderWidth: 2 },
  btnNo: { borderColor: '#EF4444', backgroundColor: '#EF444415' },
  btnYes: { borderColor: '#10B981', backgroundColor: '#10B98115' },
  skipBtn: { marginTop: 24, paddingVertical: 8, paddingHorizontal: 16 },

  // Plan (lista de rutinas)
  planHeader: { flexDirection: 'row', alignItems: 'center', padding: 24, paddingTop: 40 },
  editBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 12,
    borderWidth: 1,
  },
  planList: { paddingHorizontal: 24, gap: 14 },
  planCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 20,
    borderWidth: 1,
    gap: 14,
  },
  planIcon: { width: 52, height: 52, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  planName: { fontSize: 20, fontWeight: 'bold' },
  planThumb: { width: 56, height: 56, borderRadius: 12, backgroundColor: '#00000015' },
  hint: { textAlign: 'center', marginTop: 22, paddingHorizontal: 32, fontSize: 14, lineHeight: 20 },

  // Rutina
  routineHeader: { flexDirection: 'row', alignItems: 'center', padding: 24, paddingTop: 40, gap: 14 },
  routineTitle: { fontSize: 28, fontWeight: 'bold' },
  backBtn: {
    width: 42,
    height: 42,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
  exerciseCard: { padding: 18, borderRadius: 18, marginBottom: 14, borderWidth: 1 },
  exHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  exName: { fontSize: 18, fontWeight: 'bold' },
  exDetails: { fontSize: 14, marginTop: 12, marginBottom: 14 },
  gifBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderRadius: 12,
    paddingVertical: 9,
    marginTop: 12,
  },
  gif: { width: '100%', height: 190, marginTop: 12, borderRadius: 12, backgroundColor: '#00000015' },
  actionArea: { marginTop: 4 },
  targetLabel: { fontSize: 15, fontWeight: '600', marginBottom: 12 },
  finishRow: { flexDirection: 'row', gap: 12 },
  finishBtn: { flex: 1, padding: 14, borderRadius: 12, alignItems: 'center' },
  finishBtnText: { fontWeight: 'bold', fontSize: 13, textAlign: 'center' },
  completedBadge: { marginTop: 12, padding: 12, borderRadius: 8, alignItems: 'center' },
  resetBtn: { padding: 18, borderRadius: 16, alignItems: 'center', marginTop: 14 },
  primaryBtn: { padding: 18, borderRadius: 16, alignItems: 'center', marginTop: 14 },
  empty: { alignItems: 'center', paddingTop: 40, paddingHorizontal: 16 },
});
