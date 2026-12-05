import React, { useMemo, useState } from 'react';
import {
  View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView, ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useHabits } from '@/hooks/useHabits';
import { useTheme } from '@/utils/theme';
import { currentStreak } from '@/utils/gamification';
import { todayStr, isScheduled, addDays, dayOfWeek } from '@/utils/date';
import { MessageBanner, EmptyState } from '@/components/ui';
import { HabitEditor } from '@/components/HabitEditor';
import type { Habit } from '@/types';

const DOW = ['D', 'L', 'M', 'M', 'J', 'V', 'S'];
const DOW_LONG = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
const MONTHS = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];

export default function HomeScreen() {
  const { palette } = useTheme();
  const {
    habits, logs, loading, error, toggle, addHabit, updateHabit, deleteHabit, addLogAmount,
  } = useHabits();

  const [selected, setSelected] = useState(todayStr());
  const [editorOpen, setEditorOpen] = useState(false);
  const [editing, setEditing] = useState<Habit | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const today = todayStr();
  const isFuture = selected > today;

  // Semana (domingo a sábado) de la fecha seleccionada
  const week = useMemo(() => {
    const start = addDays(selected, -dayOfWeek(selected));
    return Array.from({ length: 7 }, (_, i) => addDays(start, i));
  }, [selected]);

  // Todo lo programado ese día, separado en "con hora" y "sin hora"
  const { timed, untimed } = useMemo(() => {
    const items = habits.filter((h) => isScheduled(h.frequency, selected));
    return {
      timed: items.filter((h) => !!h.start_time)
        .sort((a, b) => (a.start_time! < b.start_time! ? -1 : 1)),
      untimed: items.filter((h) => !h.start_time),
    };
  }, [habits, selected]);

  const doneIds = useMemo(() => {
    const set = new Set<string>();
    logs.filter((l) => l.completed_date === selected).forEach((l) => set.add(l.habit_id));
    return set;
  }, [logs, selected]);

  const dayItems = [...timed, ...untimed];
  const doneCount = dayItems.filter((h) => doneIds.has(h.id)).length;
  const selDate = new Date(selected + 'T00:00:00Z');

  const handleToggle = async (id: string) => {
    if (isFuture) return;
    const unlocked = await toggle(id, selected);
    if (unlocked?.length) setToast(unlocked[0]);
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

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: palette.background }]}>
      {/* ---------- Cabecera ---------- */}
      <View style={styles.header}>
        <View style={{ flex: 1 }}>
          <Text style={[styles.headerDate, { color: palette.textAlt }]}>
            {DOW_LONG[selDate.getUTCDay()]}, {selDate.getUTCDate()} {MONTHS[selDate.getUTCMonth()]}
            {selected !== today ? ' · día elegido' : ''}
          </Text>
          <Text style={[styles.title, { color: palette.text }]}>Mi día</Text>
          <View style={styles.progressRow}>
            <View style={[styles.progressBg, { backgroundColor: palette.input }]}>
              <View
                style={[
                  styles.progressFill,
                  { width: `${dayItems.length ? (doneCount / dayItems.length) * 100 : 0}%`, backgroundColor: palette.accent },
                ]}
              />
            </View>
            <Text style={[styles.progressText, { color: palette.textAlt }]}>
              {doneCount}/{dayItems.length}
            </Text>
          </View>
        </View>
        <TouchableOpacity onPress={openNew} style={[styles.addBtn, { backgroundColor: palette.accent }]}>
          <Ionicons name="add" size={28} color="#fff" />
        </TouchableOpacity>
      </View>

      <View style={{ paddingHorizontal: 20 }}>
        {toast && <MessageBanner message={`🏆 ¡Logro desbloqueado! Código: ${toast}`} type="success" />}
        {notice && <MessageBanner message={notice} type="success" />}
        {error && <MessageBanner message={error} type="error" />}
        {isFuture && <MessageBanner message="Aún no puedes marcar días futuros" type="info" />}
      </View>

      {/* ---------- Selector de día ---------- */}
      <View style={styles.weekRow}>
        {week.map((d) => {
          const isSel = d === selected;
          const count = habits
            .filter((h) => isScheduled(h.frequency, d))
            .filter((h) => logs.some((l) => l.completed_date === d && l.habit_id === h.id)).length;
          return (
            <TouchableOpacity
              key={d}
              onPress={() => setSelected(d)}
              style={[
                styles.dayCell,
                { backgroundColor: isSel ? palette.accent : palette.card, borderColor: isSel ? palette.accent : palette.border },
              ]}
            >
              <Text style={[styles.dayLetter, { color: isSel ? '#fff' : palette.textAlt }]}>
                {DOW[dayOfWeek(d)]}
              </Text>
              <Text style={[styles.dayNum, { color: isSel ? '#fff' : palette.text }]}>
                {d.slice(-2).replace(/^0/, '')}
              </Text>
              <View style={[styles.dayDot, { backgroundColor: isSel ? '#ffffff80' : count > 0 ? palette.accent : 'transparent' }]} />
            </TouchableOpacity>
          );
        })}
      </View>

      {/* ---------- Todo en una sola vista ---------- */}
      <ScrollView style={styles.content} contentContainerStyle={{ paddingBottom: 40 }}>
        {dayItems.length === 0 && (
          <EmptyState
            icon="leaf"
            title="Día libre"
            subtitle="Pulsa el + para añadir tus hábitos y rutinas."
          />
        )}

        {/* --- Agenda (elementos con hora) --- */}
        {timed.length > 0 && (
          <>
            <View style={styles.sectionRow}>
              <Ionicons name="time" size={16} color={palette.accent} />
              <Text style={[styles.sectionTitle, { color: palette.text }]}>Agenda</Text>
              <Text style={[styles.sectionCount, { color: palette.textAlt }]}>
                {timed.filter((h) => doneIds.has(h.id)).length}/{timed.length}
              </Text>
            </View>

            {timed.map((h) => {
              const done = doneIds.has(h.id);
              const end = addMinutes(h.start_time!, h.duration_min ?? 60);
              return (
                <View key={h.id} style={styles.agendaRow}>
                  <View style={styles.timeCol}>
                    <Text style={[styles.timeText, { color: palette.text }]}>{h.start_time}</Text>
                    <Text style={[styles.timeEnd, { color: palette.textAlt }]}>{end}</Text>
                  </View>
                  <TouchableOpacity
                    activeOpacity={0.85}
                    onPress={() => handleToggle(h.id)}
                    onLongPress={() => openEdit(h)}
                    style={[styles.eventCard, { backgroundColor: done ? h.color + '55' : h.color }]}
                  >
                    <View style={styles.eventIcon}>
                      <Ionicons name={(h.icon as any) || 'time'} size={20} color="#fff" />
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.eventTitle} numberOfLines={1}>{h.title}</Text>
                      <Text style={styles.eventSub} numberOfLines={1}>
                        {h.category ?? (h.item_type === 'event' ? 'Rutina' : 'Hábito')}
                        {h.duration_min ? ` · ${h.duration_min} min` : ''}
                      </Text>
                    </View>
                    <Ionicons name={done ? 'checkmark-circle' : 'chevron-forward'} size={22} color="#fff" />
                  </TouchableOpacity>
                </View>
              );
            })}
          </>
        )}

        {/* --- Tareas (elementos sin hora) --- */}
        {untimed.length > 0 && (
          <>
            <View style={[styles.sectionRow, { marginTop: timed.length > 0 ? 22 : 0 }]}>
              <Ionicons name="checkbox" size={16} color={palette.accent} />
              <Text style={[styles.sectionTitle, { color: palette.text }]}>Tareas</Text>
              <Text style={[styles.sectionCount, { color: palette.textAlt }]}>
                {untimed.filter((h) => doneIds.has(h.id)).length}/{untimed.length}
              </Text>
            </View>

            {untimed.map((h) => {
              const done = doneIds.has(h.id);
              const streak = currentStreak(h.id, logs, h.frequency);
              const log = logs.find((l) => l.habit_id === h.id && l.completed_date === selected);
              const hasGoal = h.goal != null;
              const pct = hasGoal ? Math.min(1, (log?.amount ?? 0) / (h.goal || 1)) : done ? 1 : 0;

              return (
                <View
                  key={h.id}
                  style={[styles.taskCard, { backgroundColor: palette.card, borderColor: done ? h.color + '60' : palette.border }]}
                >
                  <TouchableOpacity style={styles.taskMain} activeOpacity={0.7} onPress={() => handleToggle(h.id)} onLongPress={() => openEdit(h)}>
                    <View style={[styles.taskIcon, { backgroundColor: h.color + '22' }]}>
                      <Ionicons name={(h.icon as any) || 'flash'} size={20} color={h.color} />
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text
                        style={[styles.taskTitle, { color: done ? palette.textAlt : palette.text }, done && { textDecorationLine: 'line-through' }]}
                        numberOfLines={1}
                      >
                        {h.title}
                      </Text>
                      <Text style={[styles.taskSub, { color: palette.textAlt }]}>
                        {streak > 0 ? `🔥 ${streak} día${streak > 1 ? 's' : ''}` : 'Sin racha'}
                        {h.category ? ` · ${h.category}` : ''}
                      </Text>
                    </View>
                  </TouchableOpacity>

                  <TouchableOpacity
                    onPress={() => handleToggle(h.id)}
                    style={[styles.checkBtn, { backgroundColor: done ? h.color : 'transparent', borderColor: done ? h.color : palette.border }]}
                  >
                    <Ionicons name="checkmark" size={22} color={done ? '#fff' : palette.border} />
                  </TouchableOpacity>

                  {hasGoal && (
                    <View style={styles.goalRow}>
                      <View style={[styles.barBg, { backgroundColor: palette.input }]}>
                        <View style={[styles.barFill, { width: `${pct * 100}%`, backgroundColor: h.color }]} />
                      </View>
                      <Text style={[styles.goalText, { color: palette.textAlt }]}>
                        {log?.amount ?? 0}/{h.goal} {h.goal_unit ?? ''}
                      </Text>
                      <TouchableOpacity
                        style={[styles.plusBtn, { backgroundColor: h.color + '22' }]}
                        onPress={() => addLogAmount(h.id, (log?.amount ?? 0) + 1, selected)}
                      >
                        <Ionicons name="add" size={16} color={h.color} />
                      </TouchableOpacity>
                    </View>
                  )}
                </View>
              );
            })}
          </>
        )}
      </ScrollView>

      <HabitEditor
        visible={editorOpen}
        editing={editing}
        habits={habits}
        defaultItemType="habit"
        error={error}
        onClose={() => setEditorOpen(false)}
        onSave={async (data) => {
          if (editing) {
            const ok = await updateHabit(editing.id, data);
            if (ok) {
              setEditorOpen(false);
              setNotice('Cambios guardados ✓');
              setTimeout(() => setNotice(null), 2500);
            }
          } else {
            const created = await addHabit(data);
            if (created) {
              setEditorOpen(false);
              setNotice(`«${created.title}» añadido a tu día ✓`);
              setTimeout(() => setNotice(null), 2500);
            }
          }
        }}
        onDelete={async () => {
          const ok = await deleteHabit(editing!.id);
          if (ok) setEditorOpen(false);
        }}
      />
    </SafeAreaView>
  );
}

