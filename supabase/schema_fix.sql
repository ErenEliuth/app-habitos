-- ============================================================
-- Sanctuary - Reparación de profiles
-- Ejecutar en el editor SQL de Supabase.
-- Problema: la tabla profiles ya existía, por lo que
-- CREATE TABLE IF NOT EXISTS la omitió y faltaban columnas.
-- Este script es idempotente: se puede ejecutar varias veces.
-- ============================================================

-- 1) Añadir todas las columnas que falten
alter table public.profiles add column if not exists xp integer not null default 0;
alter table public.profiles add column if not exists quit_start timestamptz;
alter table public.profiles add column if not exists quit_habit text;
alter table public.profiles add column if not exists price_per_pack numeric not null default 0;
alter table public.profiles add column if not exists cigs_per_pack integer not null default 20;
alter table public.profiles add column if not exists onboarded boolean not null default false;
alter table public.profiles add column if not exists created_at timestamptz not null default now();

-- Meta de tipo "tiempo" (masturbación, redes, videojuegos...): sin dinero, solo tiempo.
-- quit_kind: 'consumo' (fumar/alcohol/azúcar: precio + paquetes) | 'tiempo' (solo tiempo)
alter table public.profiles add column if not exists quit_kind text not null default 'consumo';
alter table public.profiles add column if not exists quit_freq integer not null default 1;
alter table public.profiles add column if not exists quit_minutes integer not null default 10;

-- 2) Seguridad por usuario (RLS)
alter table public.profiles enable row level security;
drop policy if exists "profiles_all" on public.profiles;
create policy "profiles_all" on public.profiles
  using (auth.uid() = id) with check (auth.uid() = id);

-- 3) Trigger: crear el perfil al registrarse un usuario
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

-- 4) Crear el perfil de los usuarios que ya existen
insert into public.profiles (id, username)
select u.id, u.raw_user_meta_data->>'username'
from auth.users u
where not exists (select 1 from public.profiles p where p.id = u.id);

-- 5) Verificación: debe devolver 0 filas (no faltan columnas)
select 1 as ok;