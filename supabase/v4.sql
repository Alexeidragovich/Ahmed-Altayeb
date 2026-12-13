-- Run once after v3.sql (Arabic content fields)
alter table public.settings add column if not exists site_name_ar text;
alter table public.settings add column if not exists location_ar text;
alter table public.settings add column if not exists title_ar text;
alter table public.settings add column if not exists tagline_ar text;
alter table public.settings add column if not exists bio_ar text;
alter table public.settings add column if not exists about_ar text;
alter table public.projects add column if not exists title_ar text;
alter table public.projects add column if not exists description_ar text;
alter table public.projects add column if not exists category_ar text;
alter table public.posts add column if not exists title_ar text;
alter table public.posts add column if not exists excerpt_ar text;
alter table public.posts add column if not exists content_ar text;
