-- Site-wide on/off switches set from the admin pages.
--
-- nyttarsbord_revealed: whether the Nyttårsbord card on the home page and the
-- Nyttårsbord lineup on /lineup are shown. Until then the home page shows a
-- "coming soon" card. Toggled on /admin/lineups.
--
-- Locked down like every other table (see enable-rls.sql): only the
-- website's server, using the service-role key, can read or write it.
--
-- Run once in Supabase: Dashboard -> SQL Editor -> paste -> Run.
-- Safe to run again.

create table if not exists public.site_settings (
  key text primary key,
  value jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.site_settings enable row level security;

insert into public.site_settings (key, value)
values ('nyttarsbord_revealed', 'false')
on conflict (key) do nothing;
