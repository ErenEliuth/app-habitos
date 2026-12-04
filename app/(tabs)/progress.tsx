import React, { useMemo } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useHabits } from '@/hooks/useHabits';
import { useAuth } from '@/utils/auth';
import { useTheme } from '@/utils/theme';
import { levelFromXp, currentStreak, bestStreak } from '@/utils/gamification';
import { lastNDays, isScheduled, todayStr, addDays } from '@/utils/date';
import { Heatmap, EmptyState } from '@/components/ui';
import { ACHIEVEMENTS } from '@/constants/achievements';
import { supabase } from '@/utils/supabase';
import { useEffect, useState } from 'react';

export default function ProgressScreen() {
  const { palette } = useTheme();
  const { profile } = useAuth();
  const { habits, logs, loading } = useHabits();
  const [unlocked, setUnlocked] = useState<Set<string>>(new Set());

  useEffect(() => {
    supabase.from('achievements').select('code').then(({ data }) => {
      setUnlocked(new Set((data ?? []).map((a: any) => a.code)));
    });
  }, []);

  const stats = useMemo(() => {
    const build = habits.filter((h) => h.kind === 'build');
    const doneDates = new Set(logs.map((l) => l.completed_date));

    // Cumplimiento últimos 30 días
    const days = lastNDays(30);
    let scheduled = 0;
    let completed = 0;
    days.forEach((d) => {
      build.forEach((h) => {
        if (isScheduled(h.frequency, d)) {
          scheduled++;
          if (logs.some((l) => l.habit_id === h.id && l.completed_date === d)) completed++;
        }
      });
    });
    const rate = scheduled ? Math.round((completed / scheduled) * 100) : 0;

    // Mejor hábito por racha
    const ranked = build
      .map((h) => ({ h, s: currentStreak(h.id, logs, h.frequency), b: bestStreak(h.id, logs, h.frequency) }))
      .sort((a, b) => b.s - a.s);

    return { rate, doneDates, ranked, totalChecks: logs.length };
  }, [habits, logs]);

  if (loading) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: palette.background, justifyContent: 'center' }]}>
        <ActivityIndicator size="large" color={palette.accent} />
      </SafeAreaView>
    );
  }

  const { level, intoLevel, forNext } = levelFromXp(profile?.xp ?? 0);

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: palette.background }]}>
      <ScrollView style={styles.content} contentContainerStyle={{ paddingBottom: 40 }}>
        <Text style={[styles.title, { color: palette.text }]}>Tu Progreso</Text>

        {/* Nivel */}
        <View style={[styles.levelCard, { backgroundColor: palette.card, borderColor: palette.border }]}>
          <View style={[styles.levelBadge, { backgroundColor: palette.accent + '20' }]}>
            <Text style={{ color: palette.accent, fontWeight: 'bold', fontSize: 28 }}>{level}</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={{ color: palette.text, fontWeight: 'bold', fontSize: 16 }}>
              {profile?.username ? `@${profile.username}` : 'Nivel ' + level}
            </Text>
            <Text style={{ color: palette.textAlt, fontSize: 13, marginTop: 2 }}>
              {profile?.xp ?? 0} XP • {forNext - intoLevel} para el nivel {level + 1}
            </Text>
            <View style={[styles.xpBar, { backgroundColor: palette.input, marginTop: 8 }]}>
              <View style={[styles.xpFill, { width: `${(intoLevel / forNext) * 100}%`, backgroundColor: palette.accent }]} />
            </View>
          </View>
        </View>

        {/* Stats rápidas */}
        <View style={styles.statsRow}>
          <MiniStat palette={palette} icon="checkmark-circle" value={`${stats.rate}%`} label="Cumplimiento" />
          <MiniStat palette={palette} icon="repeat" value={`${stats.totalChecks}`} label="Completados" />
          <MiniStat palette={palette} icon="calendar" value={`${stats.ranked[0]?.s ?? 0}`} label="Mejor racha" />
        </View>

        {/* Heatmap */}
        <Text style={[styles.sectionTitle, { color: palette.text }]}>Actividad (12 semanas)</Text>
        {habits.length === 0 ? (
          <EmptyState title="Sin datos todavía" subtitle="Completa hábitos para ver tu actividad" />
        ) : (
          <Heatmap data={stats.doneDates} weeks={12} />
        )}

        {/* Ranking de hábitos */}
        {stats.ranked.length > 0 && (
          <>
            <Text style={[styles.sectionTitle, { color: palette.text }]}>Rachas por hábito</Text>
            {stats.ranked.map(({ h, s, b }) => (
              <View key={h.id} style={[styles.rankRow, { backgroundColor: palette.card, borderColor: palette.border }]}>
                <View style={[styles.iconWrap, { backgroundColor: h.color + '20' }]}>
                  <Ionicons name={(h.icon as any) || 'flash'} size={20} color={h.color} />
                </View>
                <Text style={{ flex: 1, color: palette.text, fontWeight: '600' }}>{h.title}</Text>
                <Text style={{ color: palette.textAlt, fontSize: 13 }}>🔥 {s} · 🏆 {b}</Text>
              </View>
            ))}
          </>
        )}

        {/* Logros */}
        <Text style={[styles.sectionTitle, { color: palette.text }]}>Logros</Text>
        <View style={styles.achGrid}>
          {ACHIEVEMENTS.map((a) => {
            const has = unlocked.has(a.code);
            return (
              <View key={a.code} style={[styles.achItem, { backgroundColor: has ? palette.accent + '15' : palette.card, borderColor: has ? palette.accent : palette.border, opacity: has ? 1 : 0.5 }]}>
                <Ionicons name={a.icon as any} size={28} color={has ? palette.accent : palette.textAlt} />
                <Text style={{ color: palette.text, fontWeight: '600', fontSize: 12, marginTop: 6, textAlign: 'center' }}>{a.title}</Text>
                <Text style={{ color: palette.textAlt, fontSize: 10, textAlign: 'center', marginTop: 2 }}>{a.desc}</Text>
              </View>
            );
          })}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function MiniStat({ palette, icon, value, label }: { palette: any; icon: string; value: string; label: string }) {
  return (
    <View style={[styles.miniStat, { backgroundColor: palette.card, borderColor: palette.border }]}>
      <Ionicons name={icon as any} size={20} color={palette.accent} />
      <Text style={{ color: palette.text, fontWeight: 'bold', fontSize: 18, marginTop: 6 }}>{value}</Text>
      <Text style={{ color: palette.textAlt, fontSize: 11, marginTop: 2 }}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { flex: 1, paddingHorizontal: 20 },
  title: { fontSize: 30, fontWeight: 'bold', paddingTop: 32, marginBottom: 20 },
  levelCard: { flexDirection: 'row', alignItems: 'center', gap: 16, padding: 18, borderRadius: 18, borderWidth: 1 },
  levelBadge: { width: 56, height: 56, borderRadius: 28, alignItems: 'center', justifyContent: 'center' },
  xpBar: { height: 8, borderRadius: 4, overflow: 'hidden' },
  xpFill: { height: '100%', borderRadius: 4 },
  statsRow: { flexDirection: 'row', gap: 10, marginTop: 16 },
  miniStat: { flex: 1, padding: 14, borderRadius: 16, borderWidth: 1, alignItems: 'center' },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', marginTop: 24, marginBottom: 12 },
  rankRow: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12, borderRadius: 14, borderWidth: 1, marginBottom: 10 },
  iconWrap: { padding: 8, borderRadius: 10 },
  achGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  achItem: { width: '47%', padding: 14, borderRadius: 14, borderWidth: 1, alignItems: 'center' },
});