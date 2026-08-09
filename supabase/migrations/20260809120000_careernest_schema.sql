-- CareerNest core schema: profiles, opportunities, saved_opportunities, applications
-- Auth trigger, storage buckets, indexes, and RLS policies

create extension if not exists "pgcrypto";

-- ---------------------------------------------------------------------------
-- Enums
-- ---------------------------------------------------------------------------
do $$ begin
  create type public.user_role as enum ('student', 'recruiter', 'admin');
exception when duplicate_object then null;
end $$;

do $$ begin
  create type public.opportunity_type as enum ('internship', 'full-time', 'freelance', 'hackathon');
exception when duplicate_object then null;
end $$;

do $$ begin
  create type public.location_type as enum ('remote', 'onsite', 'hybrid');
exception when duplicate_object then null;
end $$;

do $$ begin
  create type public.application_status as enum ('pending', 'reviewed', 'accepted', 'rejected', 'withdrawn');
exception when duplicate_object then null;
end $$;

-- ---------------------------------------------------------------------------
-- Profiles
-- ---------------------------------------------------------------------------
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text not null,
  full_name text,
  avatar_url text,
  headline text,
  bio text,
  skills text[] not null default '{}',
  location text,
  university text,
  graduation_year integer,
  linkedin_url text,
  github_url text,
  portfolio_url text,
  resume_url text,
  role public.user_role not null default 'student',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists profiles_role_idx on public.profiles (role);
create index if not exists profiles_full_name_idx on public.profiles (full_name);

-- ---------------------------------------------------------------------------
-- Opportunities
-- ---------------------------------------------------------------------------
create table if not exists public.opportunities (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  company text not null,
  company_logo_url text,
  description text not null,
  type public.opportunity_type not null,
  location text,
  location_type public.location_type not null default 'remote',
  salary_min integer,
  salary_max integer,
  currency text default 'USD',
  skills text[] not null default '{}',
  application_url text,
  application_deadline timestamptz,
  starts_at timestamptz,
  ends_at timestamptz,
  is_active boolean not null default true,
  posted_by uuid references public.profiles (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint opportunities_salary_check check (
    salary_min is null or salary_max is null or salary_min <= salary_max
  )
);

create index if not exists opportunities_type_idx on public.opportunities (type);
create index if not exists opportunities_is_active_idx on public.opportunities (is_active);
create index if not exists opportunities_created_at_idx on public.opportunities (created_at desc);
create index if not exists opportunities_deadline_idx on public.opportunities (application_deadline);
create index if not exists opportunities_posted_by_idx on public.opportunities (posted_by);
create index if not exists opportunities_skills_gin_idx on public.opportunities using gin (skills);

-- ---------------------------------------------------------------------------
-- Saved opportunities
-- ---------------------------------------------------------------------------
create table if not exists public.saved_opportunities (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  opportunity_id uuid not null references public.opportunities (id) on delete cascade,
  created_at timestamptz not null default now(),
  unique (user_id, opportunity_id)
);

create index if not exists saved_opportunities_user_id_idx on public.saved_opportunities (user_id);
create index if not exists saved_opportunities_opportunity_id_idx on public.saved_opportunities (opportunity_id);

-- ---------------------------------------------------------------------------
-- Applications
-- ---------------------------------------------------------------------------
create table if not exists public.applications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  opportunity_id uuid not null references public.opportunities (id) on delete cascade,
  status public.application_status not null default 'pending',
  cover_letter text,
  resume_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id, opportunity_id)
);

create index if not exists applications_user_id_idx on public.applications (user_id);
create index if not exists applications_opportunity_id_idx on public.applications (opportunity_id);
create index if not exists applications_status_idx on public.applications (status);

-- ---------------------------------------------------------------------------
-- Updated_at helper
-- ---------------------------------------------------------------------------
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists profiles_set_updated_at on public.profiles;
create trigger profiles_set_updated_at
  before update on public.profiles
  for each row execute function public.set_updated_at();

drop trigger if exists opportunities_set_updated_at on public.opportunities;
create trigger opportunities_set_updated_at
  before update on public.opportunities
  for each row execute function public.set_updated_at();

drop trigger if exists applications_set_updated_at on public.applications;
create trigger applications_set_updated_at
  before update on public.applications
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- Auto-create profile on signup
-- ---------------------------------------------------------------------------
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name, avatar_url, role)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data->>'full_name', split_part(new.email, '@', 1)),
    new.raw_user_meta_data->>'avatar_url',
    coalesce((new.raw_user_meta_data->>'role')::public.user_role, 'student')
  )
  on conflict (id) do update
    set email = excluded.email,
        full_name = coalesce(excluded.full_name, public.profiles.full_name),
        avatar_url = coalesce(excluded.avatar_url, public.profiles.avatar_url);
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ---------------------------------------------------------------------------
-- Row Level Security
-- ---------------------------------------------------------------------------
alter table public.profiles enable row level security;
alter table public.opportunities enable row level security;
alter table public.saved_opportunities enable row level security;
alter table public.applications enable row level security;

