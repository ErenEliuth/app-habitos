-- ============================================================
-- Sanctuary - Esquema completo de base de datos
-- Ejecutar en el editor SQL de Supabase.
-- ============================================================

-- ---------- HABITS ----------
create table if not exists public.habits (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade default auth.uid(),
  title text not null,
  color text not null default '#10B981',
  icon text not null default 'flash',
  kind text not null default 'build',         -- 'build' | 'quit'
  frequency jsonb not null default '{"type":"daily","days":[0,1,2,3,4,5,6]}',
  goal numeric,                                -- meta numérica (ej. 2 litros). null = simple sí/no
  goal_unit text,                              -- 'L', 'km', 'reps'...
  stack_after uuid references public.habits(id) on delete set null, -- habit stacking
  reminder_time text,                          -- 'HH:MM'
  archived boolean not null default false,
  created_at timestamptz not null default now()
);

-- ---------- HABIT LOGS ----------
create table if not exists public.habit_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade default auth.uid(),
  habit_id uuid not null references public.habits(id) on delete cascade,
  completed_date date not null default (now() at time zone 'utc')::date,
  amount numeric,                              -- progreso parcial (para metas)
  created_at timestamptz not null default now(),
  unique (habit_id, completed_date)
);

-- ---------- PERFILES / GAMIFICACION ----------
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text,
  xp integer not null default 0,
  quit_start timestamptz,                       -- fecha en que dejó el vicio
  quit_habit text,                              -- 'fumar', 'azucar'...
  price_per_pack numeric not null default 0,    -- para calcular ahorro
  cigs_per_pack integer not null default 20,
  quit_kind text not null default 'consumo',    -- 'consumo' (dinero) | 'tiempo' (solo tiempo)
  quit_freq integer not null default 1,         -- veces al día que lo hacía
  quit_minutes integer not null default 10,     -- minutos por vez
  onboarded boolean not null default false,
  created_at timestamptz not null default now()
);

-- ---------- DIARIO DE ANSIEDAD ----------
create table if not exists public.anxiety_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade default auth.uid(),
  intensity integer not null default 1,         -- 1-10
  note text,
  created_at timestamptz not null default now()
);

-- ---------- LOGROS DESBLOQUEADOS ----------
create table if not exists public.achievements (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade default auth.uid(),
  code text not null,                           -- 'streak_7', 'first_habit'...
  unlocked_at timestamptz not null default now(),
  unique (user_id, code)
);

-- ---------- GYM (se conserva) ----------
create table if not exists public.gym_machines (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade default auth.uid(),
  machine_name text not null,
  is_available boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.gym_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade default auth.uid(),
  exercise_name text not null,
  actual_weight text,
  difficulty text,
  created_at timestamptz not null default now()
);

-- ============================================================
-- ROW LEVEL SECURITY - cada usuario solo ve lo suyo
-- ============================================================
alter table public.habits enable row level security;
alter table public.habit_logs enable row level security;
alter table public.profiles enable row level security;
alter table public.anxiety_logs enable row level security;
alter table public.achievements enable row level security;
alter table public.gym_machines enable row level security;
alter table public.gym_progress enable row level security;

-- habits
drop policy if exists "habits_all" on public.habits;
create policy "habits_all" on public.habits
  using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- habit_logs
drop policy if exists "logs_all" on public.habit_logs;
create policy "logs_all" on public.habit_logs
  using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- profiles
drop policy if exists "profiles_all" on public.profiles;
create policy "profiles_all" on public.profiles
  using (auth.uid() = id) with check (auth.uid() = id);

-- anxiety_logs
drop policy if exists "anxiety_all" on public.anxiety_logs;
create policy "anxiety_all" on public.anxiety_logs
  using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- achievements
drop policy if exists "achievements_all" on public.achievements;
create policy "achievements_all" on public.achievements
  using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- gym_machines
drop policy if exists "gym_machines_all" on public.gym_machines;
create policy "gym_machines_all" on public.gym_machines
  using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- gym_progress
drop policy if exists "gym_progress_all" on public.gym_progress;
create policy "gym_progress_all" on public.gym_progress
  using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- ============================================================
-- Crear perfil automáticamente al registrarse
-- ============================================================
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, username)
  values (new.id, new.raw_user_meta_data->>'username')
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();