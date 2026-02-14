-- ============================================================
-- GroceryBudgetAI — Supabase Database Schema + RLS Policies
-- Run this SQL in Supabase SQL Editor (Dashboard → SQL Editor)
-- ============================================================

-- 1) PROFILES — auto-created when a user signs up
create table if not exists public.profiles (
  id         uuid primary key references auth.users on delete cascade,
  full_name  text,
  created_at timestamptz default now()
);

-- Trigger: auto-insert a profile row on signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, full_name)
  values (new.id, new.raw_user_meta_data ->> 'full_name');
  return new;
end;
$$ language plpgsql security definer;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- 2) BUDGETS — each user sets a weekly grocery budget
create table if not exists public.budgets (
  id            uuid primary key default gen_random_uuid(),
  user_id       uuid references auth.users on delete cascade not null,
  weekly_budget numeric not null default 100,
  currency      text    not null default 'USD',
  start_date    date    not null default current_date,
  created_at    timestamptz default now()
);

-- 3) TRANSACTIONS — grocery purchase entries
create table if not exists public.transactions (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid references auth.users on delete cascade not null,
  txn_date   date    not null default current_date,
  store      text,
  category   text,
  total      numeric not null default 0,
  payment    text    default 'Cash',
  created_at timestamptz default now()
);

-- 4) MODEL_PREDICTIONS — stored forecast results
create table if not exists public.model_predictions (
  id               uuid primary key default gen_random_uuid(),
  user_id          uuid references auth.users on delete cascade not null,
  horizon          text    not null default 'week',
  predicted_total  numeric not null,
  confidence_lower numeric,
  confidence_upper numeric,
  created_at       timestamptz default now(),
  model_version    text default 'v1'
);

-- ============================================================
-- ROW LEVEL SECURITY — users can only access their own rows
-- ============================================================

-- Enable RLS on all tables
alter table public.profiles          enable row level security;
alter table public.budgets           enable row level security;
alter table public.transactions      enable row level security;
alter table public.model_predictions enable row level security;

-- Profiles
create policy "Users can view own profile"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = id);

-- Budgets
create policy "Users can view own budgets"
  on public.budgets for select
  using (auth.uid() = user_id);

create policy "Users can insert own budgets"
  on public.budgets for insert
  with check (auth.uid() = user_id);

create policy "Users can update own budgets"
  on public.budgets for update
  using (auth.uid() = user_id);

create policy "Users can delete own budgets"
  on public.budgets for delete
  using (auth.uid() = user_id);

-- Transactions
create policy "Users can view own transactions"
  on public.transactions for select
  using (auth.uid() = user_id);

create policy "Users can insert own transactions"
  on public.transactions for insert
  with check (auth.uid() = user_id);

create policy "Users can update own transactions"
  on public.transactions for update
  using (auth.uid() = user_id);

create policy "Users can delete own transactions"
  on public.transactions for delete
  using (auth.uid() = user_id);

-- Model Predictions
create policy "Users can view own predictions"
  on public.model_predictions for select
  using (auth.uid() = user_id);

create policy "Users can insert own predictions"
  on public.model_predictions for insert
  with check (auth.uid() = user_id);

-- ============================================================
-- INDEXES for performance
-- ============================================================
create index if not exists idx_transactions_user_date
  on public.transactions (user_id, txn_date desc);

create index if not exists idx_budgets_user
  on public.budgets (user_id);

create index if not exists idx_predictions_user
  on public.model_predictions (user_id, created_at desc);
