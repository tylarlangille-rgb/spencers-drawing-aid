-- Spencer's Drawing Aid: run once in the Supabase SQL editor. Safe to run again.
-- Every row and file belongs to one user, and only that user can read or change it.

create table if not exists public.progress (
  user_id uuid primary key default auth.uid() references auth.users on delete cascade,
  data jsonb not null,
  updated_at timestamptz not null default now()
);
create table if not exists public.artworks (
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  id text not null,
  meta jsonb not null,
  updated_at timestamptz not null default now(),
  primary key (user_id, id)
);
alter table public.progress enable row level security;
alter table public.artworks enable row level security;

drop policy if exists "own progress" on public.progress;
create policy "own progress" on public.progress for all to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
drop policy if exists "own artworks" on public.artworks;
create policy "own artworks" on public.artworks for all to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

revoke all on public.progress, public.artworks from anon;
grant select, insert, update, delete on public.progress, public.artworks to authenticated;

-- Private picture storage: art/<user id>/<drawing id>/<file>
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('art', 'art', false, 26214400, array['image/png', 'image/jpeg'])
on conflict (id) do update set public = false, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "own art files" on storage.objects;
create policy "own art files" on storage.objects for all to authenticated
  using (bucket_id = 'art' and (storage.foldername(name))[1] = (select auth.uid())::text)
  with check (bucket_id = 'art' and (storage.foldername(name))[1] = (select auth.uid())::text);

-- Daily limits for the AI teacher, so nobody can run up the bill: 10 per person, 60 in total.
create table if not exists public.critique_use (
  user_id uuid not null references auth.users on delete cascade,
  day date not null default current_date,
  n int not null default 0,
  primary key (user_id, day)
);
alter table public.critique_use enable row level security;
revoke all on public.critique_use from anon, authenticated;

create or replace function public.take_critique() returns boolean
language plpgsql security definer set search_path = '' as $$
declare mine int; total int;
begin
  if auth.uid() is null then return false; end if;
  perform pg_advisory_xact_lock(727401);
  select coalesce(sum(n), 0) into total from public.critique_use where day = current_date;
  select coalesce(max(n), 0) into mine from public.critique_use where day = current_date and user_id = auth.uid();
  if mine >= 10 or total >= 60 then return false; end if;
  insert into public.critique_use (user_id, n) values (auth.uid(), 1)
    on conflict (user_id, day) do update set n = public.critique_use.n + 1;
  return true;
end $$;
revoke all on function public.take_critique() from public, anon;
grant execute on function public.take_critique() to authenticated;
