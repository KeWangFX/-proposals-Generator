create extension if not exists "pgcrypto";

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text not null unique,
  full_name text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.proposals (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  client_company text not null,
  project_title text not null,
  brief_description text not null,
  ai_content jsonb not null,
  pricing jsonb not null,
  total_amount integer not null default 0,
  status text not null default 'draft' check (status in ('draft', 'sent', 'signed', 'paid')),
  signature_data text,
  signed_at timestamptz,
  signer_name text,
  signer_email text,
  stripe_checkout_session_id text,
  paid_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.proposals enable row level security;

create or replace function public.handle_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists set_profiles_updated_at on public.profiles;
create trigger set_profiles_updated_at
before update on public.profiles
for each row
execute function public.handle_updated_at();

drop trigger if exists set_proposals_updated_at on public.proposals;
create trigger set_proposals_updated_at
before update on public.proposals
for each row
execute function public.handle_updated_at();

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data ->> 'full_name', '')
  )
  on conflict (id) do update
    set email = excluded.email,
        full_name = excluded.full_name;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row
execute function public.handle_new_user();

drop policy if exists "profiles_select_own" on public.profiles;
create policy "profiles_select_own"
on public.profiles
for select
to authenticated
using (auth.uid() = id);

drop policy if exists "profiles_update_own" on public.profiles;
create policy "profiles_update_own"
on public.profiles
for update
to authenticated
using (auth.uid() = id);

drop policy if exists "proposals_select_own" on public.proposals;
create policy "proposals_select_own"
on public.proposals
for select
to authenticated
using (auth.uid() = user_id);

drop policy if exists "proposals_insert_own" on public.proposals;
create policy "proposals_insert_own"
on public.proposals
for insert
to authenticated
with check (auth.uid() = user_id);

drop policy if exists "proposals_update_own" on public.proposals;
create policy "proposals_update_own"
on public.proposals
for update
to authenticated
using (auth.uid() = user_id);

drop policy if exists "proposals_delete_own" on public.proposals;
create policy "proposals_delete_own"
on public.proposals
for delete
to authenticated
using (auth.uid() = user_id);

drop policy if exists "proposals_public_read_shared" on public.proposals;
create policy "proposals_public_read_shared"
on public.proposals
for select
to anon
using (status in ('sent', 'signed', 'paid'));