-- Profiles
drop policy if exists "Profiles are viewable by everyone" on public.profiles;
create policy "Profiles are viewable by everyone"
  on public.profiles for select
  to anon, authenticated
  using (true);

drop policy if exists "Users can insert own profile" on public.profiles;
create policy "Users can insert own profile"
  on public.profiles for insert
  to authenticated
  with check (auth.uid() = id);

drop policy if exists "Users can update own profile" on public.profiles;
create policy "Users can update own profile"
  on public.profiles for update
  to authenticated
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- Opportunities
drop policy if exists "Active opportunities are public" on public.opportunities;
create policy "Active opportunities are public"
  on public.opportunities for select
  to anon, authenticated
  using (is_active = true or posted_by = auth.uid());

drop policy if exists "Authenticated users can create opportunities" on public.opportunities;
create policy "Authenticated users can create opportunities"
  on public.opportunities for insert
  to authenticated
  with check (posted_by = auth.uid());

drop policy if exists "Owners can update opportunities" on public.opportunities;
create policy "Owners can update opportunities"
  on public.opportunities for update
  to authenticated
  using (posted_by = auth.uid())
  with check (posted_by = auth.uid());

drop policy if exists "Owners can delete opportunities" on public.opportunities;
create policy "Owners can delete opportunities"
  on public.opportunities for delete
  to authenticated
  using (posted_by = auth.uid());

-- Saved opportunities
drop policy if exists "Users manage own saved opportunities" on public.saved_opportunities;
create policy "Users manage own saved opportunities"
  on public.saved_opportunities for all
  to authenticated
  using (user_id = auth.uid())
  with check (user_id = auth.uid());

-- Applications
drop policy if exists "Users can view own applications" on public.applications;
create policy "Users can view own applications"
  on public.applications for select
  to authenticated
  using (
    user_id = auth.uid()
    or exists (
      select 1 from public.opportunities o
      where o.id = opportunity_id and o.posted_by = auth.uid()
    )
  );

drop policy if exists "Users can create own applications" on public.applications;
create policy "Users can create own applications"
  on public.applications for insert
  to authenticated
  with check (user_id = auth.uid());

drop policy if exists "Users can update own applications" on public.applications;
create policy "Users can update own applications"
  on public.applications for update
  to authenticated
  using (
    user_id = auth.uid()
    or exists (
      select 1 from public.opportunities o
      where o.id = opportunity_id and o.posted_by = auth.uid()
    )
  )
  with check (
    user_id = auth.uid()
    or exists (
      select 1 from public.opportunities o
      where o.id = opportunity_id and o.posted_by = auth.uid()
    )
  );

drop policy if exists "Users can delete own applications" on public.applications;
create policy "Users can delete own applications"
  on public.applications for delete
  to authenticated
  using (user_id = auth.uid());

-- ---------------------------------------------------------------------------
-- Storage: avatars & resumes
-- ---------------------------------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values
  (
    'avatars',
    'avatars',
    true,
    5242880,
    array['image/jpeg', 'image/png', 'image/webp', 'image/gif']
  ),
  (
    'resumes',
    'resumes',
    false,
    10485760,
    array['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document']
  )
on conflict (id) do update
set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Avatar images are publicly accessible" on storage.objects;
create policy "Avatar images are publicly accessible"
  on storage.objects for select
  to public
  using (bucket_id = 'avatars');

