-- Moderation switch for the public guestbook: set hidden = true in the Table Editor to remove an entry from the site.
alter table public.rsvps add column if not exists hidden boolean not null default false;
