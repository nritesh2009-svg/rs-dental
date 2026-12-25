-- R.S. Multispeciality Dental Clinic — Supabase Appointments Setup
-- Run this script once in: Supabase Dashboard -> SQL Editor -> New query

create table if not exists public.appointments (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  phone text not null,
  service text not null,
  preferred_slot text not null,
  note text,
  status text not null default 'pending',
  source text not null default 'website',
  created_at timestamptz not null default now(),
  constraint appointments_name_len check (char_length(trim(full_name)) between 2 and 120),
  constraint appointments_phone_digits check (
    char_length(regexp_replace(phone, '\D', '', 'g')) between 10 and 13
  ),
  constraint appointments_service_len check (char_length(trim(service)) between 1 and 160),
  constraint appointments_slot_len check (char_length(trim(preferred_slot)) between 1 and 120),
  constraint appointments_note_len check (note is null or char_length(note) <= 1000),
  constraint appointments_status_allowed check (status in ('pending', 'confirmed', 'completed', 'cancelled')),
  constraint appointments_source_allowed check (source in ('website'))
);

alter table public.appointments enable row level security;

-- Lock down public access: website visitors may only submit new bookings.
-- They cannot read, update, or delete any saved appointments.
revoke all on table public.appointments from anon;
revoke all on table public.appointments from authenticated;

grant insert (full_name, phone, service, preferred_slot, note, source)
  on table public.appointments to anon, authenticated;

drop policy if exists "Allow public appointment submissions" on public.appointments;

create policy "Allow public appointment submissions"
  on public.appointments
  for insert
  to anon, authenticated
  with check (
    status = 'pending'
    and source = 'website'
    and char_length(trim(full_name)) between 2 and 120
    and char_length(regexp_replace(phone, '\D', '', 'g')) between 10 and 13
    and char_length(trim(service)) between 1 and 160
    and char_length(trim(preferred_slot)) between 1 and 120
    and (note is null or char_length(note) <= 1000)
  );

create index if not exists appointments_created_at_idx
  on public.appointments (created_at desc);

-- View saved bookings anytime inside Supabase Dashboard -> Table Editor -> appointments.
-- Never put a secret / service_role key inside frontend website code.
