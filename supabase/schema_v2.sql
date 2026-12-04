-- ============================================================
-- Sanctuary v1.2 - Agenda y Rutinas
-- Ejecutar en el editor SQL de Supabase (junto al schema.sql anterior).
-- ============================================================

-- item_type: 'habit' = tarea marcable · 'event' = evento/rutina con hora
-- start_time: 'HH:MM' (hora de inicio en la agenda)
-- duration_min: duración estimada en minutos
alter table public.habits
  add column if not exists item_type text not null default 'habit',
  add column if not exists start_time text,
  add column if not exists duration_min integer default 60;

-- Las rutinas también pueden tener una categoría (Trabajo, Estudio, Salud...)
alter table public.habits
  add column if not exists category text;

-- Índices para consultas por fecha
create index if not exists habit_logs_date_idx on public.habit_logs (completed_date);
create index if not exists habits_user_idx on public.habits (user_id);