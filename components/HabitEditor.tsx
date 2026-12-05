import React, { useEffect, useState } from 'react';
import {
  View, Text, StyleSheet, Modal, TextInput, TouchableOpacity, ScrollView, FlatList,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme, ACCENTS, AccentName } from '@/utils/theme';
import { PrimaryButton } from './ui';
import type { Habit, ItemType, Frequency } from '@/types';

const ICONS = ['flash', 'water', 'book', 'run', 'moon', 'nutrition', 'fitness', 'musical-notes', 'briefcase', 'school', 'bed'];
const DAYS = ['D', 'L', 'M', 'M', 'J', 'V', 'S'];
const CATEGORIES = ['Trabajo', 'Estudio', 'Salud', 'Deporte', 'Personal', 'Descanso'];
const TIME_CHIPS = ['06:00', '07:00', '08:00', '09:00', '12:00', '13:00', '16:00', '18:00', '20:00', '22:00'];
const DURATIONS = [15, 30, 45, 60, 90];

type Draft = Partial<Habit> & { title: string };

export function HabitEditor({
  visible, editing, habits, onClose, onSave, onDelete, defaultItemType, error,
}: {
  visible: boolean;
  editing: Habit | null;
  habits: Habit[];
  onClose: () => void;
  onSave: (data: Draft) => void;
  onDelete: () => void;
  defaultItemType?: ItemType;
  error?: string | null;
}) {
  const { palette } = useTheme();

  const [itemType, setItemType] = useState<ItemType>('habit');
  const [title, setTitle] = useState('');
  const [color, setColor] = useState<string>(ACCENTS.emerald);
  const [icon, setIcon] = useState('flash');
  const [category, setCategory] = useState<string | null>(null);
  const [startTime, setStartTime] = useState('');
  const [duration, setDuration] = useState(60);
  const [freqType, setFreqType] = useState<'daily' | 'weekly'>('daily');
  const [days, setDays] = useState<number[]>([0, 1, 2, 3, 4, 5, 6]);
  const [hasGoal, setHasGoal] = useState(false);
  const [goal, setGoal] = useState('');
  const [goalUnit, setGoalUnit] = useState('');
  const [stackAfter, setStackAfter] = useState<string | null>(null);

  useEffect(() => {
    if (!visible) return;
    setItemType(editing?.item_type ?? defaultItemType ?? 'habit');
    setTitle(editing?.title ?? '');
    setColor(editing?.color ?? ACCENTS.emerald);
    setIcon(editing?.icon ?? 'flash');
    setCategory(editing?.category ?? null);
    setStartTime(editing?.start_time ?? '');
    setDuration(editing?.duration_min ?? 60);
    setFreqType(editing?.frequency?.type ?? 'daily');
    setDays(editing?.frequency?.days ?? [0, 1, 2, 3, 4, 5, 6]);
    setHasGoal(editing?.goal != null);
    setGoal(editing?.goal?.toString() ?? '');
    setGoalUnit(editing?.goal_unit ?? '');
    setStackAfter(editing?.stack_after ?? null);
  }, [visible]);

  const timeValid = startTime === '' || /^([01]\d|2[0-3]):[0-5]\d$/.test(startTime);
  const canSave = title.trim().length > 0 && timeValid;

  const frequency: Frequency = { type: freqType, days };

  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={onClose}>
      <View style={{ flex: 1, backgroundColor: '#00000088', justifyContent: 'flex-end' }}>
        <View style={[styles.sheet, { backgroundColor: palette.card }]}>
          <ScrollView keyboardShouldPersistTaps="handled">
            <Text style={[styles.sheetTitle, { color: palette.text }]}>
              {editing ? 'Editar' : 'Nuevo elemento'}
            </Text>

            {/* Tipo */}
            <Text style={[styles.label, { color: palette.textAlt }]}>Tipo</Text>
            <View style={styles.seg}>
              {([
                { t: 'habit', label: 'Hábito', icon: 'checkmark-circle' },
                { t: 'event', label: 'Rutina / Evento', icon: 'time' },
              ] as const).map((o) => (
                <TouchableOpacity
                  key={o.t}
                  onPress={() => setItemType(o.t)}
                  style={[styles.segBtn, { backgroundColor: itemType === o.t ? palette.accent + '20' : 'transparent' }]}
                >
                  <Ionicons name={o.icon as any} size={16} color={itemType === o.t ? palette.accent : palette.textAlt} />
                  <Text style={{ color: itemType === o.t ? palette.accent : palette.textAlt, fontWeight: '600', fontSize: 13, marginLeft: 6 }}>
                    {o.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <Text style={[styles.label, { color: palette.textAlt }]}>Nombre</Text>
            <TextInput
              style={[styles.input, { backgroundColor: palette.input, color: palette.text }]}
              placeholder={itemType === 'event' ? 'Ej. Trabajo, Estudio, Reunión' : 'Ej. Leer 10 min'}
              placeholderTextColor={palette.textAlt}
              value={title}
              onChangeText={setTitle}
            />

            {/* Categoría */}
            <Text style={[styles.label, { color: palette.textAlt }]}>Categoría</Text>
            <View style={styles.chipWrap}>
              {CATEGORIES.map((c) => (
                <TouchableOpacity
                  key={c}
                  onPress={() => setCategory(category === c ? null : c)}
                  style={[styles.chip, { backgroundColor: category === c ? palette.accent + '25' : palette.input }]}
                >
                  <Text style={{ color: category === c ? palette.accent : palette.textAlt, fontSize: 13, fontWeight: '600' }}>{c}</Text>
                </TouchableOpacity>
              ))}
            </View>

            {/* Hora */}
            <Text style={[styles.label, { color: palette.textAlt }]}>Hora de inicio (opcional)</Text>
            <View style={styles.chipWrap}>
              {TIME_CHIPS.map((t) => (
                <TouchableOpacity
                  key={t}
                  onPress={() => setStartTime(startTime === t ? '' : t)}
                  style={[styles.chip, { backgroundColor: startTime === t ? palette.accent + '25' : palette.input }]}
                >
                  <Text style={{ color: startTime === t ? palette.accent : palette.textAlt, fontSize: 13, fontWeight: '600' }}>{t}</Text>
                </TouchableOpacity>
              ))}
            </View>
            <TextInput
              style={[styles.input, { backgroundColor: palette.input, color: palette.text, marginTop: 8 }]}
              placeholder="HH:MM (libre)"
              placeholderTextColor={palette.textAlt}
              value={startTime}
              onChangeText={setStartTime}
              keyboardType="numbers-and-punctuation"
            />
            {!timeValid && <Text style={{ color: palette.danger, fontSize: 12, marginTop: 6 }}>Formato inválido. Usa HH:MM</Text>}

            {startTime !== '' && (
              <>
                <Text style={[styles.label, { color: palette.textAlt }]}>Duración</Text>
                <View style={styles.chipWrap}>
                  {DURATIONS.map((d) => (
                    <TouchableOpacity
                      key={d}
                      onPress={() => setDuration(d)}
                      style={[styles.chip, { backgroundColor: duration === d ? palette.accent + '25' : palette.input }]}
                    >
                      <Text style={{ color: duration === d ? palette.accent : palette.textAlt, fontSize: 13, fontWeight: '600' }}>{d} min</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </>
            )}

            {/* Icono y color */}
            <Text style={[styles.label, { color: palette.textAlt }]}>Icono</Text>
            <View style={styles.iconRow}>
              {ICONS.map((ic) => (
                <TouchableOpacity
                  key={ic}
                  onPress={() => setIcon(ic)}
                  style={[styles.iconPick, { backgroundColor: icon === ic ? palette.accent + '30' : palette.input, borderColor: icon === ic ? palette.accent : 'transparent' }]}
                >
                  <Ionicons name={ic as any} size={22} color={icon === ic ? palette.accent : palette.textAlt} />
                </TouchableOpacity>
              ))}
            </View>

            <Text style={[styles.label, { color: palette.textAlt }]}>Color</Text>
            <View style={styles.iconRow}>
              {(Object.keys(ACCENTS) as AccentName[]).map((a) => (
                <TouchableOpacity
                  key={a}
                  onPress={() => setColor(ACCENTS[a])}
                  style={[styles.colorPick, { backgroundColor: ACCENTS[a], borderWidth: color === ACCENTS[a] ? 3 : 0, borderColor: palette.text }]}
                />
              ))}
            </View>

            {/* Frecuencia */}
            <Text style={[styles.label, { color: palette.textAlt }]}>Frecuencia</Text>
            <View style={styles.seg}>
              {(['daily', 'weekly'] as const).map((t) => (
                <TouchableOpacity
                  key={t}
                  onPress={() => setFreqType(t)}
                  style={[styles.segBtn, { backgroundColor: freqType === t ? palette.accent + '20' : 'transparent' }]}
                >
                  <Text style={{ color: freqType === t ? palette.accent : palette.textAlt, fontWeight: '600', fontSize: 13 }}>
                    {t === 'daily' ? 'Todos los días' : 'Días específicos'}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
            {freqType === 'weekly' && (
              <View style={styles.dayRow}>
                {DAYS.map((d, i) => (
                  <TouchableOpacity
                    key={i}
                    onPress={() => setDays((prev) => (prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i]))}
                    style={[styles.dayBtn, { backgroundColor: days.includes(i) ? palette.accent : palette.input }]}
                  >
                    <Text style={{ color: days.includes(i) ? '#fff' : palette.textAlt, fontWeight: '600' }}>{d}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}

            {/* Meta numérica (solo hábitos) */}
            {itemType === 'habit' && (
              <>
                <View style={styles.goalToggleRow}>
                  <Text style={{ color: palette.text, fontWeight: '600' }}>Meta numérica</Text>
                  <TouchableOpacity
                    onPress={() => setHasGoal((v) => !v)}
                    style={[styles.switch, { backgroundColor: hasGoal ? palette.accent : palette.input }]}
                  >
                    <View style={[styles.knob, { left: hasGoal ? 22 : 2 }]} />
                  </TouchableOpacity>
                </View>
                {hasGoal && (
                  <View style={{ flexDirection: 'row', gap: 12 }}>
                    <TextInput
                      keyboardType="numeric"
                      style={[styles.input, { flex: 1, backgroundColor: palette.input, color: palette.text }]}
                      placeholder="Meta (ej. 2)"
                      placeholderTextColor={palette.textAlt}
                      value={goal}
                      onChangeText={setGoal}
                    />
                    <TextInput
                      style={[styles.input, { width: 90, backgroundColor: palette.input, color: palette.text }]}
                      placeholder="Unidad"
                      placeholderTextColor={palette.textAlt}
                      value={goalUnit}
                      onChangeText={setGoalUnit}
                    />
                  </View>
                )}
              </>
            )}

            {habits.length > 0 && !editing && (
              <>
                <Text style={[styles.label, { color: palette.textAlt }]}>Encadenar después de (opcional)</Text>
                <FlatList
                  horizontal
                  data={habits}
                  keyExtractor={(h) => h.id}
                  renderItem={({ item }) => (
                    <TouchableOpacity
                      onPress={() => setStackAfter(stackAfter === item.id ? null : item.id)}
                      style={[styles.chip, { backgroundColor: stackAfter === item.id ? palette.accent + '30' : palette.input }]}
                    >
                      <Text style={{ color: stackAfter === item.id ? palette.accent : palette.textAlt }}>{item.title}</Text>
                    </TouchableOpacity>
                  )}
                  style={{ marginVertical: 8 }}
                />
              </>
            )}

            <View style={{ marginTop: 20 }}>
              {!!error && (
                <View style={[styles.errorBox, { backgroundColor: palette.danger + '18', borderColor: palette.danger + '55' }]}>
                  <Ionicons name="alert-circle" size={16} color={palette.danger} />
                  <Text style={{ color: palette.danger, fontSize: 13, flex: 1 }}>{error}</Text>
                </View>
              )}
              <PrimaryButton
                label={editing ? 'Guardar cambios' : 'Crear'}
                color={palette.accent}
                disabled={!canSave}
                onPress={() =>
                  onSave({
                    title: title.trim(),
                    color,
                    icon,
                    kind: 'build',
                    item_type: itemType,
                    category,
                    start_time: startTime || null,
                    duration_min: startTime ? duration : null,
                    frequency,
                    goal: hasGoal ? parseFloat(goal) || 0 : null,
                    goal_unit: hasGoal ? goalUnit : null,
                    stack_after: stackAfter,
                  })
                }
              />
              {editing && (
                <TouchableOpacity onPress={onDelete} style={styles.deleteBtn}>
                  <Text style={{ color: palette.danger, fontWeight: '600' }}>Eliminar</Text>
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
  sheet: { borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 24, maxHeight: '92%' },
  sheetTitle: { fontSize: 22, fontWeight: 'bold', marginBottom: 8 },
  label: { fontSize: 13, fontWeight: '600', marginTop: 18, marginBottom: 8 },
  input: { height: 48, borderRadius: 12, paddingHorizontal: 14, fontSize: 16 },
  seg: { flexDirection: 'row', borderRadius: 12, padding: 4, backgroundColor: '#00000020' },
  segBtn: { flex: 1, paddingVertical: 10, alignItems: 'center', borderRadius: 8, flexDirection: 'row', justifyContent: 'center' },
  chipWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: { paddingHorizontal: 14, paddingVertical: 9, borderRadius: 12 },
  iconRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  iconPick: { width: 44, height: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center', borderWidth: 2 },
  colorPick: { width: 40, height: 40, borderRadius: 20 },
  dayRow: { flexDirection: 'row', gap: 6, marginTop: 12 },
  dayBtn: { flex: 1, height: 40, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  goalToggleRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 20 },
  errorBox: { flexDirection: 'row', alignItems: 'center', gap: 8, padding: 12, borderRadius: 12, borderWidth: 1, marginBottom: 12 },
  switch: { width: 48, height: 28, borderRadius: 14, position: 'relative' },
  knob: { position: 'absolute', top: 3, width: 22, height: 22, borderRadius: 11, backgroundColor: '#fff' },
  deleteBtn: { alignItems: 'center', paddingVertical: 14 },
  cancelBtn: { alignItems: 'center', paddingVertical: 10 },
});