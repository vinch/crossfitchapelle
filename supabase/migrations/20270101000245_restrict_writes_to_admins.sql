-- Only administrators can change the schedules and the course types.
-- Everybody can still read them.

-- 1. Who is an administrator. The API can only tell a signed-in account about
--    itself; the list is changed from the Supabase dashboard (SQL editor).
create table public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade
);

alter table public.admins enable row level security;

-- Supabase grants everything to these two roles by default.
revoke all on public.admins from anon, authenticated;
grant select on public.admins to authenticated;

create policy "Own admin row" on public.admins
  for select to authenticated
  using (user_id = (select auth.uid()));

-- The accounts that exist today. The date keeps out any account created between
-- the check of that list and the day this migration runs.
insert into public.admins (user_id)
select id from auth.users where created_at < '2027-01-01';

-- 2. Is the caller an administrator? SECURITY INVOKER: the policy above is
--    enough, no need to bypass row level security.
create function public.is_admin()
returns boolean
language sql
stable
security invoker
set search_path = ''
as $$
  select exists (
    select 1 from public.admins where user_id = (select auth.uid())
  );
$$;

-- PUBLIC alone is not enough: Supabase also grants EXECUTE to each role.
revoke execute on function public.is_admin() from public, anon;
grant execute on function public.is_admin() to authenticated;

-- 3. The two write policies.
drop policy "Authenticated write access" on public.schedules;
create policy "Admin write access" on public.schedules
  for all to authenticated
  using ((select public.is_admin()))
  with check ((select public.is_admin()));

drop policy "Authenticated write access" on public.course_types;
create policy "Admin write access" on public.course_types
  for all to authenticated
  using ((select public.is_admin()))
  with check ((select public.is_admin()));

-- 4. Reported by the Security Advisor.
alter function public.update_updated_at_column() set search_path = '';
