create extension if not exists pgcrypto;

create type public.account_role as enum ('job_seeker', 'employer', 'admin');
create type public.job_status as enum ('draft', 'published', 'closed');
create type public.application_status as enum ('submitted', 'under_review', 'shortlisted', 'rejected', 'successful');
create type public.payment_status as enum ('pending', 'confirmed', 'failed');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default '',
  email text,
  phone text,
  role public.account_role not null default 'job_seeker',
  application_access_paid boolean not null default false,
  created_at timestamptz not null default now()
);

create table public.jobs (
  id uuid primary key default gen_random_uuid(),
  employer_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  company_name text not null,
  county text not null,
  location text not null,
  category text not null,
  employment_type text not null,
  description text not null,
  status public.job_status not null default 'draft',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.applications (
  id uuid primary key default gen_random_uuid(),
  job_id uuid not null references public.jobs(id) on delete cascade,
  applicant_id uuid not null references public.profiles(id) on delete cascade,
  cover_letter text,
  cv_url text,
  status public.application_status not null default 'submitted',
  created_at timestamptz not null default now(),
  unique(job_id, applicant_id)
);

create table public.payments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  amount_kes integer not null check (amount_kes = 500),
  provider text not null default 'mpesa',
  checkout_request_id text unique,
  receipt_number text unique,
  status public.payment_status not null default 'pending',
  confirmed_at timestamptz,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.jobs enable row level security;
alter table public.applications enable row level security;
alter table public.payments enable row level security;

create policy "Profiles can view own profile" on public.profiles
for select using (auth.uid() = id);
create policy "Users can create own profile" on public.profiles
for insert with check (auth.uid() = id);
create policy "Users can update own profile" on public.profiles
for update using (auth.uid() = id) with check (auth.uid() = id);

create policy "Published jobs are public" on public.jobs
for select using (status = 'published' or employer_id = auth.uid());
create policy "Employers can create jobs" on public.jobs
for insert with check (employer_id = auth.uid() and exists (
  select 1 from public.profiles p where p.id = auth.uid() and p.role = 'employer'
));
create policy "Employers can update own jobs" on public.jobs
for update using (employer_id = auth.uid()) with check (employer_id = auth.uid());

create policy "Applicants and job owners can view applications" on public.applications
for select using (
  applicant_id = auth.uid() or exists (
    select 1 from public.jobs j where j.id = job_id and j.employer_id = auth.uid()
  )
);
create policy "Paid job seekers can apply" on public.applications
for insert with check (
  applicant_id = auth.uid() and exists (
    select 1 from public.profiles p
    where p.id = auth.uid() and p.role = 'job_seeker' and p.application_access_paid = true
  )
);

create policy "Users can view own payments" on public.payments
for select using (user_id = auth.uid());
create policy "Users can create pending own payments" on public.payments
for insert with check (user_id = auth.uid() and status = 'pending');

-- Payment confirmations and application_access_paid must only be updated by a trusted
-- server-side M-Pesa callback using the Supabase service role. Never expose service-role
-- keys or M-Pesa credentials in browser code.
