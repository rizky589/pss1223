create extension if not exists "pgcrypto";

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  role text not null default 'user' check (role in ('admin', 'user')),
  avatar_url text,
  created_at timestamptz not null default now()
);

create table if not exists public.kegiatan (
  id uuid primary key default gen_random_uuid(),
  judul text not null,
  deskripsi text,
  kabupaten text not null,
  tanggal date not null,
  foto_url text,
  materi_url text,
  created_by text,
  created_at timestamptz not null default now()
);

create table if not exists public.materi (
  id uuid primary key default gen_random_uuid(),
  judul text not null,
  kategori text not null check (kategori in ('Panduan Narasi', 'Materi EPSS')),
  deskripsi text,
  file_url text,
  created_at timestamptz not null default now()
);

create table if not exists public.permintaan_pembinaan (
  id uuid primary key default gen_random_uuid(),
  nama_opd text not null,
  kabupaten text not null,
  topik text not null,
  deskripsi text,
  narahubung text not null,
  telepon text not null,
  email_opd text,
  dokumen_url text,
  status text not null default 'Masuk' check (status in ('Masuk', 'Diproses', 'Selesai')),
  catatan_admin text,
  created_at timestamptz not null default now()
);

alter table public.permintaan_pembinaan
  add column if not exists dokumen_url text;

create table if not exists public.feedback (
  id uuid primary key default gen_random_uuid(),
  nama text not null,
  instansi text,
  pesan text not null,
  rating int not null default 5 check (rating between 1 and 5),
  created_at timestamptz not null default now()
);

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, role)
  values (new.id, new.raw_user_meta_data ->> 'full_name', 'user')
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

alter table public.profiles enable row level security;
alter table public.kegiatan enable row level security;
alter table public.materi enable row level security;
alter table public.permintaan_pembinaan enable row level security;
alter table public.feedback enable row level security;

create policy "Public read kegiatan" on public.kegiatan for select using (true);
create policy "Public read materi" on public.materi for select using (true);
create policy "Public insert permintaan" on public.permintaan_pembinaan for insert with check (true);
create policy "Public insert feedback" on public.feedback for insert with check (true);
create policy "Users read own profile" on public.profiles for select using (auth.uid() = id);

insert into storage.buckets (id, name, public)
values ('pss', 'pss', true)
on conflict (id) do update set public = true;
