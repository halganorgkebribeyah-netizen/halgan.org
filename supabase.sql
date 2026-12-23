-- HALGAN website database setup
-- Run this entire script in Supabase > SQL Editor.
create extension if not exists pgcrypto;

create table if not exists public.founders (
 id uuid primary key default gen_random_uuid(),
 name text not null default 'N/A',
 position text not null default 'N/A',
 bio text default '',
 photo_url text,
 display_order integer not null default 1,
 created_at timestamptz not null default now()
);
create table if not exists public.jobs (
 id uuid primary key default gen_random_uuid(),
 title text not null,
 location text,
 deadline date,
 application_link text,
 description text,
 published boolean not null default false,
 created_at timestamptz not null default now()
);
create table if not exists public.news (
 id uuid primary key default gen_random_uuid(),
 title text not null,
 description text,
 image_url text,
 published boolean not null default false,
 created_at timestamptz not null default now()
);
create table if not exists public.projects (
 id uuid primary key default gen_random_uuid(),
 title text not null,
 description text,
 image_url text,
 published boolean not null default false,
 created_at timestamptz not null default now()
);
create table if not exists public.gallery (
 id uuid primary key default gen_random_uuid(),
 image_url text not null,
 caption text,
 created_at timestamptz not null default now()
);

alter table public.founders enable row level security;
alter table public.jobs enable row level security;
alter table public.news enable row level security;
alter table public.projects enable row level security;
alter table public.gallery enable row level security;

-- Public visitors can view founder profiles and published content.
create policy "Public read founders" on public.founders for select using (true);
create policy "Public read published jobs" on public.jobs for select using (published = true);
create policy "Public read published news" on public.news for select using (published = true);
create policy "Public read published projects" on public.projects for select using (published = true);
create policy "Public read gallery" on public.gallery for select using (true);

-- Only authenticated admins can add, edit or delete content.
create policy "Admins manage founders" on public.founders for all to authenticated using (true) with check (true);
create policy "Admins manage jobs" on public.jobs for all to authenticated using (true) with check (true);
create policy "Admins manage news" on public.news for all to authenticated using (true) with check (true);
create policy "Admins manage projects" on public.projects for all to authenticated using (true) with check (true);
create policy "Admins manage gallery" on public.gallery for all to authenticated using (true) with check (true);

-- Create a public image bucket for profile and activity photos.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('halgan-media', 'halgan-media', true, 5242880, array['image/jpeg','image/png','image/webp'])
on conflict (id) do nothing;

create policy "Public view HALGAN media" on storage.objects for select using (bucket_id = 'halgan-media');
create policy "Admins upload HALGAN media" on storage.objects for insert to authenticated with check (bucket_id = 'halgan-media');
create policy "Admins update HALGAN media" on storage.objects for update to authenticated using (bucket_id = 'halgan-media') with check (bucket_id = 'halgan-media');
create policy "Admins delete HALGAN media" on storage.objects for delete to authenticated using (bucket_id = 'halgan-media');

-- Seed the ten founder positions as N/A. Replace names/photos in Admin Dashboard.
insert into public.founders (name, position, display_order) values
('N/A','Chairperson',1),
('N/A','Vice Chairperson',2),
('N/A','Secretary',3),
('N/A','Deputy Secretary',4),
('N/A','Treasurer',5),
('N/A','Deputy Treasurer',6),
('N/A','Program Coordinator',7),
('N/A','Public Relations Officer',8),
('N/A','Founding Member',9),
('N/A','Founding Member',10)
on conflict do nothing;
