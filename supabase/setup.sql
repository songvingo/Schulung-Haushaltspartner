-- Einmalig im Supabase SQL Editor ausführen.
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  name text not null default '',
  email text not null default '',
  is_admin boolean not null default false,
  created_at timestamptz not null default now()
);
create table if not exists public.progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  done jsonb not null default '{}'::jsonb,
  ans jsonb not null default '{}'::jsonb,
  ws jsonb not null default '{}'::jsonb,
  last_active timestamptz not null default now()
);
alter table public.profiles enable row level security;
alter table public.progress enable row level security;

create or replace function public.is_admin()
returns boolean language sql security definer set search_path = public stable as $$
  select coalesce((select is_admin from public.profiles where id = auth.uid()), false);
$$;

create policy "profil lesen" on public.profiles for select using (id = auth.uid() or public.is_admin());
create policy "profil name aendern" on public.profiles for update using (id = auth.uid()) with check (id = auth.uid());
revoke update on public.profiles from authenticated, anon;
grant update (name) on public.profiles to authenticated;

create policy "fortschritt lesen" on public.progress for select using (user_id = auth.uid() or public.is_admin());
create policy "fortschritt anlegen" on public.progress for insert with check (user_id = auth.uid());
create policy "fortschritt aendern" on public.progress for update using (user_id = auth.uid()) with check (user_id = auth.uid());

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, name, email)
  values (new.id, coalesce(new.raw_user_meta_data->>'name', ''), coalesce(new.email, ''));
  insert into public.progress (user_id) values (new.id);
  return new;
end; $$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- Geschützter Speicher für die Schulungsinhalte (nur angemeldete Personen dürfen lesen)
insert into storage.buckets (id, name, public) values ('inhalte', 'inhalte', false) on conflict (id) do nothing;
drop policy if exists "inhalte lesen" on storage.objects;
create policy "inhalte lesen" on storage.objects for select to authenticated using (bucket_id = 'inhalte');
