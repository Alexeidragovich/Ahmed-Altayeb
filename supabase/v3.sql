-- Run once after v2.sql
alter table public.settings add column if not exists location text, add column if not exists title text;
