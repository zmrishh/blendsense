-- ===================================================================
-- BlendSense AI — Supabase Schema
-- Run this in the Supabase SQL Editor
-- ===================================================================

-- Enable extensions
create extension if not exists "uuid-ossp";

-- ===================================================================
-- USERS
-- ===================================================================
create table if not exists public.users (
  id uuid primary key default uuid_generate_v4(),
  clerk_id text unique not null,
  email text unique not null,
  name text,
  avatar_url text,
  plan text not null default 'free' check (plan in ('free', 'pro', 'studio')),
  analyses_used_today integer not null default 0,
  last_analysis_date date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Reset daily analysis count at midnight UTC
create or replace function reset_daily_analyses()
returns void language plpgsql as $$
begin
  update public.users
  set analyses_used_today = 0
  where last_analysis_date < current_date;
end;
$$;

-- ===================================================================
-- ANALYSES
-- ===================================================================
create table if not exists public.analyses (
  id text primary key,                         -- nanoid from app
  user_id uuid references public.users(id) on delete set null,
  image_url text not null,
  thumbnail_url text,
  cloudinary_public_id text,
  image_deleted boolean not null default false,
  overall_score integer not null check (overall_score between 0 and 100),
  blend_score integer not null check (blend_score between 0 and 100),
  symmetry_score integer not null check (symmetry_score between 0 and 100),
  precision_score integer not null check (precision_score between 0 and 100),
  lighting_score integer not null check (lighting_score between 0 and 100),
  camera_readiness_score integer not null check (camera_readiness_score between 0 and 100),
  style_detected text not null,
  style_confidence integer not null default 80 check (style_confidence between 0 and 100),
  style_tags text[] not null default '{}',
  strengths text[] not null default '{}',
  improvements text[] not null default '{}',
  detailed_feedback jsonb not null default '{}',
  heatmap_regions jsonb not null default '[]',
  is_saved boolean not null default false,
  created_at timestamptz not null default now()
);

-- Index for user history queries
create index if not exists analyses_user_id_created_at on public.analyses(user_id, created_at desc);

-- ===================================================================
-- SAVED LOOKS
-- ===================================================================
create table if not exists public.saved_looks (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.users(id) on delete cascade,
  analysis_id text not null references public.analyses(id) on delete cascade,
  name text not null default 'Saved Look',
  created_at timestamptz not null default now(),
  unique(user_id, analysis_id)
);

-- ===================================================================
-- SUBSCRIPTIONS
-- ===================================================================
create table if not exists public.subscriptions (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.users(id) on delete cascade,
  stripe_subscription_id text unique,
  plan text not null default 'free' check (plan in ('free', 'pro', 'studio')),
  status text not null default 'active' check (status in ('active', 'canceled', 'past_due')),
  current_period_end timestamptz,
  created_at timestamptz not null default now()
);

-- ===================================================================
-- ROW LEVEL SECURITY
-- ===================================================================
alter table public.users enable row level security;
alter table public.analyses enable row level security;
alter table public.saved_looks enable row level security;
alter table public.subscriptions enable row level security;

-- Users: can only read/update own row
create policy "users_select_own" on public.users
  for select using (clerk_id = auth.jwt() ->> 'sub');

create policy "users_update_own" on public.users
  for update using (clerk_id = auth.jwt() ->> 'sub');

-- Analyses: users can read own analyses; unauthenticated can insert
create policy "analyses_select_own" on public.analyses
  for select using (
    user_id is null or
    user_id = (select id from public.users where clerk_id = auth.jwt() ->> 'sub')
  );

create policy "analyses_insert_any" on public.analyses
  for insert with check (true);  -- controlled at app layer

-- Saved looks: users can CRUD own
create policy "saved_looks_own" on public.saved_looks
  for all using (
    user_id = (select id from public.users where clerk_id = auth.jwt() ->> 'sub')
  );

-- Subscriptions: users can read own
create policy "subscriptions_select_own" on public.subscriptions
  for select using (
    user_id = (select id from public.users where clerk_id = auth.jwt() ->> 'sub')
  );

-- ===================================================================
-- TRIGGERS
-- ===================================================================

-- Auto-update updated_at
create or replace function update_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger users_updated_at
  before update on public.users
  for each row execute function update_updated_at();
