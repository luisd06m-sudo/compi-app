-- ============================================================================
-- Compi! Private E2EE Schema for Supabase (PostgreSQL + Row Level Security)
-- ============================================================================
-- Idempotent, warning-free SQL script for Supabase SQL Editor.
-- ============================================================================

-- 1. Personal E2EE User Vaults (1 row per authenticated user)
create table if not exists public.user_vaults (
  user_id uuid primary key references auth.users (id) on delete cascade,
  encrypted_payload jsonb not null,
  client_updated_at bigint not null default 0,
  updated_at timestamptz not null default now()
);

alter table public.user_vaults enable row level security;

do $$ begin
  create policy "user_vaults_select_own" on public.user_vaults
    for select to authenticated using (auth.uid() = user_id);
exception when duplicate_object then null; end $$;

do $$ begin
  create policy "user_vaults_insert_own" on public.user_vaults
    for insert to authenticated with check (auth.uid() = user_id);
exception when duplicate_object then null; end $$;

do $$ begin
  create policy "user_vaults_update_own" on public.user_vaults
    for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
exception when duplicate_object then null; end $$;

do $$ begin
  create policy "user_vaults_delete_own" on public.user_vaults
    for delete to authenticated using (auth.uid() = user_id);
exception when duplicate_object then null; end $$;

-- 2. Private E2EE Duo Rooms & Membership
create table if not exists public.duo_members (
  room_hash text not null,
  user_id uuid not null references auth.users (id) on delete cascade,
  joined_at timestamptz not null default now(),
  primary key (room_hash, user_id)
);

create index if not exists idx_duo_members_user on public.duo_members (user_id);
alter table public.duo_members enable row level security;

do $$ begin
  create policy "duo_members_select_own" on public.duo_members
    for select to authenticated using (auth.uid() = user_id);
exception when duplicate_object then null; end $$;

do $$ begin
  create policy "duo_members_insert_own" on public.duo_members
    for insert to authenticated with check (auth.uid() = user_id);
exception when duplicate_object then null; end $$;

do $$ begin
  create policy "duo_members_delete_own" on public.duo_members
    for delete to authenticated using (auth.uid() = user_id);
exception when duplicate_object then null; end $$;

create table if not exists public.duo_rooms (
  room_hash text primary key,
  encrypted_payload jsonb not null,
  client_updated_at bigint not null default 0,
  updated_by uuid references auth.users (id) on delete set null,
  updated_at timestamptz not null default now()
);

alter table public.duo_rooms enable row level security;

do $$ begin
  create policy "duo_rooms_select_member" on public.duo_rooms
    for select to authenticated using (
      exists (select 1 from public.duo_members m where m.room_hash = duo_rooms.room_hash and m.user_id = auth.uid())
    );
exception when duplicate_object then null; end $$;

do $$ begin
  create policy "duo_rooms_insert_member" on public.duo_rooms
    for insert to authenticated with check (
      exists (select 1 from public.duo_members m where m.room_hash = duo_rooms.room_hash and m.user_id = auth.uid())
    );
exception when duplicate_object then null; end $$;

do $$ begin
  create policy "duo_rooms_update_member" on public.duo_rooms
    for update to authenticated
    using (exists (select 1 from public.duo_members m where m.room_hash = duo_rooms.room_hash and m.user_id = auth.uid()))
    with check (exists (select 1 from public.duo_members m where m.room_hash = duo_rooms.room_hash and m.user_id = auth.uid()));
exception when duplicate_object then null; end $$;

-- 3. Automatic updated_at trigger
create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

do $$ begin
  create trigger trg_user_vaults_updated_at
    before update on public.user_vaults
    for each row execute function public.set_updated_at();
exception when duplicate_object then null; end $$;

do $$ begin
  create trigger trg_duo_rooms_updated_at
    before update on public.duo_rooms
    for each row execute function public.set_updated_at();
exception when duplicate_object then null; end $$;

-- 4. Enable Supabase Realtime on duo_rooms
do $$ begin
  alter publication supabase_realtime add table public.duo_rooms;
exception when others then null; end $$;

-- 5. Self-service permanent account deletion RPC
-- Lets an authenticated user permanently delete their own vault, Duo memberships, and auth account.
create or replace function public.delete_own_account()
returns void
language plpgsql
security definer
set search_path = public, auth
as $$
declare
  uid uuid := auth.uid();
begin
  if uid is null then
    raise exception 'NOT_AUTHENTICATED';
  end if;
  delete from public.duo_members where user_id = uid;
  delete from public.user_vaults where user_id = uid;
  delete from auth.users where id = uid;
end;
$$;

revoke all on function public.delete_own_account() from public;
grant execute on function public.delete_own_account() to authenticated;

