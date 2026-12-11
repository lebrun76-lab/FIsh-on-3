-- "Request a spot" (spots and Where to go pages). Visitors give a spot name and an email, and optionally a region.
-- Written by the site's /api/spot-requests route with the service role. No public access: RLS on, no policies,
-- and no grants to anon or authenticated. Read it in the Supabase dashboard (Table editor) until email is set up.
create table if not exists public.spot_requests (
  id         uuid primary key default gen_random_uuid(),
  spot_name  text not null check (char_length(spot_name) between 2 and 120),
  email      text not null check (char_length(email) between 5 and 254),
  region     text check (region is null or char_length(region) <= 60),
  note       text check (note is null or char_length(note) <= 500),
  created_at timestamptz not null default now()
);
create index if not exists spot_requests_created_idx on public.spot_requests (created_at desc);
alter table public.spot_requests enable row level security;
revoke all on public.spot_requests from anon, authenticated;
