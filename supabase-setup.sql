-- ============================================================================
-- Run this SQL in Supabase SQL Editor (Free Tier) for Global Leaderboard
-- ============================================================================

create table if not exists public.leaderboard (
  id bigint generated always as identity primary key,
  player_name text not null check (char_length(player_name) between 1 and 60),
  category text not null,
  quiz_title text not null,
  score integer not null check (score >= 0 and score <= 50000),
  accuracy integer not null check (accuracy >= 0 and accuracy <= 100),
  created_at timestamptz not null default now()
);

alter table public.leaderboard enable row level security;

-- Allow everyone to view the leaderboard
create policy "Public read leaderboard"
on public.leaderboard
for select
to anon, authenticated
using (true);

-- Allow players to submit scores (basic range constraints enforced by table check)
create policy "Public insert leaderboard"
on public.leaderboard
for insert
to anon, authenticated
with check (true);
