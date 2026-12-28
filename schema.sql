-- JOBLINK KENYA initial schema.
-- Apply in Supabase SQL Editor after creating a new project.
create extension if not exists pgcrypto;

create type public.user_role as enum ('job_seeker','employer','admin');
create type public.account_state as enum ('payment_pending','pending','active','suspended');
create type public.job_state as enum ('draft','pending_review','published','rejected','closed','expired');
create type public.application_state as enum ('submitted','viewed','shortlisted','interview','rejected','withdrawn');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  email text not null,
  phone text,
  role public.user_role not null,
  account_status public.account_state not null default 'pending',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.employers (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null unique references public.profiles(id) on delete cascade,
  company_name text not null,
  registration_number text,
  website text,
  industry text,
  county text,
  description text,
  verification_status text not null default 'pending' check (verification_status in ('pending','verified','rejected')),
  created_at timestamptz not null default now()
);

create table public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  slug text not null unique
);

create table public.counties (
  id serial primary key,
  name text not null unique
);

insert into public.counties(name) values
('Baringo'),('Bomet'),('Bungoma'),('Busia'),('Elgeyo-Marakwet'),('Embu'),('Garissa'),('Homa Bay'),('Isiolo'),('Kajiado'),('Kakamega'),('Kericho'),('Kiambu'),('Kilifi'),('Kirinyaga'),('Kisii'),('Kisumu'),('Kitui'),('Kwale'),('Laikipia'),('Lamu'),('Machakos'),('Makueni'),('Mandera'),('Marsabit'),('Meru'),('Migori'),('Mombasa'),('Murang''a'),('Nairobi'),('Nakuru'),('Nandi'),('Narok'),('Nyamira'),('Nyandarua'),('Nyeri'),('Samburu'),('Siaya'),('Taita-Taveta'),('Tana River'),('Tharaka-Nithi'),('Trans Nzoia'),('Turkana'),('Uasin Gishu'),('Vihiga'),('Wajir'),('West Pokot')
on conflict do nothing;

insert into public.categories(name,slug) values
('Graduate jobs','graduate-jobs'),('Government','government'),('Teaching','teaching'),
('Healthcare','healthcare'),('Remote jobs','remote-jobs'),('NGO & development','ngo-development'),
('Private sector','private-sector'),('Internships','internships')
on conflict do nothing;

create table public.jobs (
  id uuid primary key default gen_random_uuid(),
  employer_id uuid not null references public.employers(id) on delete cascade,
  title text not null,
  company_name text not null,
  county text not null,
  category text not null,
  job_type text not null,
  workplace text not null default 'On-site',
  salary_display text,
  description text not null,
  requirements text,
  deadline date,
  status public.job_state not null default 'pending_review',
  verified boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.payments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete restrict,
  amount integer not null check (amount = 500),
  currency text not null default 'KES',
  phone text not null,
  merchant_request_id text unique,
  checkout_request_id text unique,
  mpesa_receipt text unique,
  result_code integer,
  status text not null default 'pending' check (status in ('pending','succeeded','failed','cancelled')),
  created_at timestamptz not null default now(),
  confirmed_at timestamptz
);

create table public.applications (
  id uuid primary key default gen_random_uuid(),
  job_id uuid not null references public.jobs(id) on delete cascade,
  applicant_id uuid not null references public.profiles(id) on delete cascade,
  cover_note text,
  status public.application_state not null default 'submitted',
  created_at timestamptz not null default now(),
  unique(job_id,applicant_id)
);

create table public.cv_documents (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  storage_path text not null,
  original_filename text not null,
  mime_type text not null,
  created_at timestamptz not null default now()
);

create table public.saved_jobs (
  user_id uuid not null references public.profiles(id) on delete cascade,
  job_id uuid not null references public.jobs(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key(user_id,job_id)
);

create table public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  body text not null,
  read_at timestamptz,
  created_at timestamptz not null default now()
);

create table public.job_reports (
  id uuid primary key default gen_random_uuid(),
  reporter_id uuid references public.profiles(id) on delete set null,
  job_id uuid not null references public.jobs(id) on delete cascade,
  reason text not null,
  details text,
  status text not null default 'open',
  created_at timestamptz not null default now()
);

