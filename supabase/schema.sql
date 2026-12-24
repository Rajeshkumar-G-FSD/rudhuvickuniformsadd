-- Run this in Supabase SQL Editor.
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null,
  range text not null check (range in ('knitted','woven')),
  category text not null,
  description text default '',
  image_url text default '',
  active boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists products_range_category_active_idx on public.products(range, category, active);
create index if not exists products_created_at_idx on public.products(created_at desc);
alter table public.products enable row level security;

-- Public visitors can only read published products.
drop policy if exists "Public can view published products" on public.products;
create policy "Public can view published products" on public.products
for select using (active = true);

-- Only accounts whose Supabase Auth app_metadata.role is admin can manage products.
drop policy if exists "Admins can manage products" on public.products;
create policy "Admins can manage products" on public.products
for all to authenticated
using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
with check ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

-- Public image bucket. Only admin users can upload, update or delete objects.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('uniform-products', 'uniform-products', true, 5242880, array['image/jpeg','image/png','image/webp'])
on conflict (id) do nothing;

drop policy if exists "Public can view uniform product images" on storage.objects;
create policy "Public can view uniform product images" on storage.objects
for select using (bucket_id = 'uniform-products');

drop policy if exists "Admins can upload uniform product images" on storage.objects;
create policy "Admins can upload uniform product images" on storage.objects
for insert to authenticated
with check (bucket_id = 'uniform-products' and (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

drop policy if exists "Admins can update uniform product images" on storage.objects;
create policy "Admins can update uniform product images" on storage.objects
for update to authenticated
using (bucket_id = 'uniform-products' and (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
with check (bucket_id = 'uniform-products' and (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

drop policy if exists "Admins can delete uniform product images" on storage.objects;
create policy "Admins can delete uniform product images" on storage.objects
for delete to authenticated
using (bucket_id = 'uniform-products' and (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');
