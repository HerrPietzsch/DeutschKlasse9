-- Einmalig im Supabase SQL Editor des Projekts ausführen.
create table if not exists public.starfighter_scores (
  id uuid primary key default gen_random_uuid(),
  run_id text,
  player_name text not null check (char_length(btrim(player_name)) between 1 and 24),
  avatar_id text not null check (avatar_id in ('nova', 'orion', 'lyra', 'vega', 'comet', 'pulsar')),
  score integer not null check (score between 0 and 1000000000),
  waves_survived integer not null check (waves_survived between 0 and 10000),
  kills integer not null check (kills between 0 and 1000000),
  correct_answers integer not null check (correct_answers between 0 and 1000000),
  created_at timestamptz not null default now()
);

alter table public.starfighter_scores add column if not exists run_id text;
create unique index if not exists starfighter_scores_run_id_unique
  on public.starfighter_scores (run_id);

create index if not exists starfighter_scores_ranking
  on public.starfighter_scores (score desc, created_at asc);

alter table public.starfighter_scores enable row level security;

drop policy if exists starfighter_scores_public_read on public.starfighter_scores;
create policy starfighter_scores_public_read
  on public.starfighter_scores for select to anon, authenticated
  using (true);

drop policy if exists starfighter_scores_public_insert on public.starfighter_scores;
create policy starfighter_scores_public_insert
  on public.starfighter_scores for insert to anon, authenticated
  with check (
    run_id is not null
    and char_length(btrim(player_name)) between 1 and 24
    and avatar_id in ('nova', 'orion', 'lyra', 'vega', 'comet', 'pulsar')
    and score between 0 and 1000000000
    and waves_survived between 0 and 10000
    and kills between 0 and 1000000
    and correct_answers between 0 and 1000000
  );

grant select, insert on public.starfighter_scores to anon, authenticated;