drop policy if exists "Users can upload own avatar" on storage.objects;
create policy "Users can upload own avatar"
  on storage.objects for insert
  to authenticated
  with check (
    bucket_id = 'avatars'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

drop policy if exists "Users can update own avatar" on storage.objects;
create policy "Users can update own avatar"
  on storage.objects for update
  to authenticated
  using (
    bucket_id = 'avatars'
    and (storage.foldername(name))[1] = auth.uid()::text
  )
  with check (
    bucket_id = 'avatars'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

drop policy if exists "Users can delete own avatar" on storage.objects;
create policy "Users can delete own avatar"
  on storage.objects for delete
  to authenticated
  using (
    bucket_id = 'avatars'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

drop policy if exists "Users can read own resumes" on storage.objects;
create policy "Users can read own resumes"
  on storage.objects for select
  to authenticated
  using (
    bucket_id = 'resumes'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

drop policy if exists "Users can upload own resume" on storage.objects;
create policy "Users can upload own resume"
  on storage.objects for insert
  to authenticated
  with check (
    bucket_id = 'resumes'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

drop policy if exists "Users can update own resume" on storage.objects;
create policy "Users can update own resume"
  on storage.objects for update
  to authenticated
  using (
    bucket_id = 'resumes'
    and (storage.foldername(name))[1] = auth.uid()::text
  )
  with check (
    bucket_id = 'resumes'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

drop policy if exists "Users can delete own resume" on storage.objects;
create policy "Users can delete own resume"
  on storage.objects for delete
  to authenticated
  using (
    bucket_id = 'resumes'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

-- ---------------------------------------------------------------------------
-- Seed opportunities (public catalog; posted_by null)
-- ---------------------------------------------------------------------------
insert into public.opportunities (
  title, company, company_logo_url, description, type, location, location_type,
  salary_min, salary_max, currency, skills, application_deadline, starts_at, ends_at, is_active
)
select * from (values
  (
    'Software Engineering Intern',
    'Nimbus Labs',
    null,
    'Join our platform team to ship student-facing features in Next.js and TypeScript. You will collaborate with designers, write production code, and learn modern cloud workflows.',
    'internship'::public.opportunity_type,
    'San Francisco, CA',
    'hybrid'::public.location_type,
    35, 45, 'USD',
    array['TypeScript', 'React', 'PostgreSQL'],
    now() + interval '45 days',
    null::timestamptz,
    null::timestamptz,
    true
  ),
  (
    'Full-Stack Engineer',
    'Harbor AI',
    null,
    'Build reliable APIs and delightful product surfaces for an AI productivity suite used by early-career talent. Strong ownership and clear communication matter most.',
    'full-time'::public.opportunity_type,
    'New York, NY',
    'hybrid'::public.location_type,
    120000, 155000, 'USD',
    array['Node.js', 'React', 'Supabase', 'System Design'],
    now() + interval '60 days',
    null, null, true
  ),
  (
    'Product Design Freelance Sprint',
    'Northline Studio',
    null,
    'A 4-week freelance engagement redesigning onboarding for a fintech MVP. Ideal for students with a strong case-study portfolio and Figma fluency.',
    'freelance'::public.opportunity_type,
    'Remote',
    'remote'::public.location_type,
    40, 65, 'USD',
    array['Figma', 'UX Research', 'Prototyping'],
    now() + interval '20 days',
    null, null, true
  ),
  (
    'Campus Launch Hackathon',
    'CareerNest Collective',
    null,
    'A 36-hour hackathon focused on tools that help students find meaningful work. Mentors from startups and FAANG-adjacent teams. Prizes, swag, and hiring office hours.',
    'hackathon'::public.opportunity_type,
    'Austin, TX',
    'onsite'::public.location_type,
    null, null, 'USD',
    array['Hackathon', 'AI', 'Mobile', 'Web'],
    now() + interval '30 days',
    now() + interval '40 days',
    now() + interval '42 days',
    true
  ),
  (
    'Data Science Intern',
    'LeafMetrics',
    null,
    'Work with climate datasets, train lightweight models, and ship insights dashboards used by sustainability teams.',
    'internship'::public.opportunity_type,
    'Remote',
    'remote'::public.location_type,
    30, 40, 'USD',
    array['Python', 'SQL', 'Pandas', 'Machine Learning'],
    now() + interval '35 days',
    null, null, true
  ),
  (
    'Frontend Engineer',
    'Pulse Commerce',
    null,
    'Own storefront performance and accessibility for a high-growth commerce platform. Mentorship-heavy environment for early-career engineers.',
    'full-time'::public.opportunity_type,
    'Chicago, IL',
    'hybrid'::public.location_type,
    105000, 135000, 'USD',
    array['React', 'CSS', 'Accessibility', 'Performance'],
    now() + interval '50 days',
    null, null, true
  ),
  (
    'Brand Identity Freelance Project',
    'Orbit Capsule',
    null,
    'Create a complete visual system for a student founder toolkit — logo, type, color, and launch landing page collaboration.',
    'freelance'::public.opportunity_type,
    'Remote',
    'remote'::public.location_type,
    2500, 4500, 'USD',
    array['Branding', 'Illustrator', 'Web Design'],
    now() + interval '18 days',
    null, null, true
  ),
  (
    'Green Tech Global Hack',
    'EcoForge',
    null,
    'International virtual hackathon building climate solutions. Tracks for hardware, software, and policy tooling. Open to students worldwide.',
    'hackathon'::public.opportunity_type,
    'Worldwide',
    'remote'::public.location_type,
    null, null, 'USD',
    array['Climate', 'IoT', 'Full-Stack', 'Open Source'],
    now() + interval '25 days',
    now() + interval '55 days',
    now() + interval '57 days',
    true
  )
) as seed (
  title, company, company_logo_url, description, type, location, location_type,
  salary_min, salary_max, currency, skills, application_deadline, starts_at, ends_at, is_active
)
where not exists (
  select 1 from public.opportunities o where o.title = seed.title and o.company = seed.company
);