function addMinutes(hhmm: string, min: number): string {
  const [h, m] = hhmm.split(':').map(Number);
  const total = (h || 0) * 60 + (m || 0) + min;
  const hh = Math.floor(total / 60) % 24;
  const mm = total % 60;
  return `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { paddingHorizontal: 20, paddingTop: 24, flexDirection: 'row', alignItems: 'flex-start' },
  headerDate: { fontSize: 13, fontWeight: '600' },
  title: { fontSize: 34, fontWeight: 'bold', marginTop: 2 },
  progressRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 10 },
  progressBg: { flex: 1, height: 8, borderRadius: 4, overflow: 'hidden', maxWidth: 180 },
  progressFill: { height: '100%', borderRadius: 4 },
  progressText: { fontSize: 13, fontWeight: '700' },
  addBtn: { width: 50, height: 50, borderRadius: 25, alignItems: 'center', justifyContent: 'center', marginTop: 6 },
  weekRow: { flexDirection: 'row', gap: 6, paddingHorizontal: 20, marginTop: 18 },
  dayCell: { flex: 1, alignItems: 'center', paddingVertical: 8, borderRadius: 14, borderWidth: 1 },
  dayLetter: { fontSize: 11, fontWeight: '700' },
  dayNum: { fontSize: 16, fontWeight: 'bold', marginTop: 2 },
  dayDot: { width: 5, height: 5, borderRadius: 3, marginTop: 4 },
  content: { flex: 1, paddingHorizontal: 20, marginTop: 20 },
  sectionRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 14 },
  sectionTitle: { fontSize: 19, fontWeight: 'bold', flex: 1 },
  sectionCount: { fontSize: 13, fontWeight: '700' },
  agendaRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 14 },
  timeCol: { width: 52, paddingRight: 8 },
  timeText: { fontSize: 13, fontWeight: '700' },
  timeEnd: { fontSize: 11, marginTop: 2 },
  eventCard: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 12, padding: 16, borderRadius: 16 },
  eventIcon: { width: 38, height: 38, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: '#ffffff30' },
  eventTitle: { color: '#fff', fontSize: 16, fontWeight: '700' },
  eventSub: { color: '#ffffffcc', fontSize: 12, marginTop: 3 },
  taskCard: { borderWidth: 1, borderRadius: 16, padding: 14, marginBottom: 12, flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap' },
  taskMain: { flexDirection: 'row', alignItems: 'center', gap: 12, flex: 1, minWidth: 0 },
  taskIcon: { width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  taskTitle: { fontSize: 16, fontWeight: '600' },
  taskSub: { fontSize: 12, marginTop: 4 },
  checkBtn: { width: 42, height: 42, borderRadius: 12, alignItems: 'center', justifyContent: 'center', borderWidth: 2, marginLeft: 8 },
  goalRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 12, width: '100%' },
  barBg: { flex: 1, height: 8, borderRadius: 4, overflow: 'hidden' },
  barFill: { height: '100%', borderRadius: 4 },
  goalText: { fontSize: 12, fontWeight: '600' },
  plusBtn: { width: 30, height: 30, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
});