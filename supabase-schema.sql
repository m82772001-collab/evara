-- ============================================================
-- Evara Lux — Full schema for Evara-lux-ai Supabase project
-- Run this once in: Supabase Dashboard → SQL Editor → New query
-- ============================================================

-- --- Categories ---
create table if not exists public.evara_categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

alter table public.evara_categories enable row level security;

create policy "Public can read categories"
  on public.evara_categories for select
  using (true);

-- --- Products ---
create table if not exists public.evara_products (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  short_description text,
  description text,
  retail_price numeric not null,
  compare_at_price numeric,
  currency text not null default 'USD',
  category_slug text references public.evara_categories(slug),
  inventory_status text not null default 'in_stock'
    check (inventory_status in ('in_stock', 'low_stock', 'out_of_stock')),
  shipping_information text,
  rating numeric,
  review_count integer default 0,
  featured boolean not null default false,
  features jsonb default '[]'::jsonb,
  specifications jsonb default '{}'::jsonb,
  images jsonb default '[]'::jsonb,
  cj_pid text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.evara_products enable row level security;

create policy "Public can read products"
  on public.evara_products for select
  using (true);

-- --- Customer profiles (membership tiers) ---
create table if not exists public.evara_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  membership_tier text not null default 'access'
    check (membership_tier in ('access', 'elite', 'prestige', 'monarch')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.evara_profiles enable row level security;

create policy "Users can read own profile"
  on public.evara_profiles for select
  using (auth.uid() = id);

create policy "Users can update own profile"
  on public.evara_profiles for update
  using (auth.uid() = id);

-- Auto-create a profile whenever a new auth user signs up
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.evara_profiles (id, full_name)
  values (new.id, new.raw_user_meta_data->>'full_name');
  return new;
end;
$$ language plpgsql security definer;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- --- Orders ---
create table if not exists public.evara_orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id),
  customer_email text,
  payment_reference text unique, -- Paystack reference (replaces Stripe session id)
  payment_gateway text default 'paystack',
  status text not null default 'pending'
    check (status in ('pending', 'paid', 'fulfilled', 'cancelled', 'refunded')),
  amount_total numeric,
  currency text default 'USD',
  metadata jsonb default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.evara_orders enable row level security;

create policy "Users can read own orders"
  on public.evara_orders for select
  using (auth.uid() = user_id);

-- --- Order items ---
create table if not exists public.evara_order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.evara_orders(id) on delete cascade,
  product_id uuid references public.evara_products(id),
  product_name text not null,
  quantity integer not null default 1,
  unit_price numeric not null,
  created_at timestamptz not null default now()
);

alter table public.evara_order_items enable row level security;

create policy "Users can read own order items"
  on public.evara_order_items for select
  using (
    exists (
      select 1 from public.evara_orders
      where evara_orders.id = evara_order_items.order_id
      and evara_orders.user_id = auth.uid()
    )
  );

-- ============================================================
-- Seed data — 10 categories + 6 starter products
-- (safe to re-run: uses ON CONFLICT DO NOTHING)
-- ============================================================

insert into public.evara_categories (name, slug, sort_order) values
  ('New Arrivals', 'new-arrivals', 1),
  ('Luxury Technology', 'luxury-technology', 2),
  ('Smart Devices', 'smart-devices', 3),
  ('Fashion', 'fashion', 4),
  ('Accessories', 'accessories', 5),
  ('Watches & Jewelry', 'watches-jewelry', 6),
  ('Beauty & Wellness', 'beauty-wellness', 7),
  ('Home Luxury', 'home-luxury', 8),
  ('Travel Essentials', 'travel-essentials', 9),
  ('Exclusive Collection', 'exclusive', 10)
on conflict (slug) do nothing;

insert into public.evara_products
  (slug, name, short_description, description, retail_price, compare_at_price, category_slug, inventory_status, shipping_information, rating, review_count, featured, features, specifications)
values
  ('evara-horizon-watch', 'Horizon Intelligent Watch', 'Titanium intelligence on the wrist.',
   'The Horizon Intelligent Watch combines aerospace-grade titanium with adaptive AI assistance. Designed for those who demand both precision and presence.',
   1890, 2200, 'watches-jewelry', 'in_stock', 'Complimentary express shipping worldwide', 4.9, 128, true,
   '["Aerospace titanium case", "Adaptive AI health insights", "Sapphire crystal", "7-day battery life"]',
   '{"Case": "42mm titanium", "Water": "100m", "Display": "Always-on OLED", "Connectivity": "Bluetooth 5.3 / LTE optional"}'),

  ('lumen-acoustic-sphere', 'Lumen Acoustic Sphere', '360° sound. Zero visual noise.',
   'A sculptural smart speaker that disappears into any interior while delivering room-filling, AI-tuned audio.',
   640, null, 'smart-devices', 'in_stock', null, 4.8, 86, true,
   '["360° spatial audio", "Voice-first Evara AI", "Matte ceramic shell", "Multi-room sync"]', '{}'),

  ('noir-leather-folio', 'Noir Leather Folio', 'Hand-finished Italian leather.',
   'Minimal folio in full-grain Italian leather with integrated RFID shielding and magnetic closure.',
   420, null, 'accessories', 'in_stock', null, 4.7, 54, false, '[]', '{}'),

  ('aura-scent-diffuser', 'Aura Intelligent Diffuser', 'Scent that adapts to the room.',
   'AI-calibrated fragrance diffusion that learns your space and schedule for perfect intensity throughout the day.',
   310, null, 'home-luxury', 'low_stock', null, 4.9, 41, true, '[]', '{}'),

  ('voyage-carry-system', 'Voyage Carry System', 'Modular travel, refined.',
   'A modular carry system in ballistic nylon and leather accents. Designed for seamless transitions between cabin and city.',
   890, null, 'travel-essentials', 'in_stock', null, 4.8, 67, false, '[]', '{}'),

  ('lumen-desk-lamp', 'Lumen Adaptive Desk Lamp', 'Light that understands focus.',
   'Adaptive lighting that tracks circadian rhythm and task context for optimal visual comfort.',
   380, null, 'home-luxury', 'in_stock', null, 4.6, 33, false, '[]', '{}')
on conflict (slug) do nothing;
