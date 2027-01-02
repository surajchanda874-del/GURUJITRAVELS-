-- ============================================================================
-- GURUJI TRAVELS — Supabase Database Schema & Row Level Security (RLS)
-- Focus: DARJEELING | SIKKIM | NEPAL | BHUTAN
-- Location: NJP Station Road, Siliguri, West Bengal, India
-- ============================================================================
-- Run this entire file in Supabase Dashboard -> SQL Editor -> New Query.
-- Then run supabase/seed.sql to load the initial destinations and packages.
-- ============================================================================

create extension if not exists "pgcrypto";

-- ----------------------------------------------------------------------------
-- 1. ADMIN USERS TABLE + HELPER FUNCTION
-- ----------------------------------------------------------------------------
create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  email text unique not null,
  role text not null default 'admin' check (role in ('admin', 'editor')),
  created_at timestamptz not null default now()
);

alter table public.admin_users enable row level security;

-- Security-definer helper avoids recursive RLS checks on admin_users.
create or replace function public.is_admin()
returns boolean
language sql
security definer
set search_path = public
stable
as $$
  select exists (
    select 1 from public.admin_users where user_id = auth.uid()
  );
$$;

revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to anon, authenticated;

-- Admin users can only read their own record (or all if admin).
drop policy if exists "admin_users_select_self_or_admin" on public.admin_users;
create policy "admin_users_select_self_or_admin"
  on public.admin_users for select
  to authenticated
  using (user_id = auth.uid() or public.is_admin());

-- Prevent client-side escalation: only existing admins or SQL editor can insert/delete.
drop policy if exists "admin_users_manage_admin" on public.admin_users;
create policy "admin_users_manage_admin"
  on public.admin_users for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- Helper trigger for updated_at timestamps
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ----------------------------------------------------------------------------
-- 2. DESTINATIONS
-- ----------------------------------------------------------------------------
create table if not exists public.destinations (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  region_label text not null default 'Eastern Himalayas',
  short_description text not null,
  overview text not null,
  hero_image_url text not null,
  best_time_to_visit text not null,
  recommended_duration text not null,
  travel_info text not null,
  attractions jsonb not null default '[]'::jsonb,
  highlights jsonb not null default '[]'::jsonb,
  gallery_urls jsonb not null default '[]'::jsonb,
  sort_order integer not null default 0,
  is_featured boolean not null default true,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

drop trigger if exists trg_destinations_updated_at on public.destinations;
create trigger trg_destinations_updated_at
  before update on public.destinations
  for each row execute function public.set_updated_at();

alter table public.destinations enable row level security;

drop policy if exists "destinations_public_read" on public.destinations;
create policy "destinations_public_read"
  on public.destinations for select
  to anon, authenticated
  using (is_active = true or public.is_admin());

drop policy if exists "destinations_admin_write" on public.destinations;
create policy "destinations_admin_write"
  on public.destinations for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- ----------------------------------------------------------------------------
-- 3. TOUR PACKAGES (price is nullable -> displays "Price on Request")
-- ----------------------------------------------------------------------------
create table if not exists public.packages (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  destination_slug text not null references public.destinations(slug) on update cascade on delete restrict,
  name text not null,
  duration text not null,
  nights integer not null default 2 check (nights >= 0),
  days integer not null default 3 check (days >= 1),
  price numeric(10,2) check (price is null or price >= 0),
  currency text not null default 'INR',
  price_label text,
  summary text not null,
  highlights jsonb not null default '[]'::jsonb,
  itinerary jsonb not null default '[]'::jsonb,
  inclusions jsonb not null default '[]'::jsonb,
  exclusions jsonb not null default '[]'::jsonb,
  gallery_urls jsonb not null default '[]'::jsonb,
  cover_image_url text not null,
  is_featured boolean not null default false,
  is_active boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_packages_destination on public.packages(destination_slug);
create index if not exists idx_packages_featured on public.packages(is_featured) where is_active = true;

drop trigger if exists trg_packages_updated_at on public.packages;
create trigger trg_packages_updated_at
  before update on public.packages
  for each row execute function public.set_updated_at();

alter table public.packages enable row level security;

drop policy if exists "packages_public_read" on public.packages;
create policy "packages_public_read"
  on public.packages for select
  to anon, authenticated
  using (is_active = true or public.is_admin());

drop policy if exists "packages_admin_write" on public.packages;
create policy "packages_admin_write"
  on public.packages for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- ----------------------------------------------------------------------------
-- 4. BOOKING ENQUIRIES (public INSERT only; admin reads/updates/deletes)
-- ----------------------------------------------------------------------------
create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  reference_code text unique not null default ('GT-' || upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 8))),
  customer_name text not null,
  phone text not null,
  email text not null,
  destination text not null,
  package_name text,
  travel_date date,
  travellers integer not null default 2 check (travellers >= 1 and travellers <= 100),
  days integer not null default 3 check (days >= 1 and days <= 60),
  budget text,
  special_requirements text,
  status text not null default 'new' check (status in ('new', 'contacted', 'quoted', 'confirmed', 'closed')),
  admin_notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_enquiries_status on public.enquiries(status);
