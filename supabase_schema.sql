-- Run this once in Supabase -> SQL Editor -> New Query

create table if not exists public.homework_progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  email text,
  progress jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.homework_progress enable row level security;

drop policy if exists "Users can view their own progress" on public.homework_progress;
create policy "Users can view their own progress"
  on public.homework_progress for select
  using (auth.uid() = user_id);

drop policy if exists "Users can insert their own progress" on public.homework_progress;
create policy "Users can insert their own progress"
  on public.homework_progress for insert
  with check (auth.uid() = user_id);

drop policy if exists "Users can update their own progress" on public.homework_progress;
create policy "Users can update their own progress"
  on public.homework_progress for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);
