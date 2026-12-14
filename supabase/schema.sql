-- ============================================================================
-- Compi! Private E2EE Schema for Supabase (PostgreSQL + Row Level Security)
-- ============================================================================
-- Every user's financial vault is encrypted on-device with AES-256-GCM before
-- reaching this database. Duo rooms are also end-to-end encrypted using the
-- shared room secret, and only authenticated room members can read/write them.
--
-- How to apply:
--   1. Open your Supabase project -> SQL Editor -> New Query
--   2. Paste this entire file and click "Run"
-- ============================================================================

-- 1. Personal E2EE User Vaults (1 row per authenticated user)
create table if not exists public.user_vaults (
  user_id uuid primary key references auth.users (id) on delete cascade,
  encrypted_payload jsonb not null,
  client_updated_at bigint not null default 0,
  updated_at timestamptz not null default now()
);

alter table public.user_vaults enable row level security;

drop policy if exists "user_vaults_select_own" on public.user_vaults;
create policy "user_vaults_select_own"
  on public.user_vaults
  for select
  to authenticated
  using (auth.uid() = user_id);

drop policy if exists "user_vaults_insert_own" on public.user_vaults;
create policy "user_vaults_insert_own"
  on public.user_vaults
  for insert
  to authenticated
  with check (auth.uid() = user_id);

drop policy if exists "user_vaults_update_own" on public.user_vaults;
create policy "user_vaults_update_own"
  on public.user_vaults
  for update
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "user_vaults_delete_own" on public.user_vaults;
create policy "user_vaults_delete_own"
  on public.user_vaults
  for delete
  to authenticated
  using (auth.uid() = user_id);


-- 2. Private E2EE Duo Rooms & Membership
-- room_hash = SHA-256("compi-duo-room-id-v2:" + roomCode)
-- encrypted_payload = AES-256-GCM ciphertext derived from roomCode
create table if not exists public.duo_members (
  room_hash text not null,
  user_id uuid not null references auth.users (id) on delete cascade,
  joined_at timestamptz not null default now(),
  primary key (room_hash, user_id)
);

create index if not exists idx_duo_members_user on public.duo_members (user_id);

alter table public.duo_members enable row level security;

drop policy if exists "duo_members_select_own" on public.duo_members;
create policy "duo_members_select_own"
  on public.duo_members
  for select
  to authenticated
  using (auth.uid() = user_id);

drop policy if exists "duo_members_insert_own" on public.duo_members;
create policy "duo_members_insert_own"
  on public.duo_members
  for insert
  to authenticated
  with check (auth.uid() = user_id);

drop policy if exists "duo_members_delete_own" on public.duo_members;
create policy "duo_members_delete_own"
  on public.duo_members
  for delete
  to authenticated
  using (auth.uid() = user_id);


create table if not exists public.duo_rooms (
  room_hash text primary key,
  encrypted_payload jsonb not null,
  client_updated_at bigint not null default 0,
  updated_by uuid references auth.users (id) on delete set null,
  updated_at timestamptz not null default now()
);

alter table public.duo_rooms enable row level security;

drop policy if exists "duo_rooms_select_member" on public.duo_rooms;
create policy "duo_rooms_select_member"
  on public.duo_rooms
  for select
  to authenticated
  using (
    exists (
      select 1 from public.duo_members m
      where m.room_hash = duo_rooms.room_hash
        and m.user_id = auth.uid()
    )
  );

drop policy if exists "duo_rooms_insert_member" on public.duo_rooms;
create policy "duo_rooms_insert_member"
  on public.duo_rooms
  for insert
  to authenticated
  with check (
    exists (
      select 1 from public.duo_members m
      where m.room_hash = duo_rooms.room_hash
        and m.user_id = auth.uid()
    )
  );

drop policy if exists "duo_rooms_update_member" on public.duo_rooms;
create policy "duo_rooms_update_member"
  on public.duo_rooms
  for update
  to authenticated
  using (
    exists (
      select 1 from public.duo_members m
      where m.room_hash = duo_rooms.room_hash
        and m.user_id = auth.uid()
    )
  )
  with check (
    exists (
      select 1 from public.duo_members m
      where m.room_hash = duo_rooms.room_hash
        and m.user_id = auth.uid()
    )
  );


-- 3. Automatic updated_at trigger
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_user_vaults_updated_at on public.user_vaults;
create trigger trg_user_vaults_updated_at
  before update on public.user_vaults
  for each row execute function public.set_updated_at();

drop trigger if exists trg_duo_rooms_updated_at on public.duo_rooms;
create trigger trg_duo_rooms_updated_at
  before update on public.duo_rooms
  for each row execute function public.set_updated_at();


-- 4. Enable Supabase Realtime on duo_rooms for instant partner updates
do $$
begin
  if not exists (
    select 1
    from pg_publication_tables
    where pubname = 'supabase_realtime'
      and schemaname = 'public'
      and tablename = 'duo_rooms'
  ) then
    alter publication supabase_realtime add table public.duo_rooms;
  end if;
end $$;
