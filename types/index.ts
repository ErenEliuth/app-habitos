export type Frequency = {
  type: 'daily' | 'weekly';
  days: number[]; // 0=Dom ... 6=Sáb (usado cuando type='weekly')
};

export type ItemType = 'habit' | 'event';

export type Habit = {
  id: string;
  user_id: string;
  title: string;
  color: string;
  icon: string;
  kind: 'build' | 'quit';
  item_type: ItemType;
  start_time: string | null;      // 'HH:MM'
  duration_min: number | null;
  category: string | null;        // Trabajo, Estudio, Salud...
  frequency: Frequency;
  goal: number | null;
  goal_unit: string | null;
  stack_after: string | null;
  reminder_time: string | null;
  archived: boolean;
  created_at: string;
};

export type HabitLog = {
  id: string;
  user_id: string;
  habit_id: string;
  completed_date: string; // YYYY-MM-DD
  amount: number | null;
  created_at: string;
};

export type Profile = {
  id: string;
  username: string | null;
  xp: number;
  quit_start: string | null;
  quit_habit: string | null;
  price_per_pack: number;
  cigs_per_pack: number;
  // Meta de tipo "tiempo" (masturbación, redes, videojuegos...): sin dinero, solo tiempo.
  quit_kind: QuitKind;
  quit_freq: number;      // veces al día que lo hacía (para estimar lo evitado)
  quit_minutes: number;   // minutos por vez
  onboarded: boolean;
  created_at: string;
};

// 'consumo' = fumar, alcohol, azúcar... (hay precio y paquetes)
// 'tiempo'  = solo se mide el tiempo, no el dinero
export type QuitKind = 'consumo' | 'tiempo';

export type AnxietyLog = {
  id: string;
  user_id: string;
  intensity: number;
  note: string | null;
  created_at: string;
};

export type Achievement = {
  id: string;
  user_id: string;
  code: string;
  unlocked_at: string;
};