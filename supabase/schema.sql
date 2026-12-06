-- Apply to the user's Supabase project after its connection is available.
create table if not exists public.learning_progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  data jsonb not null default '{"done":{},"wrong":{},"xp":0}'::jsonb,
  updated_at timestamptz not null default now(),
  constraint learning_progress_data_object check (jsonb_typeof(data) = 'object')
);

alter table public.learning_progress enable row level security;
revoke all on public.learning_progress from anon;
grant select, insert, update on public.learning_progress to authenticated;

create policy "Read own learning progress"
on public.learning_progress for select to authenticated
using ((select auth.uid()) = user_id);

create policy "Create own learning progress"
on public.learning_progress for insert to authenticated
with check ((select auth.uid()) = user_id);

create policy "Update own learning progress"
on public.learning_progress for update to authenticated
using ((select auth.uid()) = user_id)
with check ((select auth.uid()) = user_id);
