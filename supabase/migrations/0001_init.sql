-- ========== Enums ==========
create type public.user_role as enum ('vendedor', 'coordinador', 'admin');
create type public.lead_status as enum ('nuevo', 'contactado', 'calificado', 'propuesta', 'ganado', 'perdido');

-- ========== profiles ==========
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  nombre text not null default '',
  rol public.user_role not null default 'vendedor',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ========== leads ==========
create table public.leads (
  id uuid primary key default gen_random_uuid(),
  nombre text not null,
  empresa text,
  telefono text,
  email text,
  fuente text,
  estado public.lead_status not null default 'nuevo',
  vendedor_id uuid references public.profiles(id) on delete set null,
  notas text,
  comision numeric(5,2) not null default 0 check (comision >= 0 and comision <= 100),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index leads_vendedor_id_idx on public.leads(vendedor_id);
create index leads_estado_idx on public.leads(estado);

-- ========== updated_at trigger (shared) ==========
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger profiles_set_updated_at
  before update on public.profiles
  for each row execute function public.set_updated_at();

create trigger leads_set_updated_at
  before update on public.leads
  for each row execute function public.set_updated_at();

-- ========== auto-create profile on signup ==========
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, nombre, rol)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data->>'nombre', split_part(new.email, '@', 1)),
    coalesce((new.raw_user_meta_data->>'rol')::public.user_role, 'vendedor')
  );
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ========== helper: current user's role (breaks RLS recursion) ==========
create or replace function public.get_user_role()
returns public.user_role
language sql
security definer
stable
set search_path = public
as $$
  select rol from public.profiles where id = auth.uid();
$$;

-- ========== enable RLS ==========
alter table public.profiles enable row level security;
alter table public.leads enable row level security;
