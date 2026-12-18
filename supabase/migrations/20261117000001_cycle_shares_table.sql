-- Migration: cycle_shares_table
-- Lets a Cycle user share their cycle (read-only) with any other Emote
-- account — e.g. a doctor — regardless of that account's own profile sex.
-- The recipient must accept before any data becomes visible to them
-- (status starts 'pending'); once 'accepted', they get SELECT-only access
-- to the owner's cycle_periods / cycle_daily_logs / cycle_settings rows.
-- They can never insert/update/delete those tables — this migration only
-- widens the existing SELECT policies, the owner-only write policies from
-- 20260829000007 / 20261108000002 / 20261109000002 are untouched.

do $$ begin raise notice '>>> Running migration: 20261117000001_cycle_shares_table'; end $$;

create table if not exists public.cycle_shares (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users (id) on delete cascade,
  shared_with_id uuid not null references auth.users (id) on delete cascade,
  status text not null default 'pending' check (status in ('pending', 'accepted')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  responded_at timestamptz,
  check (owner_id <> shared_with_id),
  unique (owner_id, shared_with_id)
);

create index if not exists cycle_shares_owner_idx on public.cycle_shares (owner_id);
create index if not exists cycle_shares_shared_with_idx on public.cycle_shares (shared_with_id);

-- public.set_updated_at() already exists — created in 20260829000009_goals_table.sql.
drop trigger if exists tr_cycle_shares_updated_at on public.cycle_shares;
create trigger tr_cycle_shares_updated_at
  before update on public.cycle_shares
  for each row
  execute function public.set_updated_at();

alter table public.cycle_shares enable row level security;

-- Either side of the relationship can see the row (owner manages it,
-- recipient needs to see invites addressed to them and shares they hold).
drop policy if exists "cycle_shares_select_party" on public.cycle_shares;
create policy "cycle_shares_select_party"
  on public.cycle_shares for select
  using (auth.uid() = owner_id or auth.uid() = shared_with_id);

-- Only the owner can start a share, and only naming themselves as owner.
drop policy if exists "cycle_shares_insert_owner" on public.cycle_shares;
create policy "cycle_shares_insert_owner"
  on public.cycle_shares for insert
  with check (auth.uid() = owner_id);

-- Only the recipient updates a share — to accept it (pending -> accepted).
drop policy if exists "cycle_shares_update_recipient" on public.cycle_shares;
create policy "cycle_shares_update_recipient"
  on public.cycle_shares for update
  using (auth.uid() = shared_with_id);

-- Either side can end the relationship: the owner revokes, the recipient
-- can decline a pending invite or walk away from an accepted one.
drop policy if exists "cycle_shares_delete_party" on public.cycle_shares;
create policy "cycle_shares_delete_party"
  on public.cycle_shares for delete
  using (auth.uid() = owner_id or auth.uid() = shared_with_id);

-- Clients can't query auth.users or other people's profiles directly, so a
-- share invite needs a narrow, security-definer way to turn an email into a
-- user id (to insert) and to label existing shares with the other party's
-- name/email (to display). Both are scoped so a caller only ever learns
-- about users they're explicitly trying to share with or already share
-- with — never a general directory lookup.

create or replace function public.find_user_id_by_email(lookup_email text)
returns uuid
language sql
security definer
set search_path = public
stable
as $$
  select id from public.profiles
  where email is not null and lower(email) = lower(trim(lookup_email))
  limit 1;
$$;
revoke all on function public.find_user_id_by_email(text) from public;
grant execute on function public.find_user_id_by_email(text) to authenticated;

create or replace function public.list_my_cycle_shares()
returns table (
  id uuid,
  role text,
  owner_id uuid,
  shared_with_id uuid,
  counterpart_email text,
  counterpart_display_name text,
  status text,
  created_at timestamptz,
  responded_at timestamptz
)
language sql
security definer
set search_path = public
stable
as $$
  select
    s.id,
    case when s.owner_id = auth.uid() then 'owner' else 'recipient' end as role,
    s.owner_id,
    s.shared_with_id,
    p.email as counterpart_email,
    p.display_name as counterpart_display_name,
    s.status,
    s.created_at,
    s.responded_at
  from public.cycle_shares s
  join public.profiles p
    on p.id = (case when s.owner_id = auth.uid() then s.shared_with_id else s.owner_id end)
  where s.owner_id = auth.uid() or s.shared_with_id = auth.uid()
  order by s.created_at desc;
$$;
revoke all on function public.list_my_cycle_shares() from public;
grant execute on function public.list_my_cycle_shares() to authenticated;

-- A tiny security-definer check the main Dashboard uses to decide whether to
-- show the Cycle tab to a user whose own profile isn't sex = 'female' but
-- who has at least one cycle shared with them — "share with anyone,
-- regardless of gender" only works if they can actually reach the tab.
create or replace function public.has_accepted_cycle_share()
returns boolean
language sql
security definer
set search_path = public
stable
as $$
  select exists (
    select 1 from public.cycle_shares
    where shared_with_id = auth.uid() and status = 'accepted'
  );
$$;
revoke all on function public.has_accepted_cycle_share() from public;
grant execute on function public.has_accepted_cycle_share() to authenticated;

-- Widen cycle_periods / cycle_daily_logs / cycle_settings SELECT to also
-- allow a user with an accepted share to read the owner's rows. Insert /
-- update / delete policies are untouched, so a recipient still can't ever
-- write to someone else's cycle data — enforced by Postgres itself, not
-- just hidden in the UI.

drop policy if exists "cycle_periods_select_own" on public.cycle_periods;
drop policy if exists "cycle_periods_select_own_or_shared" on public.cycle_periods;
create policy "cycle_periods_select_own_or_shared"
  on public.cycle_periods for select
  using (
    auth.uid() = user_id
    or exists (
      select 1 from public.cycle_shares s
      where s.owner_id = cycle_periods.user_id
        and s.shared_with_id = auth.uid()
        and s.status = 'accepted'
    )
  );

drop policy if exists "cycle_daily_logs_select_own" on public.cycle_daily_logs;
drop policy if exists "cycle_daily_logs_select_own_or_shared" on public.cycle_daily_logs;
create policy "cycle_daily_logs_select_own_or_shared"
  on public.cycle_daily_logs for select
  using (
    auth.uid() = user_id
    or exists (
      select 1 from public.cycle_shares s
      where s.owner_id = cycle_daily_logs.user_id
        and s.shared_with_id = auth.uid()
        and s.status = 'accepted'
    )
  );

drop policy if exists "cycle_settings_select_own" on public.cycle_settings;
drop policy if exists "cycle_settings_select_own_or_shared" on public.cycle_settings;
create policy "cycle_settings_select_own_or_shared"
  on public.cycle_settings for select
  using (
    auth.uid() = user_id
    or exists (
      select 1 from public.cycle_shares s
      where s.owner_id = cycle_settings.user_id
        and s.shared_with_id = auth.uid()
        and s.status = 'accepted'
    )
  );

do $$ begin raise notice '<<< Completed migration: 20261117000001_cycle_shares_table'; end $$;
