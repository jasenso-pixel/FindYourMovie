create table if not exists movie_groups (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  group_name text not null,
  members jsonb not null,
  top_movie text
);

alter table movie_groups enable row level security;

create policy "Anyone can read groups"
  on movie_groups for select
  using (true);

create policy "Anyone can add groups"
  on movie_groups for insert
  with check (true);