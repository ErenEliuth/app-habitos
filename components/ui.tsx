import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/utils/theme';
import { lastNDays, todayStr } from '@/utils/date';

// Banner de mensaje reutilizable (error/éxito/info)
export function MessageBanner({
  message,
  type,
}: {
  message: string;
  type: 'error' | 'success' | 'info';
}) {
  const { palette } = useTheme();
  const color =
    type === 'error' ? palette.danger : type === 'success' ? palette.success : palette.accent;
  return (
    <View style={[styles.banner, { backgroundColor: color + '20', borderColor: color + '60' }]}>
      <Text style={[styles.bannerText, { color }]}>{message}</Text>
    </View>
  );
}

// Heatmap estilo GitHub. `data` = set de fechas 'YYYY-MM-DD' completadas.
export function Heatmap({ data, weeks = 12 }: { data: Set<string>; weeks?: number }) {
  const { palette } = useTheme();
  const days = lastNDays(weeks * 7);
  // Agrupar en columnas de 7 (semanas)
  const columns: string[][] = [];
  for (let i = 0; i < days.length; i += 7) columns.push(days.slice(i, i + 7));

  return (
    <View style={styles.heatWrap}>
      {columns.map((col, ci) => (
        <View key={ci} style={styles.heatCol}>
          {col.map((d) => {
            const on = data.has(d);
            return (
              <View
                key={d}
                style={[
                  styles.heatCell,
                  {
                    backgroundColor: on ? palette.accent : palette.input,
                    borderWidth: d === todayStr() ? 1 : 0,
                    borderColor: palette.text,
                  },
                ]}
              />
            );
          })}
        </View>
      ))}
    </View>
  );
}

// Anillo de progreso simple (0..1)
export function ProgressRing({
  progress,
  size = 56,
  stroke = 6,
  color,
  children,
}: {
  progress: number;
  size?: number;
  stroke?: number;
  color: string;
  children?: React.ReactNode;
}) {
  const clamped = Math.max(0, Math.min(1, progress));
  return (
    <View style={[styles.ring, { width: size, height: size, borderRadius: size / 2, borderWidth: stroke, borderColor: color + '33' }]}>
      <View
        style={{
          position: 'absolute',
          left: -stroke,
          top: -stroke,
          right: -stroke,
          bottom: -stroke,
          borderRadius: size / 2,
          borderWidth: stroke,
          borderColor: clamped >= 1 ? color : 'transparent',
        }}
      />
      <View style={{ alignItems: 'center', justifyContent: 'center' }}>{children}</View>
    </View>
  );
}

export function EmptyState({ icon = 'leaf', title, subtitle }: { icon?: string; title: string; subtitle?: string }) {
  const { palette } = useTheme();
  return (
    <View style={{ alignItems: 'center', paddingVertical: 48 }}>
      <Ionicons name={icon as any} size={48} color={palette.textAlt} />
      <Text style={{ color: palette.text, fontWeight: '600', marginTop: 16, fontSize: 16 }}>{title}</Text>
      {subtitle && <Text style={{ color: palette.textAlt, marginTop: 6, textAlign: 'center' }}>{subtitle}</Text>}
    </View>
  );
}

export function PrimaryButton({
  label,
  onPress,
  color,
  disabled,
}: {
  label: string;
  onPress: () => void;
  color: string;
  disabled?: boolean;
}) {
  return (
    <TouchableOpacity
      style={[styles.primaryBtn, { backgroundColor: color, opacity: disabled ? 0.5 : 1 }]}
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.85}
    >
      <Text style={styles.primaryBtnText}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  banner: { padding: 12, borderRadius: 12, marginBottom: 16, borderWidth: 1 },
  bannerText: { fontSize: 14, textAlign: 'center', fontWeight: '500' },
  heatWrap: { flexDirection: 'row', gap: 3 },
  heatCol: { gap: 3 },
  heatCell: { width: 12, height: 12, borderRadius: 3 },
  ring: { alignItems: 'center', justifyContent: 'center' },
  primaryBtn: { height: 50, borderRadius: 12, justifyContent: 'center', alignItems: 'center' },
  primaryBtnText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
});