-- NOMA TRAVEL Database Schema
-- Run this in the Supabase SQL Editor

create extension if not exists "uuid-ossp";

-- Profiles (extends Supabase auth.users)
create table if not exists profiles (
  id uuid references auth.users primary key,
  first_name text,
  last_name text,
  email text,
  phone text,
  country text,
  role text default 'customer',
  created_at timestamptz default now()
);

-- Tours
create table if not exists tours (
  id uuid primary key default uuid_generate_v4(),
  slug text unique not null,
  title text not null,
  destination text not null,
  category text,
  region text,
  short_description text,
  description text,
  hero_image text,
  gallery_images text[],
  price_usd numeric(10,2) not null,
  deposit_percentage int default 30,
  duration_days int not null,
  difficulty text,
  review_count int default 0,
  is_luxury bool default false,
  max_group_size int default 12,
  highlights text[],
  inclusions text[],
  exclusions text[],
  practical_info text,
  is_featured bool default false,
  status text default 'draft',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Itinerary days
create table if not exists itinerary_days (
  id uuid primary key default uuid_generate_v4(),
  tour_id uuid references tours(id) on delete cascade,
  day_number int not null,
  title text not null,
  description text,
  accommodation text,
  meals text[],
  created_at timestamptz default now()
);

-- Departures
create table if not exists tour_departures (
  id uuid primary key default uuid_generate_v4(),
  tour_id uuid references tours(id) on delete cascade,
  departure_date date not null,
  return_date date,
  available_spots int,
  is_available bool default true,
  created_at timestamptz default now()
);

-- Bookings
create table if not exists bookings (
  id uuid primary key default uuid_generate_v4(),
  reference text unique not null,
  user_id uuid references profiles(id),
  tour_id uuid references tours(id),
  departure_id uuid references tour_departures(id),
  lead_first_name text not null,
  lead_last_name text not null,
  lead_email text not null,
  lead_phone text,
  lead_country text,
  num_travellers int default 1,
  special_requirements text,
  total_amount_usd numeric(10,2),
  deposit_amount_usd numeric(10,2),
  payment_type text,
  amount_paid_usd numeric(10,2) default 0,
  status text default 'pending',
  stripe_session_id text,
  stripe_payment_intent_id text,
  admin_notes text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Blog posts
create table if not exists blog_posts (
  id uuid primary key default uuid_generate_v4(),
  slug text unique not null,
  title text not null,
  excerpt text,
  cover_image text,
  content text,
  category text,
  author_name text,
  author_avatar text,
  read_time_minutes int,
  status text default 'draft',
  published_at timestamptz,
  created_at timestamptz default now()
);

-- Testimonials
create table if not exists testimonials (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  destination text,
  year int,
  rating int default 5,
  quote text not null,
  avatar_url text,
  tour_id uuid references tours(id),
  is_featured bool default false,
  created_at timestamptz default now()
);

-- Newsletter subscribers
create table if not exists subscribers (
  id uuid primary key default uuid_generate_v4(),
  email text unique not null,
  created_at timestamptz default now()
);

-- Auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, email, role)
  values (new.id, new.email, 'customer');
  return new;
end;
$$ language plpgsql security definer;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- Row Level Security
alter table profiles enable row level security;
alter table tours enable row level security;
alter table bookings enable row level security;
alter table blog_posts enable row level security;
alter table testimonials enable row level security;
alter table subscribers enable row level security;
alter table itinerary_days enable row level security;
alter table tour_departures enable row level security;

-- Profiles policies
create policy "Own profile" on profiles for all using (auth.uid() = id);
create policy "Admin all profiles" on profiles for all using (
  (select role from profiles where id = auth.uid()) = 'admin'
);

-- Tours policies
create policy "Public read published tours" on tours for select using (status = 'published');
create policy "Admin all tours" on tours for all using (
  (select role from profiles where id = auth.uid()) = 'admin'
);

-- Itinerary & departures (public read for published tours)
create policy "Public read itinerary" on itinerary_days for select using (
  exists (select 1 from tours where tours.id = itinerary_days.tour_id and tours.status = 'published')
);
create policy "Admin all itinerary" on itinerary_days for all using (
  (select role from profiles where id = auth.uid()) = 'admin'
);

create policy "Public read departures" on tour_departures for select using (
  exists (select 1 from tours where tours.id = tour_departures.tour_id and tours.status = 'published')
);
create policy "Admin all departures" on tour_departures for all using (
  (select role from profiles where id = auth.uid()) = 'admin'
);

-- Bookings policies
create policy "Own bookings" on bookings for select using (user_id = auth.uid());
create policy "Insert bookings" on bookings for insert with check (true);
create policy "Admin all bookings" on bookings for all using (
  (select role from profiles where id = auth.uid()) = 'admin'
);

-- Blog policies
create policy "Public read published posts" on blog_posts for select using (status = 'published');
create policy "Admin all posts" on blog_posts for all using (
  (select role from profiles where id = auth.uid()) = 'admin'
);

-- Testimonials policies
create policy "Public read testimonials" on testimonials for select using (true);
create policy "Admin write testimonials" on testimonials for all using (
  (select role from profiles where id = auth.uid()) = 'admin'
);

-- Subscribers (service role only for inserts via API)
create policy "Admin read subscribers" on subscribers for select using (
  (select role from profiles where id = auth.uid()) = 'admin'
);
