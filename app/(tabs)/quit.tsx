import React, { useState, useEffect } from 'react';
import {
  View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView,
  TextInput, Modal, FlatList,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '@/utils/auth';
import { useTheme } from '@/utils/theme';
import { supabase } from '@/utils/supabase';
import { formatDuration, daysSince } from '@/utils/date';
import { BreathingExercise } from '@/components/BreathingExercise';
import { PrimaryButton, MessageBanner } from '@/components/ui';
import { unlock } from '@/utils/achievements';
import type { AnxietyLog } from '@/types';

// Hitos de recuperación (días -> descripción)
const HEALTH = [
  { d: 1, t: 'Tu cuerpo empieza a eliminar toxinas' },
  { d: 3, t: 'Mejora la respiración y la energía' },
  { d: 7, t: 'El sentido del olfato y gusto mejora' },
  { d: 14, t: 'Mejora la circulación y función pulmonar' },
  { d: 30, t: 'Menor tos y menos falta de aire' },
  { d: 90, t: 'Gran mejora en la capacidad pulmonar' },
  { d: 365, t: 'Riesgo cardíaco casi como un no fumador' },
];

export default function QuitScreen() {
  const { palette } = useTheme();
  const { profile, updateProfile } = useAuth();
  const [now, setNow] = useState(Date.now());
  const [configOpen, setConfigOpen] = useState(false);
  const [anxLogs, setAnxLogs] = useState<AnxietyLog[]>([]);
  const [msg, setMsg] = useState<string | null>(null);

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    loadAnxiety();
  }, []);

  const loadAnxiety = async () => {
    const { data } = await supabase
      .from('anxiety_logs')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(50);
    setAnxLogs((data as AnxietyLog[]) ?? []);
  };

  const quitStart = profile?.quit_start ?? null;
  const days = daysSince(quitStart);
  const t = formatDuration(quitStart);

  // Ahorro estimado: asumiendo un paquete al día.
  const cigsAvoided = Math.floor(days * (profile?.cigs_per_pack ?? 20));
  const saved = days * (profile?.price_per_pack ?? 0);

  const addAnxiety = async (intensity: number) => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;
    await supabase.from('anxiety_logs').insert({ user_id: user.id, intensity });
    await loadAnxiety();
    setMsg('Ansiedad registrada. Respira, lo estás haciendo bien 💚');
    if (days >= 1) await unlock('quit_1');
    if (days >= 30) await unlock('quit_30');
  };

  if (!quitStart) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: palette.background }]}>
        <View style={styles.emptyWrap}>
          <Ionicons name="leaf" size={56} color={palette.accent} />
          <Text style={[styles.emptyTitle, { color: palette.text }]}>Empieza tu camino</Text>
          <Text style={[styles.emptySub, { color: palette.textAlt }]}>
            Configura tu meta y verás tu progreso, ahorro y salud aquí.
          </Text>
          <PrimaryButton label="Configurar mi meta" color={palette.accent} onPress={() => setConfigOpen(true)} />
        </View>
        <QuitConfig visible={configOpen} onClose={() => setConfigOpen(false)} onSave={async (p) => { await updateProfile(p); setConfigOpen(false); }} />
      </SafeAreaView>
    );
  }

  const nextMilestone = HEALTH.find((h) => h.d > days);

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: palette.background }]}>
      <ScrollView style={styles.content} contentContainerStyle={{ paddingBottom: 40 }}>
        <View style={styles.header}>
          <Text style={[styles.title, { color: palette.text }]}>Tiempo libre</Text>
          <TouchableOpacity onPress={() => setConfigOpen(true)}>
            <Ionicons name="settings-outline" size={22} color={palette.textAlt} />
          </TouchableOpacity>
        </View>

        {msg && <MessageBanner message={msg} type="success" />}

        <View style={[styles.timerCard, { backgroundColor: palette.card, borderColor: palette.border }]}>
          <View style={styles.timerRow}>
            {[
              { v: t.days, l: 'Días' },
              { v: t.hours, l: 'Hrs' },
              { v: t.mins, l: 'Min' },
              { v: t.secs, l: 'Seg' },
            ].map((x, i) => (
              <React.Fragment key={x.l}>
                {i > 0 && <Text style={[styles.sep, { color: palette.text }]}>:</Text>}
                <View style={[styles.timeBox, { backgroundColor: palette.input }]}>
                  <Text style={[styles.timeValue, { color: palette.text }]}>{String(x.v).padStart(2, '0')}</Text>
                  <Text style={[styles.timeLabel, { color: palette.textAlt }]}>{x.l}</Text>
                </View>
              </React.Fragment>
            ))}
          </View>
        </View>

        <View style={styles.statsRow}>
          <StatBox palette={palette} icon="cash" value={`$${(saved || 0).toFixed(0)}`} label="Ahorrado" />
          <StatBox palette={palette} icon="close-circle" value={`${cigsAvoided}`} label="No consumidos" />
          <StatBox palette={palette} icon="heart" value={`${days}`} label="Días libres" />
        </View>

        {nextMilestone && (
          <View style={[styles.milestone, { backgroundColor: palette.card, borderColor: palette.border }]}>
            <Ionicons name="medkit" size={22} color={palette.accent} />
            <View style={{ flex: 1 }}>
              <Text style={{ color: palette.text, fontWeight: '600' }}>Próximo hito de salud</Text>
              <Text style={{ color: palette.textAlt, fontSize: 13, marginTop: 2 }}>
                En {nextMilestone.d - days} día(s): {nextMilestone.t}
              </Text>
            </View>
          </View>
        )}

        <Text style={[styles.sectionTitle, { color: palette.text }]}>Registra tu ansiedad</Text>
        <View style={styles.intensityRow}>
          {[1, 3, 5, 7, 10].map((n) => (
            <TouchableOpacity key={n} style={[styles.intBtn, { backgroundColor: palette.input }]} onPress={() => addAnxiety(n)}>
              <Text style={{ color: palette.text, fontWeight: '600' }}>{n}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {anxLogs.length > 0 && (
          <>
            <Text style={[styles.sectionTitle, { color: palette.text, marginTop: 20 }]}>Diario</Text>
            {anxLogs.slice(0, 10).map((a) => (
              <View key={a.id} style={[styles.anxItem, { backgroundColor: palette.card, borderColor: palette.border }]}>
                <View style={[styles.anxBar, { backgroundColor: a.intensity > 6 ? palette.danger : a.intensity > 3 ? '#F59E0B' : palette.success, width: `${a.intensity * 10}%` }]} />
                <Text style={{ color: palette.text }}>Intensidad {a.intensity}/10</Text>
                <Text style={{ color: palette.textAlt, fontSize: 12 }}>{new Date(a.created_at).toLocaleString()}</Text>
              </View>
            ))}
          </>
        )}

        <BreathingExercise />
      </ScrollView>

      <QuitConfig visible={configOpen} onClose={() => setConfigOpen(false)} onSave={async (p) => { await updateProfile(p); setConfigOpen(false); }} />
    </SafeAreaView>
  );
}

function StatBox({ palette, icon, value, label }: { palette: any; icon: string; value: string; label: string }) {
  return (
    <View style={[styles.statBox, { backgroundColor: palette.card, borderColor: palette.border }]}>
      <Ionicons name={icon as any} size={20} color={palette.accent} />
      <Text style={[styles.statValue, { color: palette.text }]}>{value}</Text>
      <Text style={[styles.statLabel, { color: palette.textAlt }]}>{label}</Text>
    </View>
  );
}

function QuitConfig({ visible, onClose, onSave }: { visible: boolean; onClose: () => void; onSave: (p: any) => void }) {
  const { palette } = useTheme();
  const { profile } = useAuth();
  const [habit, setHabit] = useState(profile?.quit_habit ?? 'fumar');
  const [price, setPrice] = useState((profile?.price_per_pack ?? 0).toString());
  const [cigs, setCigs] = useState((profile?.cigs_per_pack ?? 20).toString());

  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={onClose}>
      <View style={{ flex: 1, backgroundColor: '#00000088', justifyContent: 'flex-end' }}>
        <View style={[styles.sheet, { backgroundColor: palette.card }]}>
          <Text style={[styles.sheetTitle, { color: palette.text }]}>Configura tu meta</Text>
          <Text style={[styles.label, { color: palette.textAlt }]}>¿Qué quieres dejar?</Text>
          <TextInput style={[styles.input, { backgroundColor: palette.input, color: palette.text }]} value={habit} onChangeText={setHabit} placeholder="fumar, azúcar..." placeholderTextColor={palette.textAlt} />
          <Text style={[styles.label, { color: palette.textAlt }]}>Precio por paquete/caja ($)</Text>
          <TextInput keyboardType="numeric" style={[styles.input, { backgroundColor: palette.input, color: palette.text }]} value={price} onChangeText={setPrice} placeholder="0" placeholderTextColor={palette.textAlt} />
          <Text style={[styles.label, { color: palette.textAlt }]}>Unidades por paquete</Text>
          <TextInput keyboardType="numeric" style={[styles.input, { backgroundColor: palette.input, color: palette.text }]} value={cigs} onChangeText={setCigs} placeholder="20" placeholderTextColor={palette.textAlt} />
          <View style={{ marginTop: 20 }}>
            <PrimaryButton
              label={profile?.quit_start ? 'Guardar' : 'Empezar hoy'}
              color={palette.accent}
              onPress={() => onSave({
                quit_habit: habit,
                price_per_pack: parseFloat(price) || 0,
                cigs_per_pack: parseInt(cigs) || 20,
                quit_start: profile?.quit_start ?? new Date().toISOString(),
              })}
            />
            <TouchableOpacity onPress={onClose} style={styles.cancelBtn}>
              <Text style={{ color: palette.textAlt }}>Cancelar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { flex: 1, paddingHorizontal: 20 },
  header: { padding: 24, paddingTop: 32, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  title: { fontSize: 30, fontWeight: 'bold' },
  emptyWrap: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 32 },
  emptyTitle: { fontSize: 22, fontWeight: 'bold', marginTop: 16 },
  emptySub: { textAlign: 'center', marginVertical: 12, marginBottom: 24 },
  timerCard: { padding: 24, borderRadius: 20, borderWidth: 1, alignItems: 'center' },
  timerRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  sep: { fontSize: 28, fontWeight: 'bold' },
  timeBox: { alignItems: 'center', padding: 12, borderRadius: 14, minWidth: 62 },
  timeValue: { fontSize: 28, fontWeight: 'bold' },
  timeLabel: { fontSize: 12, marginTop: 2 },
  statsRow: { flexDirection: 'row', gap: 10, marginTop: 16 },
  statBox: { flex: 1, padding: 14, borderRadius: 16, borderWidth: 1, alignItems: 'center' },
  statValue: { fontSize: 18, fontWeight: 'bold', marginTop: 6 },
  statLabel: { fontSize: 11, marginTop: 2 },
  milestone: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 16, borderRadius: 16, borderWidth: 1, marginTop: 16 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', marginTop: 24, marginBottom: 12 },
  intensityRow: { flexDirection: 'row', gap: 8 },
  intBtn: { flex: 1, height: 48, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  anxItem: { padding: 12, borderRadius: 12, borderWidth: 1, marginBottom: 8, overflow: 'hidden' },
  anxBar: { position: 'absolute', left: 0, top: 0, bottom: 0, opacity: 0.15 },
  sheet: { borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 24 },
  sheetTitle: { fontSize: 22, fontWeight: 'bold', marginBottom: 8 },
  label: { fontSize: 13, fontWeight: '600', marginTop: 16, marginBottom: 8 },
  input: { height: 48, borderRadius: 12, paddingHorizontal: 14, fontSize: 16 },
  cancelBtn: { alignItems: 'center', paddingVertical: 12 },
});