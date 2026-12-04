import React, { useState } from 'react';
import {
  View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView,
  ActivityIndicator, Modal, TextInput, FlatList,
} from 'react-native';
import { MaterialIcons, Ionicons } from '@expo/vector-icons';
import { useHabits } from '@/hooks/useHabits';
import { useTheme, ACCENTS, AccentName } from '@/utils/theme';
import { currentStreak } from '@/utils/gamification';
import { todayStr, isScheduled } from '@/utils/date';
import { MessageBanner, EmptyState, PrimaryButton } from '@/components/ui';
import type { Habit, Frequency } from '@/types';

const ICONS = ['flash', 'water', 'book', 'run', 'moon', 'nutrition', 'fitness', 'musical-notes'];
const DAYS = ['D', 'L', 'M', 'M', 'J', 'V', 'S'];

export default function HabitsScreen() {
  const { palette } = useTheme();
  const { habits, logs, loading, error, toggle, addHabit, updateHabit, deleteHabit, addLogAmount } = useHabits();
  const [unlockedToast, setUnlockedToast] = useState<string | null>(null);
  const [editorOpen, setEditorOpen] = useState(false);
  const [editing, setEditing] = useState<Habit | null>(null);

  const today = todayStr();
  const doneToday = (id: string) => logs.some((l) => l.habit_id === id && l.completed_date === today);

  const handleToggle = async (id: string) => {
    const unlocked = await toggle(id);
    if (unlocked && unlocked.length) setUnlockedToast(unlocked[0]);
  };

  const openNew = () => { setEditing(null); setEditorOpen(true); };
  const openEdit = (h: Habit) => { setEditing(h); setEditorOpen(true); };

  if (loading) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: palette.background, justifyContent: 'center' }]}>
        <ActivityIndicator size="large" color={palette.accent} />
      </SafeAreaView>
    );
  }

  const build = habits.filter((h) => h.kind === 'build');
  const completedCount = build.filter((h) => doneToday(h.id)).length;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: palette.background }]}>
      <View style={styles.header}>
        <View>
          <Text style={[styles.title, { color: palette.text }]}>Mis Hábitos</Text>
          <Text style={[styles.subtitle, { color: palette.textAlt }]}>
            {completedCount}/{build.length} completados hoy
          </Text>
        </View>
        <TouchableOpacity onPress={openNew} style={[styles.addBtn, { backgroundColor: palette.accent }]}>
          <Ionicons name="add" size={28} color="#fff" />
        </TouchableOpacity>
      </View>

      {unlockedToast && (
        <MessageBanner message={`🏆 ¡Logro desbloqueado: ${unlockedToast}!`} type="success" />
      )}
      {error && <MessageBanner message={error} type="error" />}

      <ScrollView style={styles.content} contentContainerStyle={{ paddingBottom: 40 }}>
        {build.length === 0 ? (
          <EmptyState title="Sin hábitos aún" subtitle="Toca el + para crear tu primer hábito" />
        ) : (
          build.map((habit) => {
            const done = doneToday(habit.id);
            const streak = currentStreak(habit.id, logs, habit.frequency);
            const scheduled = isScheduled(habit.frequency, today);
            const todayLog = logs.find((l) => l.habit_id === habit.id && l.completed_date === today);
            const hasGoal = habit.goal != null;
            const progress = hasGoal ? Math.min(1, (todayLog?.amount ?? 0) / (habit.goal || 1)) : done ? 1 : 0;

            return (
              <View key={habit.id} style={[styles.card, { backgroundColor: palette.card, borderColor: palette.border }]}>
                <View style={styles.row}>
                  <View style={[styles.iconWrap, { backgroundColor: habit.color + '20' }]}>
                    <Ionicons name={(habit.icon as any) || 'flash'} size={24} color={habit.color} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={[styles.habitTitle, { color: palette.text }]}>{habit.title}</Text>
                    <Text style={[styles.habitStreak, { color: palette.textAlt }]}>
                      {streak > 0 ? `🔥 ${streak} día${streak > 1 ? 's' : ''}` : scheduled ? 'Pendiente hoy' : 'Descanso hoy'}
                      {hasGoal ? ` • ${todayLog?.amount ?? 0}/${habit.goal} ${habit.goal_unit ?? ''}` : ''}
                    </Text>
                  </View>
                  <TouchableOpacity onPress={() => openEdit(habit)} style={styles.editBtn}>
                    <Ionicons name="ellipsis-horizontal" size={20} color={palette.textAlt} />
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[
                      styles.checkBtn,
                      {
                        backgroundColor: done ? palette.accent : 'transparent',
                        borderColor: done ? palette.accent : palette.border,
                      },
                    ]}
                    onPress={() => handleToggle(habit.id)}
                  >
                    <MaterialIcons name="done" size={24} color={done ? '#fff' : palette.border} />
                  </TouchableOpacity>
                </View>

                {hasGoal && (
                  <View style={styles.goalRow}>
                    <View style={[styles.barBg, { backgroundColor: palette.input }]}>
                      <View style={[styles.barFill, { width: `${progress * 100}%`, backgroundColor: habit.color }]} />
                    </View>
                    <TouchableOpacity
                      style={[styles.plusBtn, { backgroundColor: habit.color + '20' }]}
                      onPress={() => addLogAmount(habit.id, (todayLog?.amount ?? 0) + 1)}
                    >
                      <Ionicons name="add" size={16} color={habit.color} />
                      <Text style={{ color: habit.color, fontWeight: '600' }}>1 {habit.goal_unit ?? ''}</Text>
                    </TouchableOpacity>
                  </View>
                )}
              </View>
            );
          })
        )}
      </ScrollView>

      <HabitEditor
        visible={editorOpen}
        editing={editing}
        habits={habits}
        palette={palette}
        onClose={() => setEditorOpen(false)}
        onSave={async (data) => {
          if (editing) await updateHabit(editing.id, data);
          else await addHabit(data);
          setEditorOpen(false);
        }}
        onDelete={async () => {
          if (editing) await deleteHabit(editing.id);
          setEditorOpen(false);
        }}
      />
    </SafeAreaView>
  );
}

