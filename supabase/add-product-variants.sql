-- Run once in Supabase: SQL Editor > New query > paste > Run.
-- Lets the admin panel save each product's models (wattage, capacity, photo...).
-- Safe to run more than once. Existing products are not changed.
alter table public.products add column if not exists variants jsonb;
notify pgrst, 'reload schema';
