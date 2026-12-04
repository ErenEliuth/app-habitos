import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useTheme } from '@/utils/theme';

// Ejercicio de respiración 4-4-6 (inhalar / sostener / exhalar)
export function BreathingExercise() {
  const { palette } = useTheme();
  const [active, setActive] = useState(false);
  const [phase, setPhase] = useState<'inhale' | 'hold' | 'exhale'>('inhale');
  const [scale, setScale] = useState(1);
  const timer = useRef<any>(null);

  useEffect(() => {
    if (!active) { setScale(1); return; }
    let ticks = 0;
    const run = () => {
      setPhase('inhale'); setScale(1.4);
      timer.current = setTimeout(() => {
        setPhase('hold');
        timer.current = setTimeout(() => {
          setPhase('exhale'); setScale(1);
          timer.current = setTimeout(run, 6000);
        }, 4000);
      }, 4000);
    };
    run();
    return () => clearTimeout(timer.current);
  }, [active]);

  const label = phase === 'inhale' ? 'Inhala' : phase === 'hold' ? 'Sostén' : 'Exhala';

  return (
    <View style={[styles.wrap, { backgroundColor: palette.card, borderColor: palette.border }]}>
      <Text style={[styles.hint, { color: palette.textAlt }]}>Respira con calma</Text>
      <View style={styles.circleWrap}>
        <View style={[styles.circle, { backgroundColor: palette.accent + '22', borderColor: palette.accent, transform: [{ scale }] }]} />
        <Text style={[styles.phase, { color: palette.text }]}>{active ? label : 'Listo'}</Text>
      </View>
      <TouchableOpacity
        style={[styles.btn, { backgroundColor: active ? palette.danger : palette.accent }]}
        onPress={() => setActive((a) => !a)}
      >
        <Text style={styles.btnText}>{active ? 'Detener' : 'Comenzar'}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { padding: 20, borderRadius: 20, borderWidth: 1, alignItems: 'center', marginTop: 16 },
  hint: { fontSize: 13, marginBottom: 8 },
  circleWrap: { height: 180, justifyContent: 'center', alignItems: 'center' },
  circle: { position: 'absolute', width: 140, height: 140, borderRadius: 70, borderWidth: 3 },
  phase: { fontSize: 20, fontWeight: 'bold' },
  btn: { paddingHorizontal: 32, paddingVertical: 12, borderRadius: 12, marginTop: 8 },
  btnText: { color: '#fff', fontWeight: 'bold', fontSize: 15 },
});