function HabitEditor({
  visible, editing, habits, palette, onClose, onSave, onDelete,
}: {
  visible: boolean;
  editing: Habit | null;
  habits: Habit[];
  palette: any;
  onClose: () => void;
  onSave: (data: Partial<Habit> & { title: string }) => void;
  onDelete: () => void;
}) {
  const [title, setTitle] = useState(editing?.title ?? '');
  const [color, setColor] = useState(editing?.color ?? palette.accent);
  const [icon, setIcon] = useState(editing?.icon ?? 'flash');
  const [freqType, setFreqType] = useState<'daily' | 'weekly'>(editing?.frequency.type ?? 'daily');
  const [days, setDays] = useState<number[]>(editing?.frequency.days ?? [0, 1, 2, 3, 4, 5, 6]);
  const [hasGoal, setHasGoal] = useState(editing?.goal != null);
  const [goal, setGoal] = useState(editing?.goal?.toString() ?? '');
  const [goalUnit, setGoalUnit] = useState(editing?.goal_unit ?? '');
  const [stackAfter, setStackAfter] = useState<string | null>(editing?.stack_after ?? null);

  // reset al abrir
  React.useEffect(() => {
    if (visible) {
      setTitle(editing?.title ?? '');
      setColor(editing?.color ?? palette.accent);
      setIcon(editing?.icon ?? 'flash');
      setFreqType(editing?.frequency.type ?? 'daily');
      setDays(editing?.frequency.days ?? [0, 1, 2, 3, 4, 5, 6]);
      setHasGoal(editing?.goal != null);
      setGoal(editing?.goal?.toString() ?? '');
      setGoalUnit(editing?.goal_unit ?? '');
      setStackAfter(editing?.stack_after ?? null);
    }
  }, [visible]);

  const toggleDay = (d: number) =>
    setDays((prev) => (prev.includes(d) ? prev.filter((x) => x !== d) : [...prev, d]));

  const frequency: Frequency = { type: freqType, days };

  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={onClose}>
      <View style={{ flex: 1, backgroundColor: '#00000088', justifyContent: 'flex-end' }}>
        <View style={[styles.sheet, { backgroundColor: palette.card }]}>
          <ScrollView>
            <Text style={[styles.sheetTitle, { color: palette.text }]}>
              {editing ? 'Editar hábito' : 'Nuevo hábito'}
            </Text>

            <Text style={[styles.label, { color: palette.textAlt }]}>Nombre</Text>
            <TextInput
              style={[styles.input, { backgroundColor: palette.input, color: palette.text }]}
              placeholder="Ej. Leer 10 min"
              placeholderTextColor={palette.textAlt}
              value={title}
              onChangeText={setTitle}
            />

            <Text style={[styles.label, { color: palette.textAlt }]}>Icono</Text>
            <View style={styles.iconRow}>
              {ICONS.map((ic) => (
                <TouchableOpacity key={ic} onPress={() => setIcon(ic)} style={[styles.iconPick, { backgroundColor: icon === ic ? palette.accent + '30' : palette.input, borderColor: icon === ic ? palette.accent : 'transparent' }]}>
                  <Ionicons name={ic as any} size={22} color={icon === ic ? palette.accent : palette.textAlt} />
                </TouchableOpacity>
              ))}
            </View>

            <Text style={[styles.label, { color: palette.textAlt }]}>Color</Text>
            <View style={styles.iconRow}>
              {(Object.keys(ACCENTS) as AccentName[]).map((a) => (
                <TouchableOpacity key={a} onPress={() => setColor(ACCENTS[a])} style={[styles.colorPick, { backgroundColor: ACCENTS[a], borderWidth: color === ACCENTS[a] ? 3 : 0, borderColor: palette.text }]} />
              ))}
            </View>

            <Text style={[styles.label, { color: palette.textAlt }]}>Frecuencia</Text>
            <View style={styles.seg}>
              {(['daily', 'weekly'] as const).map((t) => (
                <TouchableOpacity key={t} onPress={() => setFreqType(t)} style={[styles.segBtn, { backgroundColor: freqType === t ? palette.accent + '20' : 'transparent' }]}>
                  <Text style={{ color: freqType === t ? palette.accent : palette.textAlt, fontWeight: '600' }}>
                    {t === 'daily' ? 'Diario' : 'Días específicos'}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
            {freqType === 'weekly' && (
              <View style={styles.dayRow}>
                {DAYS.map((d, i) => (
                  <TouchableOpacity key={i} onPress={() => toggleDay(i)} style={[styles.dayBtn, { backgroundColor: days.includes(i) ? palette.accent : palette.input }]}>
                    <Text style={{ color: days.includes(i) ? '#fff' : palette.textAlt, fontWeight: '600' }}>{d}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}

            <View style={styles.goalToggleRow}>
              <Text style={{ color: palette.text, fontWeight: '600' }}>Meta numérica</Text>
              <TouchableOpacity onPress={() => setHasGoal((v) => !v)} style={[styles.switch, { backgroundColor: hasGoal ? palette.accent : palette.input }]}>
                <View style={[styles.knob, { left: hasGoal ? 22 : 2 }]} />
              </TouchableOpacity>
            </View>
            {hasGoal && (
              <View style={{ flexDirection: 'row', gap: 12 }}>
                <TextInput keyboardType="numeric" style={[styles.input, { flex: 1, backgroundColor: palette.input, color: palette.text }]} placeholder="Meta (ej. 2)" placeholderTextColor={palette.textAlt} value={goal} onChangeText={setGoal} />
                <TextInput style={[styles.input, { width: 90, backgroundColor: palette.input, color: palette.text }]} placeholder="Unidad" placeholderTextColor={palette.textAlt} value={goalUnit} onChangeText={setGoalUnit} />
              </View>
            )}

            {habits.length > 0 && !editing && (
              <>
                <Text style={[styles.label, { color: palette.textAlt }]}>Encadenar después de (opcional)</Text>
                <FlatList
                  horizontal
                  data={habits}
                  keyExtractor={(h) => h.id}
                  renderItem={({ item }) => (
                    <TouchableOpacity onPress={() => setStackAfter(stackAfter === item.id ? null : item.id)} style={[styles.chip, { backgroundColor: stackAfter === item.id ? palette.accent + '30' : palette.input }]}>
                      <Text style={{ color: stackAfter === item.id ? palette.accent : palette.textAlt }}>{item.title}</Text>
                    </TouchableOpacity>
                  )}
                  style={{ marginVertical: 8 }}
                />
              </>
            )}

            <View style={{ marginTop: 20 }}>
              <PrimaryButton label={editing ? 'Guardar cambios' : 'Crear hábito'} color={palette.accent} disabled={!title.trim()} onPress={() => onSave({
                title: title.trim(), color, icon, kind: 'build', frequency,
                goal: hasGoal ? parseFloat(goal) || 0 : null,
                goal_unit: hasGoal ? goalUnit : null,
                stack_after: stackAfter,
              })} />
              {editing && (
                <TouchableOpacity onPress={onDelete} style={styles.deleteBtn}>
                  <Text style={{ color: palette.danger, fontWeight: '600' }}>Eliminar hábito</Text>
                </TouchableOpacity>
              )}
              <TouchableOpacity onPress={onClose} style={styles.cancelBtn}>
                <Text style={{ color: palette.textAlt }}>Cancelar</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { padding: 24, paddingTop: 32, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  title: { fontSize: 30, fontWeight: 'bold' },
  subtitle: { fontSize: 14, marginTop: 4 },
  addBtn: { width: 52, height: 52, borderRadius: 26, alignItems: 'center', justifyContent: 'center' },
  content: { flex: 1, paddingHorizontal: 20, marginTop: 16 },
  card: { padding: 16, borderRadius: 16, borderWidth: 1, marginBottom: 14 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  iconWrap: { padding: 12, borderRadius: 12 },
  habitTitle: { fontSize: 17, fontWeight: '600' },
  habitStreak: { fontSize: 13, marginTop: 3 },
  editBtn: { padding: 6 },
  checkBtn: { width: 46, height: 46, borderRadius: 23, alignItems: 'center', justifyContent: 'center', borderWidth: 2 },
  goalRow: { flexDirection: 'row', alignItems: 'center', gap: 12, marginTop: 14 },
  barBg: { flex: 1, height: 8, borderRadius: 4, overflow: 'hidden' },
  barFill: { height: '100%', borderRadius: 4 },
  plusBtn: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 10, paddingVertical: 6, borderRadius: 10 },
  sheet: { borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 24, maxHeight: '90%' },
  sheetTitle: { fontSize: 22, fontWeight: 'bold', marginBottom: 16 },
  label: { fontSize: 13, fontWeight: '600', marginTop: 16, marginBottom: 8 },
  input: { height: 48, borderRadius: 12, paddingHorizontal: 14, fontSize: 16 },
  iconRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  iconPick: { width: 44, height: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center', borderWidth: 2 },
  colorPick: { width: 40, height: 40, borderRadius: 20 },
  seg: { flexDirection: 'row', borderRadius: 12, padding: 4, backgroundColor: '#00000020' },
  segBtn: { flex: 1, paddingVertical: 10, alignItems: 'center', borderRadius: 8 },
  dayRow: { flexDirection: 'row', gap: 6, marginTop: 12 },
  dayBtn: { flex: 1, height: 40, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  goalToggleRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 20 },
  switch: { width: 48, height: 28, borderRadius: 14, position: 'relative' },
  knob: { position: 'absolute', top: 3, width: 22, height: 22, borderRadius: 11, backgroundColor: '#fff' },
  chip: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 12, marginRight: 8 },
  deleteBtn: { alignItems: 'center', paddingVertical: 14 },
  cancelBtn: { alignItems: 'center', paddingVertical: 10 },
});