create index if not exists idx_enquiries_created_at on public.enquiries(created_at desc);

drop trigger if exists trg_enquiries_updated_at on public.enquiries;
create trigger trg_enquiries_updated_at
  before update on public.enquiries
  for each row execute function public.set_updated_at();

alter table public.enquiries enable row level security;

-- Public visitors may submit enquiries (never read others' personal data).
drop policy if exists "enquiries_public_insert" on public.enquiries;
create policy "enquiries_public_insert"
  on public.enquiries for insert
  to anon, authenticated
  with check (
    status = 'new'
    and admin_notes is null
    and char_length(customer_name) >= 2
    and char_length(phone) >= 7
  );

drop policy if exists "enquiries_admin_select" on public.enquiries;
create policy "enquiries_admin_select"
  on public.enquiries for select
  to authenticated
  using (public.is_admin());

drop policy if exists "enquiries_admin_update" on public.enquiries;
create policy "enquiries_admin_update"
  on public.enquiries for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "enquiries_admin_delete" on public.enquiries;
create policy "enquiries_admin_delete"
  on public.enquiries for delete
  to authenticated
  using (public.is_admin());

-- ----------------------------------------------------------------------------
-- 5. CONTACT MESSAGES (public INSERT only; admin manages)
-- ----------------------------------------------------------------------------
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text,
  email text not null,
  subject text,
  message text not null,
  is_resolved boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.contact_messages enable row level security;

drop policy if exists "contact_messages_public_insert" on public.contact_messages;
create policy "contact_messages_public_insert"
  on public.contact_messages for insert
  to anon, authenticated
  with check (
    is_resolved = false
    and char_length(name) >= 2
    and char_length(message) >= 5
  );

drop policy if exists "contact_messages_admin_manage" on public.contact_messages;
create policy "contact_messages_admin_manage"
  on public.contact_messages for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- ----------------------------------------------------------------------------
-- 6. GALLERY IMAGES
-- ----------------------------------------------------------------------------
create table if not exists public.gallery_images (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text not null check (category in ('Darjeeling', 'Sikkim', 'Nepal', 'Bhutan', 'Experiences')),
  image_url text not null,
  caption text,
  storage_path text,
  sort_order integer not null default 0,
  is_featured boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.gallery_images enable row level security;

drop policy if exists "gallery_public_read" on public.gallery_images;
create policy "gallery_public_read"
  on public.gallery_images for select
  to anon, authenticated
  using (true);

drop policy if exists "gallery_admin_write" on public.gallery_images;
create policy "gallery_admin_write"
  on public.gallery_images for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- ----------------------------------------------------------------------------
-- 7. TESTIMONIALS (only admin-verified real customer reviews appear publicly)
-- ----------------------------------------------------------------------------
create table if not exists public.testimonials (
  id uuid primary key default gen_random_uuid(),
  customer_name text not null,
  location text,
  destination text,
  rating integer not null check (rating between 1 and 5),
  review_text text not null,
  travel_date text,
  is_verified boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.testimonials enable row level security;

drop policy if exists "testimonials_public_read_verified" on public.testimonials;
create policy "testimonials_public_read_verified"
  on public.testimonials for select
  to anon, authenticated
  using (is_verified = true or public.is_admin());

drop policy if exists "testimonials_admin_write" on public.testimonials;
create policy "testimonials_admin_write"
  on public.testimonials for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- ----------------------------------------------------------------------------
-- 8. SITE CONTENT (CMS key-value table for homepage/about/contact edits)
-- ----------------------------------------------------------------------------
create table if not exists public.site_content (
  key text primary key,
  value jsonb not null,
  updated_at timestamptz not null default now()
);

drop trigger if exists trg_site_content_updated_at on public.site_content;
create trigger trg_site_content_updated_at
  before update on public.site_content
  for each row execute function public.set_updated_at();

alter table public.site_content enable row level security;

drop policy if exists "site_content_public_read" on public.site_content;
create policy "site_content_public_read"
  on public.site_content for select
  to anon, authenticated
  using (true);

drop policy if exists "site_content_admin_write" on public.site_content;
create policy "site_content_admin_write"
  on public.site_content for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- ----------------------------------------------------------------------------
-- 9. SUPABASE STORAGE BUCKET FOR UPLOADED PHOTOS
-- ----------------------------------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'guruji-media',
  'guruji-media',
  true,
  5242880,
  array['image/jpeg', 'image/png', 'image/webp']
)
on conflict (id) do nothing;

drop policy if exists "guruji_media_public_read" on storage.objects;
create policy "guruji_media_public_read"
  on storage.objects for select
  to anon, authenticated
  using (bucket_id = 'guruji-media');

drop policy if exists "guruji_media_admin_insert" on storage.objects;
create policy "guruji_media_admin_insert"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'guruji-media' and public.is_admin());

drop policy if exists "guruji_media_admin_update" on storage.objects;
create policy "guruji_media_admin_update"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'guruji-media' and public.is_admin())
  with check (bucket_id = 'guruji-media' and public.is_admin());

drop policy if exists "guruji_media_admin_delete" on storage.objects;
create policy "guruji_media_admin_delete"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'guruji-media' and public.is_admin());