-- Helper function: checks whether the current user is an administrator.
-- Provision the first admin manually through a trusted server-side process.
create or replace function public.is_admin()
returns boolean language sql stable security definer
set search_path = public
as $$ select exists(select 1 from public.profiles where id=auth.uid() and role='admin'); $$;

alter table public.profiles enable row level security;
alter table public.employers enable row level security;
alter table public.categories enable row level security;
alter table public.counties enable row level security;
alter table public.jobs enable row level security;
alter table public.payments enable row level security;
alter table public.applications enable row level security;
alter table public.cv_documents enable row level security;
alter table public.saved_jobs enable row level security;
alter table public.notifications enable row level security;
alter table public.job_reports enable row level security;

create policy "profiles read own or admin" on public.profiles for select using (id=auth.uid() or public.is_admin());
create policy "profiles update own" on public.profiles for update using (id=auth.uid()) with check (id=auth.uid() and role <> 'admin');
create policy "profiles insert self" on public.profiles for insert with check (id=auth.uid() and role <> 'admin');

create policy "employers public verified read" on public.employers for select using (verification_status='verified' or owner_id=auth.uid() or public.is_admin());
create policy "employers owner insert" on public.employers for insert with check (owner_id=auth.uid());
create policy "employers owner update" on public.employers for update using (owner_id=auth.uid() or public.is_admin()) with check (owner_id=auth.uid() or public.is_admin());

create policy "categories public read" on public.categories for select using (true);
create policy "counties public read" on public.counties for select using (true);

create policy "published jobs public read" on public.jobs for select using (status='published' or public.is_admin() or exists(select 1 from public.employers e where e.id=employer_id and e.owner_id=auth.uid()));
create policy "employer create own jobs" on public.jobs for insert with check (exists(select 1 from public.employers e where e.id=employer_id and e.owner_id=auth.uid()));
create policy "employer update own jobs" on public.jobs for update using (exists(select 1 from public.employers e where e.id=employer_id and e.owner_id=auth.uid()) or public.is_admin()) with check (exists(select 1 from public.employers e where e.id=employer_id and e.owner_id=auth.uid()) or public.is_admin());

create policy "payments owner read" on public.payments for select using (user_id=auth.uid() or public.is_admin());
-- Payment creation and confirmation must be performed by a trusted server using service-role credentials.

create policy "applicant reads own applications" on public.applications for select using (applicant_id=auth.uid() or public.is_admin() or exists(select 1 from public.jobs j join public.employers e on e.id=j.employer_id where j.id=job_id and e.owner_id=auth.uid()));
create policy "active seeker applies" on public.applications for insert with check (
  applicant_id=auth.uid()
  and exists(select 1 from public.profiles p where p.id=auth.uid() and p.role='job_seeker' and p.account_status='active')
  and exists(select 1 from public.jobs j where j.id=job_id and j.status='published')
);
create policy "employer/admin updates application" on public.applications for update using (public.is_admin() or exists(select 1 from public.jobs j join public.employers e on e.id=j.employer_id where j.id=job_id and e.owner_id=auth.uid())) with check (public.is_admin() or exists(select 1 from public.jobs j join public.employers e on e.id=j.employer_id where j.id=job_id and e.owner_id=auth.uid()));

create policy "cv owner read write" on public.cv_documents for all using (user_id=auth.uid() or public.is_admin()) with check (user_id=auth.uid() or public.is_admin());
create policy "saved jobs owner" on public.saved_jobs for all using (user_id=auth.uid()) with check (user_id=auth.uid());
create policy "notifications owner read update" on public.notifications for select using (user_id=auth.uid() or public.is_admin());
create policy "notifications owner update" on public.notifications for update using (user_id=auth.uid() or public.is_admin());
create policy "job reports submit" on public.job_reports for insert with check (reporter_id=auth.uid());
create policy "job reports admin read" on public.job_reports for select using (public.is_admin());

-- IMPORTANT: create a private Storage bucket named `private-cvs`.
-- Add Storage policies allowing each user to access only their own folder.
-- Do not make CVs publicly accessible.
