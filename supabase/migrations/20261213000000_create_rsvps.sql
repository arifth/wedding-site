-- RSVP responses. Written only by the `submit-rsvp` Edge Function (service role).
create table if not exists public.rsvps (
  id          uuid primary key default gen_random_uuid(),
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now(),
  name        text not null check (char_length(name) between 1 and 80),
  name_key    text generated always as (lower(btrim(name))) stored,
  guests      smallint not null default 1 check (guests between 1 and 10),
  attending   boolean not null,
  message     text check (message is null or char_length(message) <= 500),
  invited_as  text check (invited_as is null or char_length(invited_as) <= 60)
);

-- One row per guest name: submitting again updates the earlier answer instead of duplicating it.
create unique index if not exists rsvps_name_key_idx on public.rsvps (name_key);

-- RLS on with no policies: the anon and authenticated roles cannot read or write directly.
alter table public.rsvps enable row level security;
