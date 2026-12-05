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

// Hitos para metas de TIEMPO (masturbación, redes, videojuegos...)
const HEALTH_TIME = [
  { d: 1, t: 'Primer día: ya estás rompiendo el ciclo automático' },
  { d: 3, t: 'Empiezas a recuperar enfoque y energía' },
  { d: 7, t: 'Una semana: menos impulsividad y mejor ánimo' },
  { d: 14, t: 'Mejor descanso y menos antojos del momento' },
  { d: 30, t: 'Tu cerebro empieza a reajustar su sistema de recompensa' },
  { d: 90, t: 'Hábito consolidado: más autocontrol en el día a día' },
  { d: 365, t: 'Un año: tu nueva normalidad ya está hecha' },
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

  // Tipo de meta: 'consumo' (dinero/paquetes) o 'tiempo' (solo tiempo)
  const kind = profile?.quit_kind ?? 'consumo';
  const timesPerDay = profile?.quit_freq ?? 1;
  const minsPerTime = profile?.quit_minutes ?? 10;

  // Estadísticas según el tipo de meta
  const cigsAvoided = Math.floor(days * (profile?.cigs_per_pack ?? 20));
  const saved = days * (profile?.price_per_pack ?? 0);
  const avoidedTimes = days * timesPerDay;
  const savedMinutes = days * timesPerDay * minsPerTime;
  const savedTimeLabel =
    savedMinutes >= 60
      ? `${Math.floor(savedMinutes / 60)} h ${savedMinutes % 60 ? `${savedMinutes % 60} min` : ''}`.trim()
      : `${savedMinutes} min`;

  const milestones = kind === 'tiempo' ? HEALTH_TIME : HEALTH;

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

  const nextMilestone = milestones.find((h) => h.d > days);

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: palette.background }]}>
      <ScrollView style={styles.content} contentContainerStyle={{ paddingBottom: 40 }}>
        <View style={styles.header}>
          <View style={{ flex: 1 }}>
            <Text style={[styles.title, { color: palette.text }]}>
              {profile?.quit_habit ? `Dejar: ${profile.quit_habit}` : 'Tiempo libre'}
            </Text>
            <Text style={[styles.headerSub, { color: palette.textAlt }]}>
              {kind === 'tiempo' ? 'Meta de tiempo · sin dinero' : 'Meta de consumo · ahorro estimado'}
            </Text>
          </View>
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
          {kind === 'tiempo' ? (
            <>
              <StatBox palette={palette} icon="time" value={savedTimeLabel} label="Tiempo ganado" />
              <StatBox palette={palette} icon="close-circle" value={`${avoidedTimes}`} label="Ocasiones evitadas" />
              <StatBox palette={palette} icon="heart" value={`${days}`} label="Días libres" />
            </>
          ) : (
            <>
              <StatBox palette={palette} icon="cash" value={`$${(saved || 0).toFixed(0)}`} label="Ahorrado" />
              <StatBox palette={palette} icon="close-circle" value={`${cigsAvoided}`} label="No consumidos" />
              <StatBox palette={palette} icon="heart" value={`${days}`} label="Días libres" />
            </>
          )}
        </View>

        {nextMilestone && (
          <View style={[styles.milestone, { backgroundColor: palette.card, borderColor: palette.border }]}>
            <Ionicons name="medkit" size={22} color={palette.accent} />
            <View style={{ flex: 1 }}>
              <Text style={{ color: palette.text, fontWeight: '600' }}>
                {kind === 'tiempo' ? 'Próximo hito de tu meta' : 'Próximo hito de salud'}
              </Text>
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
  const [kind, setKind] = useState<'consumo' | 'tiempo'>(profile?.quit_kind ?? 'consumo');
  const [habit, setHabit] = useState(profile?.quit_habit ?? 'fumar');
  const [price, setPrice] = useState((profile?.price_per_pack ?? 0).toString());
  const [cigs, setCigs] = useState((profile?.cigs_per_pack ?? 20).toString());
  const [freq, setFreq] = useState((profile?.quit_freq ?? 1).toString());
  const [mins, setMins] = useState((profile?.quit_minutes ?? 10).toString());

  const KINDS = [
    { t: 'consumo' as const, label: 'Consumo', icon: 'cash', hint: 'Fumar, alcohol, azúcar…' },
    { t: 'tiempo' as const, label: 'Tiempo', icon: 'time', hint: 'Redes, videojuegos…' },
  ];

  // Al abrir el modal, cargamos los datos guardados del perfil
  useEffect(() => {
    if (!visible) return;
    setKind(profile?.quit_kind ?? 'consumo');
    setHabit(profile?.quit_habit ?? 'fumar');
    setPrice((profile?.price_per_pack ?? 0).toString());
    setCigs((profile?.cigs_per_pack ?? 20).toString());
    setFreq((profile?.quit_freq ?? 1).toString());
    setMins((profile?.quit_minutes ?? 10).toString());
  }, [visible]);

  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={onClose}>
      <View style={{ flex: 1, backgroundColor: '#00000088', justifyContent: 'flex-end' }}>
        <View style={[styles.sheet, { backgroundColor: palette.card }]}>
          <ScrollView keyboardShouldPersistTaps="handled">
            <Text style={[styles.sheetTitle, { color: palette.text }]}>Configura tu meta</Text>

            <Text style={[styles.label, { color: palette.textAlt }]}>Tipo de meta</Text>
            <View style={styles.kindRow}>
              {KINDS.map((k) => {
                const active = kind === k.t;
                return (
                  <TouchableOpacity
                    key={k.t}
                    onPress={() => setKind(k.t)}
                    style={[
                      styles.kindBtn,
                      { backgroundColor: active ? palette.accent + '22' : palette.input, borderColor: active ? palette.accent : 'transparent' },
                    ]}
                  >
                    <Ionicons name={k.icon as any} size={20} color={active ? palette.accent : palette.textAlt} />
                    <Text style={{ color: active ? palette.accent : palette.text, fontWeight: '700', marginTop: 6 }}>{k.label}</Text>
                    <Text style={{ color: palette.textAlt, fontSize: 11, marginTop: 2, textAlign: 'center' }}>{k.hint}</Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            <Text style={[styles.label, { color: palette.textAlt }]}>
              {kind === 'tiempo' ? '¿Qué quieres dejar de hacer?' : '¿Qué quieres dejar?'}
            </Text>
            <TextInput
              style={[styles.input, { backgroundColor: palette.input, color: palette.text }]}
              value={habit}
              onChangeText={setHabit}
              placeholder={kind === 'tiempo' ? 'redes, videojuegos, porno...' : 'fumar, azúcar...'}
              placeholderTextColor={palette.textAlt}
            />

            {kind === 'consumo' ? (
              <>
                <Text style={[styles.label, { color: palette.textAlt }]}>Precio por paquete/caja ($)</Text>
                <TextInput keyboardType="numeric" style={[styles.input, { backgroundColor: palette.input, color: palette.text }]} value={price} onChangeText={setPrice} placeholder="0" placeholderTextColor={palette.textAlt} />
                <Text style={[styles.label, { color: palette.textAlt }]}>Unidades por paquete</Text>
                <TextInput keyboardType="numeric" style={[styles.input, { backgroundColor: palette.input, color: palette.text }]} value={cigs} onChangeText={setCigs} placeholder="20" placeholderTextColor={palette.textAlt} />
              </>
            ) : (
              <>
                <Text style={[styles.label, { color: palette.textAlt }]}>¿Cuántas veces al día?</Text>
                <TextInput keyboardType="numeric" style={[styles.input, { backgroundColor: palette.input, color: palette.text }]} value={freq} onChangeText={setFreq} placeholder="1" placeholderTextColor={palette.textAlt} />
                <Text style={[styles.label, { color: palette.textAlt }]}>Minutos en cada ocasión</Text>
                <TextInput keyboardType="numeric" style={[styles.input, { backgroundColor: palette.input, color: palette.text }]} value={mins} onChangeText={setMins} placeholder="10" placeholderTextColor={palette.textAlt} />
                <Text style={{ color: palette.textAlt, fontSize: 12, marginTop: 8 }}>
                  Solo llevaremos la cuenta del tiempo: sin cálculos de dinero.
                </Text>
              </>
            )}

            <View style={{ marginTop: 20 }}>
              <PrimaryButton
                label={profile?.quit_start ? 'Guardar' : 'Empezar hoy'}
                color={palette.accent}
                onPress={() =>
                  onSave({
                    quit_kind: kind,
                    quit_habit: habit,
                    price_per_pack: kind === 'tiempo' ? 0 : parseFloat(price) || 0,
                    cigs_per_pack: kind === 'tiempo' ? 0 : parseInt(cigs) || 20,
                    quit_freq: Math.max(1, parseInt(freq) || 1),
                    quit_minutes: Math.max(1, parseInt(mins) || 10),
                    quit_start: profile?.quit_start ?? new Date().toISOString(),
                  })
                }
              />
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
  content: { flex: 1, paddingHorizontal: 20 },
  header: { padding: 24, paddingTop: 32, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  headerSub: { fontSize: 13, marginTop: 4 },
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
  sheet: { borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 24, maxHeight: '92%' },
  sheetTitle: { fontSize: 22, fontWeight: 'bold', marginBottom: 8 },
  kindRow: { flexDirection: 'row', gap: 10 },
  kindBtn: { flex: 1, padding: 14, borderRadius: 14, borderWidth: 1, alignItems: 'center' },
  label: { fontSize: 13, fontWeight: '600', marginTop: 16, marginBottom: 8 },
  input: { height: 48, borderRadius: 12, paddingHorizontal: 14, fontSize: 16 },
  cancelBtn: { alignItems: 'center', paddingVertical: 12 },
});