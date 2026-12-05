// Utilidades de fecha sin dependencias. Trabajan con 'YYYY-MM-DD' en UTC.

export const todayStr = (): string => new Date().toISOString().split('T')[0];

export const dateStr = (d: Date): string => d.toISOString().split('T')[0];

export const addDays = (str: string, n: number): string => {
  const d = new Date(str + 'T00:00:00Z');
  d.setUTCDate(d.getUTCDate() + n);
  return dateStr(d);
};

export const dayOfWeek = (str: string): number => new Date(str + 'T00:00:00Z').getUTCDay();

// Lista de los últimos N días (más reciente al final), como 'YYYY-MM-DD'.
export const lastNDays = (n: number): string[] => {
  const out: string[] = [];
  const today = todayStr();
  for (let i = n - 1; i >= 0; i--) out.push(addDays(today, -i));
  return out;
};

// ¿El hábito toca hoy según su frecuencia?
export const isScheduled = (
  frequency: { type: 'daily' | 'weekly'; days: number[] } | null | undefined,
  str: string
): boolean => {
  if (!frequency) return true;
  if (frequency.type === 'daily') return true;
  return Array.isArray(frequency.days) && frequency.days.includes(dayOfWeek(str));
};

// Días transcurridos desde una fecha ISO (timestamptz) hasta ahora.
export const daysSince = (iso: string | null): number => {
  if (!iso) return 0;
  const start = new Date(iso).getTime();
  return Math.max(0, Math.floor((Date.now() - start) / 86400000));
};

export const formatDuration = (iso: string | null) => {
  const ms = iso ? Math.max(0, Date.now() - new Date(iso).getTime()) : 0;
  const totalSec = Math.floor(ms / 1000);
  const days = Math.floor(totalSec / 86400);
  const hours = Math.floor((totalSec % 86400) / 3600);
  const mins = Math.floor((totalSec % 3600) / 60);
  const secs = totalSec % 60;
  return { days, hours, mins, secs };
};