-- ============================================================
-- ELEV8 VA — Supabase Database Schema
-- Run this SQL in your Supabase SQL editor
-- ============================================================

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- ---- Users table ----
create table public.users (
  id uuid references auth.users on delete cascade primary key,
  name text not null,
  email text unique not null,
  role text not null default 'client' check (role in ('client', 'admin')),
  avatar_url text,
  created_at timestamptz default now() not null
);

-- Auto-insert user on auth signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.users (id, name, email)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'name', split_part(new.email, '@', 1)),
    new.email
  );
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- ---- Service Requests table ----
create table public.service_requests (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.users(id) on delete cascade not null,
  service_type text not null check (service_type in ('image_to_video', 'virtual_assistant')),
  property_name text not null,
  status text not null default 'pending' check (status in ('pending', 'in_progress', 'completed', 'cancelled')),
  notes text,
  created_at timestamptz default now() not null,
  updated_at timestamptz default now()
);

-- Update updated_at trigger
create or replace function update_updated_at_column()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger update_service_requests_updated_at
  before update on public.service_requests
  for each row execute procedure update_updated_at_column();

-- ---- Files table ----
create table public.files (
  id uuid default uuid_generate_v4() primary key,
  request_id uuid references public.service_requests(id) on delete cascade not null,
  file_name text not null,
  file_url text not null,
  file_size bigint,
  file_type text,
  created_at timestamptz default now() not null
);

-- ---- Notifications table ----
create table public.notifications (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.users(id) on delete cascade not null,
  title text,
  message text not null,
  read_status boolean default false not null,
  created_at timestamptz default now() not null
);

-- ============================================================
-- Row Level Security (RLS) Policies
-- ============================================================

-- Enable RLS on all tables
alter table public.users enable row level security;
alter table public.service_requests enable row level security;
alter table public.files enable row level security;
alter table public.notifications enable row level security;

-- Users: can read/update own profile
create policy "Users can view own profile"
  on public.users for select
  using (auth.uid() = id);

create policy "Users can update own profile"
  on public.users for update
  using (auth.uid() = id);

-- Service Requests: clients see own, admins see all
create policy "Users can view own requests"
  on public.service_requests for select
  using (auth.uid() = user_id);

create policy "Users can create requests"
  on public.service_requests for insert
  with check (auth.uid() = user_id);

create policy "Admins can view all requests"
  on public.service_requests for select
  using (
    exists (
      select 1 from public.users
      where id = auth.uid() and role = 'admin'
    )
  );

create policy "Admins can update requests"
  on public.service_requests for update
  using (
    exists (
      select 1 from public.users
      where id = auth.uid() and role = 'admin'
    )
  );

-- Files: viewable by request owner
create policy "Users can view files for own requests"
  on public.files for select
  using (
    exists (
      select 1 from public.service_requests
      where id = files.request_id and user_id = auth.uid()
    )
  );

create policy "Admins can manage files"
  on public.files for all
  using (
    exists (
      select 1 from public.users
      where id = auth.uid() and role = 'admin'
    )
  );

-- Notifications: users see own
create policy "Users can view own notifications"
  on public.notifications for select
  using (auth.uid() = user_id);

create policy "Users can update own notifications"
  on public.notifications for update
  using (auth.uid() = user_id);

-- ============================================================
-- Storage bucket for file uploads
-- ============================================================

-- Run these in Supabase Storage settings, or via SQL:
-- insert into storage.buckets (id, name, public) values ('deliverables', 'deliverables', false);
-- insert into storage.buckets (id, name, public) values ('property-images', 'property-images', false);
