import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, TextInput } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useAuth } from '@/utils/auth';
import { useTheme } from '@/utils/theme';
import { PrimaryButton } from '@/components/ui';

const STEPS = [
  { icon: 'leaf', title: 'Bienvenido a Sanctuary', desc: 'Tu espacio para construir hábitos y dejar lo que no te hace bien.' },
  { icon: 'flame', title: 'Construye y mantén rachas', desc: 'Marca tus hábitos cada día y observa crecer tu constancia.' },
  { icon: 'stats-chart', title: 'Mira tu progreso', desc: 'Estadísticas, niveles y logros te motivan a seguir.' },
];

export default function Onboarding() {
  const { palette } = useTheme();
  const { profile, updateProfile } = useAuth();
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [name, setName] = useState(profile?.username ?? '');

  const finish = async () => {
    await updateProfile({ username: name.trim() || null, onboarded: true });
    router.replace('/(tabs)');
  };

  const s = STEPS[step];
  const last = step === STEPS.length - 1;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: palette.background }]}>
      <View style={styles.content}>
        <View style={[styles.iconCircle, { backgroundColor: palette.accent + '20' }]}>
          <Ionicons name={s.icon as any} size={56} color={palette.accent} />
        </View>
        <Text style={[styles.title, { color: palette.text }]}>{s.title}</Text>
        <Text style={[styles.desc, { color: palette.textAlt }]}>{s.desc}</Text>

        {last && (
          <View style={styles.inputWrap}>
            <Text style={[styles.label, { color: palette.textAlt }]}>¿Cómo te llamas? (opcional)</Text>
            <TextInput
              style={[styles.input, { backgroundColor: palette.input, color: palette.text }]}
              placeholder="Tu nombre o alias"
              placeholderTextColor={palette.textAlt}
              value={name}
              onChangeText={setName}
            />
          </View>
        )}

        <View style={styles.dots}>
          {STEPS.map((_, i) => (
            <View key={i} style={[styles.dot, { backgroundColor: i === step ? palette.accent : palette.border }]} />
          ))}
        </View>
      </View>

      <View style={styles.footer}>
        {!last && (
          <TouchableOpacity onPress={finish}>
            <Text style={{ color: palette.textAlt }}>Saltar</Text>
          </TouchableOpacity>
        )}
        <View style={{ flex: 1 }} />
        <TouchableOpacity
          style={[styles.nextBtn, { backgroundColor: palette.accent }]}
          onPress={() => (last ? finish() : setStep((p) => p + 1))}
        >
          <Text style={{ color: '#fff', fontWeight: 'bold' }}>
            {last ? 'Comenzar' : 'Siguiente'}
          </Text>
          {!last && <Ionicons name="arrow-forward" size={18} color="#fff" />}
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 32 },
  iconCircle: { width: 120, height: 120, borderRadius: 60, alignItems: 'center', justifyContent: 'center', marginBottom: 28 },
  title: { fontSize: 26, fontWeight: 'bold', textAlign: 'center' },
  desc: { textAlign: 'center', marginTop: 12, fontSize: 15, lineHeight: 22 },
  inputWrap: { width: '100%', marginTop: 28 },
  label: { fontSize: 13, fontWeight: '600', marginBottom: 8 },
  input: { height: 50, borderRadius: 12, paddingHorizontal: 14, fontSize: 16 },
  dots: { flexDirection: 'row', gap: 8, marginTop: 32 },
  dot: { width: 8, height: 8, borderRadius: 4 },
  footer: { flexDirection: 'row', alignItems: 'center', padding: 24 },
  nextBtn: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 28, paddingVertical: 14, borderRadius: 12 },
});