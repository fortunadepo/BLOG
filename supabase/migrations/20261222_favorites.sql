-- Welin Etap 2: ulubione opowiadań.
-- Wklej cały plik w SQL Editor w panelu Supabase i uruchom.
-- Treści opowiadań zostają w plikach MDX; tu trzymamy tylko slug.

create table if not exists public.favorites (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  story_slug text not null,
  created_at timestamptz not null default now(),
  constraint favorites_user_story_unique unique (user_id, story_slug),
  constraint favorites_story_slug_format check (story_slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$')
);

comment on table public.favorites is 'Ulubione opowiadania czytelniczki. Jeden wiersz = jeden slug MDX.';

create index if not exists favorites_user_id_created_at_idx
  on public.favorites (user_id, created_at desc);

alter table public.favorites enable row level security;

revoke all on table public.favorites from anon, authenticated;
grant select, insert, delete on table public.favorites to authenticated;

drop policy if exists "favorites_select_own" on public.favorites;
create policy "favorites_select_own"
  on public.favorites
  for select
  to authenticated
  using (auth.uid() = user_id);

drop policy if exists "favorites_insert_own" on public.favorites;
create policy "favorites_insert_own"
  on public.favorites
  for insert
  to authenticated
  with check (auth.uid() = user_id);

drop policy if exists "favorites_delete_own" on public.favorites;
create policy "favorites_delete_own"
  on public.favorites
  for delete
  to authenticated
  using (auth.uid() = user_id);
