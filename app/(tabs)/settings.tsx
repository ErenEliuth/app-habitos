import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView, Share, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '@/utils/auth';
import { useTheme, ACCENTS, AccentName, ThemeMode } from '@/utils/theme';
import { supabase } from '@/utils/supabase';
import { MessageBanner, PrimaryButton } from '@/components/ui';

export default function SettingsScreen() {
  const { palette, mode, accent, setMode, setAccent } = useTheme();
  const { profile, signOut } = useAuth();
  const [msg, setMsg] = useState<string | null>(null);

  const exportData = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;
      const [habits, logs, anx, ach] = await Promise.all([
        supabase.from('habits').select('*'),
        supabase.from('habit_logs').select('*'),
        supabase.from('anxiety_logs').select('*'),
        supabase.from('achievements').select('*'),
      ]);
      const payload = JSON.stringify(
        { exported_at: new Date().toISOString(), profile, habits: habits.data, logs: logs.data, anxiety: anx.data, achievements: ach.data },
        null,
        2
      );
      await Share.share({ title: 'Sanctuary - Mis datos', message: payload });
      setMsg('Datos exportados y listos para compartir');
    } catch (e: any) {
      setMsg('No se pudo exportar: ' + e.message);
    }
  };

  const confirmSignOut = () => {
    Alert.alert('Cerrar sesión', '¿Seguro que quieres salir?', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Salir', style: 'destructive', onPress: signOut },
    ]);
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: palette.background }]}>
      <ScrollView style={styles.content} contentContainerStyle={{ paddingBottom: 40 }}>
        <Text style={[styles.title, { color: palette.text }]}>Ajustes</Text>
        {msg && <MessageBanner message={msg} type="info" />}

        <Text style={[styles.sectionTitle, { color: palette.text }]}>Apariencia</Text>
        <Text style={[styles.label, { color: palette.textAlt }]}>Modo</Text>
        <View style={styles.seg}>
          {(['light', 'dark', 'system'] as ThemeMode[]).map((m) => (
            <TouchableOpacity key={m} onPress={() => setMode(m)} style={[styles.segBtn, { backgroundColor: mode === m ? palette.accent + '20' : 'transparent' }]}>
              <Ionicons name={(m === 'light' ? 'sunny' : m === 'dark' ? 'moon' : 'phone-portrait') as any} size={18} color={mode === m ? palette.accent : palette.textAlt} />
              <Text style={{ color: mode === m ? palette.accent : palette.textAlt, fontSize: 12, marginTop: 2 }}>
                {m === 'light' ? 'Claro' : m === 'dark' ? 'Oscuro' : 'Auto'}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={[styles.label, { color: palette.textAlt, marginTop: 20 }]}>Color de acento</Text>
        <View style={styles.accentRow}>
          {(Object.keys(ACCENTS) as AccentName[]).map((a) => (
            <TouchableOpacity key={a} onPress={() => setAccent(a)} style={[styles.accentPick, { backgroundColor: ACCENTS[a], borderWidth: accent === a ? 3 : 0, borderColor: palette.text }]} />
          ))}
        </View>

        <Text style={[styles.sectionTitle, { color: palette.text }]}>Datos</Text>
        <TouchableOpacity style={[styles.rowBtn, { backgroundColor: palette.card, borderColor: palette.border }]} onPress={exportData}>
          <Ionicons name="download-outline" size={22} color={palette.accent} />
          <Text style={{ flex: 1, color: palette.text, fontWeight: '600' }}>Exportar mis datos</Text>
          <Ionicons name="chevron-forward" size={18} color={palette.textAlt} />
        </TouchableOpacity>

        <Text style={[styles.sectionTitle, { color: palette.text }]}>Cuenta</Text>
        <View style={[styles.infoRow, { backgroundColor: palette.card, borderColor: palette.border }]}>
          <Text style={{ color: palette.textAlt }}>Usuario</Text>
          <Text style={{ color: palette.text, fontWeight: '600' }}>{profile?.username ?? '—'}</Text>
        </View>

        <View style={{ marginTop: 24 }}>
          <PrimaryButton label="Cerrar sesión" color={palette.danger} onPress={confirmSignOut} />
        </View>

        <Text style={{ color: palette.textAlt, textAlign: 'center', marginTop: 24, fontSize: 12 }}>
          Sanctuary v1.1.0
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { flex: 1, paddingHorizontal: 20 },
  title: { fontSize: 30, fontWeight: 'bold', paddingTop: 32, marginBottom: 12 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', marginTop: 24, marginBottom: 12 },
  label: { fontSize: 13, fontWeight: '600', marginBottom: 8 },
  seg: { flexDirection: 'row', borderRadius: 12, padding: 4, backgroundColor: '#00000020' },
  segBtn: { flex: 1, paddingVertical: 10, alignItems: 'center', borderRadius: 8 },
  accentRow: { flexDirection: 'row', gap: 14 },
  accentPick: { width: 44, height: 44, borderRadius: 22 },
  rowBtn: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 16, borderRadius: 14, borderWidth: 1, marginBottom: 10 },
  infoRow: { flexDirection: 'row', justifyContent: 'space-between', padding: 16, borderRadius: 14, borderWidth: 1 },
});