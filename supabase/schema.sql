-- ============================================================================
-- SifuPaper — Supabase PostgreSQL Schema & Strict Row Level Security (RLS)
-- Run this script in your Supabase project's SQL Editor.
-- ============================================================================

-- Extensions
create extension if not exists "pgcrypto";

-- ----------------------------------------------------------------------------
-- 1. PROFILES TABLE
-- Stores user role ('student', 'teacher', or 'admin'). Defaults to 'student'.
-- ----------------------------------------------------------------------------
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  role text not null default 'student' check (role in ('student', 'teacher', 'admin')),
  full_name text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Helper function to check whether the current authenticated user is an admin.
-- SECURITY DEFINER avoids RLS recursion when policies query public.profiles.
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.profiles
    where id = auth.uid()
      and role = 'admin'
  );
$$;

-- Auto-create profile row on new user signup
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, role)
  values (
    new.id,
    coalesce(new.email, ''),
    'student'
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- ----------------------------------------------------------------------------
-- 2. QUESTIONS TABLE
-- Designed for 2,000+ SPM KSSM questions with fast composite indexing.
-- ----------------------------------------------------------------------------
create table if not exists public.questions (
  id uuid primary key default gen_random_uuid(),
  code text unique,
  subject text not null,
  paper text not null check (paper in ('Paper 1', 'Paper 2')),
  topic text not null,
  year text not null,
  question_bm text not null,
  question_en text not null,
  marks integer not null check (marks > 0 and marks <= 100),
  answer_scheme text not null,
  answer_scheme_en text,
  is_preview boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_questions_subject on public.questions (subject);
create index if not exists idx_questions_paper on public.questions (paper);
create index if not exists idx_questions_year on public.questions (year);
create index if not exists idx_questions_created_at on public.questions (created_at desc);
create index if not exists idx_questions_filter on public.questions (subject, paper, year);
create index if not exists idx_questions_is_preview on public.questions (is_preview) where is_preview = true;

-- ----------------------------------------------------------------------------
-- 3. DAILY USAGE LOGS TABLE (Anti-Scraping / Quota Enforcement)
-- Tracks per-user daily question views (max 100) and worksheet exports (max 5).
-- ----------------------------------------------------------------------------
create table if not exists public.usage_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  usage_date date not null default current_date,
  views_count integer not null default 0,
  exports_count integer not null default 0,
  updated_at timestamptz not null default now(),
  unique (user_id, usage_date)
);

-- ----------------------------------------------------------------------------
-- 4. ENABLE STRICT ROW LEVEL SECURITY (RLS) & ROLE GRANTS
-- ----------------------------------------------------------------------------
grant usage on schema public to anon, authenticated;
grant select on public.questions to anon;
grant select, insert, update, delete on public.questions to authenticated;
grant select, update on public.profiles to authenticated;
grant select, insert, update on public.usage_logs to authenticated;
grant execute on function public.increment_usage(text) to authenticated;

alter table public.profiles enable row level security;
alter table public.questions enable row level security;
alter table public.usage_logs enable row level security;

-- Helper function to fetch the current user's role without RLS recursion
create or replace function public.current_user_role()
returns text
language sql
stable
security definer
set search_path = public
as $$
  select role from public.profiles where id = auth.uid();
$$;

-- Helper function to return the 5 guest preview question IDs without RLS recursion
create or replace function public.preview_question_ids()
returns setof uuid
language sql
stable
security definer
set search_path = public
as $$
  select id
  from public.questions
  order by is_preview desc, created_at asc
  limit 5;
$$;

-- PROFILES POLICIES
drop policy if exists "Users can view their own profile" on public.profiles;
create policy "Users can view their own profile"
  on public.profiles
  for select
  to authenticated
  using (auth.uid() = id or public.is_admin());

drop policy if exists "Users cannot self-escalate role" on public.profiles;
create policy "Users cannot self-escalate role"
  on public.profiles
  for update
  to authenticated
  using (auth.uid() = id or public.is_admin())
  with check (
    public.is_admin()
    or (
      auth.uid() = id
      and role = public.current_user_role()
    )
  );

-- QUESTIONS POLICIES
-- Unauthenticated visitors (anon): can view ONLY 5 preview questions.
drop policy if exists "Anon can view 5 preview questions" on public.questions;
create policy "Anon can view 5 preview questions"
  on public.questions
  for select
  to anon
  using (id in (select public.preview_question_ids()));

-- Authenticated students & teachers: READ-ONLY access to all questions.
drop policy if exists "Authenticated users can read all questions" on public.questions;
create policy "Authenticated users can read all questions"
  on public.questions
  for select
  to authenticated
  using (true);

-- Admins ONLY: INSERT, UPDATE, DELETE access on questions.
drop policy if exists "Only admins can insert questions" on public.questions;
create policy "Only admins can insert questions"
  on public.questions
  for insert
  to authenticated
  with check (public.is_admin());

drop policy if exists "Only admins can update questions" on public.questions;
create policy "Only admins can update questions"
  on public.questions
  for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "Only admins can delete questions" on public.questions;
create policy "Only admins can delete questions"
  on public.questions
  for delete
  to authenticated
  using (public.is_admin());

-- USAGE LOGS POLICIES
drop policy if exists "Users can view their own usage" on public.usage_logs;
create policy "Users can view their own usage"
  on public.usage_logs
  for select
  to authenticated
  using (auth.uid() = user_id or public.is_admin());

drop policy if exists "Users can insert their own usage" on public.usage_logs;
create policy "Users can insert their own usage"
  on public.usage_logs
  for insert
  to authenticated
  with check (auth.uid() = user_id);

drop policy if exists "Users can update their own usage" on public.usage_logs;
create policy "Users can update their own usage"
  on public.usage_logs
  for update
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- ----------------------------------------------------------------------------
-- 5. ATOMIC RPC FOR USAGE QUOTA CHECKING (optional server-side enforcement)
-- ----------------------------------------------------------------------------
create or replace function public.increment_usage(p_type text)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_user_id uuid := auth.uid();
  v_views integer;
  v_exports integer;
begin
  if v_user_id is null then
    raise exception 'Authentication required';
  end if;

  insert into public.usage_logs (user_id, usage_date, views_count, exports_count)
  values (v_user_id, current_date, 0, 0)
  on conflict (user_id, usage_date) do nothing;

  if p_type = 'view' then
    update public.usage_logs
    set views_count = views_count + 1, updated_at = now()
    where user_id = v_user_id and usage_date = current_date and views_count < 100
    returning views_count, exports_count into v_views, v_exports;

    if not found then
      return jsonb_build_object('allowed', false, 'reason', 'daily_view_limit');
    end if;
  elsif p_type = 'export' then
    update public.usage_logs
    set exports_count = exports_count + 1, updated_at = now()
    where user_id = v_user_id and usage_date = current_date and exports_count < 5
    returning views_count, exports_count into v_views, v_exports;

    if not found then
      return jsonb_build_object('allowed', false, 'reason', 'daily_export_limit');
    end if;
  else
    raise exception 'Invalid usage type: %', p_type;
  end if;

  return jsonb_build_object(
    'allowed', true,
    'views_count', v_views,
    'exports_count', v_exports
  );
end;
$$;

-- To promote an owner account to admin after signup:
-- update public.profiles set role = 'admin' where email = 'admin@sifupaper.my';
