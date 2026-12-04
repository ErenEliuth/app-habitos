// Catálogo de logros. La lógica de desbloqueo vive en utils/achievements.ts
export type AchievementDef = {
  code: string;
  title: string;
  desc: string;
  icon: string; // nombre Ionicons
};

export const ACHIEVEMENTS: AchievementDef[] = [
  { code: 'first_habit', title: 'Primer paso', desc: 'Creaste tu primer hábito', icon: 'leaf' },
  { code: 'first_check', title: '¡Lo hiciste!', desc: 'Completaste un hábito', icon: 'checkmark-circle' },
  { code: 'streak_3', title: 'En racha', desc: '3 días seguidos', icon: 'flame' },
  { code: 'streak_7', title: 'Una semana', desc: '7 días seguidos', icon: 'calendar' },
  { code: 'streak_30', title: 'Imparable', desc: '30 días seguidos', icon: 'thunderstorm' },
  { code: 'streak_100', title: 'Centurión', desc: '100 días seguidos', icon: 'medal' },
  { code: 'checks_50', title: 'Constancia', desc: '50 hábitos completados', icon: 'repeat' },
  { code: 'checks_200', title: 'Maestro', desc: '200 hábitos completados', icon: 'ribbon' },
  { code: 'level_5', title: 'Ascenso', desc: 'Alcanza el nivel 5', icon: 'trending-up' },
  { code: 'quit_1', title: 'Libre', desc: 'Un día sin tu vicio', icon: 'sunny' },
  { code: 'quit_30', title: 'Renacido', desc: '30 días sin tu vicio', icon: 'partly-sunny' },
  { code: 'early_bird', title: 'Madrugador', desc: 'Completa un hábito antes de las 8am', icon: 'partly-sunny' },
];

export const achievementByCode = (code: string) =>
  ACHIEVEMENTS.find((a) => a.code === code);