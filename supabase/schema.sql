-- Lacrada - esquema base (ejecutar en Supabase SQL Editor)
-- Fase 3+: cartas, fotos, pagos, eventos

create extension if not exists pgcrypto;

-- Estados
do $$ begin
  create type carta_estado as enum ('borrador', 'pendiente', 'pagada', 'bloqueada');
exception when duplicate_object then null; end $$;

do $$ begin
  create type pago_estado as enum ('pendiente', 'aprobado', 'rechazado', 'reembolsado', 'error');
exception when duplicate_object then null; end $$;

create table if not exists public.cartas (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  plantilla text not null,
  contenido jsonb not null default '{}'::jsonb,
  plan text not null default 'esencial',
  estado carta_estado not null default 'borrador',
  email text,
  token_edicion_hash text not null,
  creada_en timestamptz not null default now(),
  actualizada_en timestamptz not null default now(),
  expira_en timestamptz
);

create index if not exists cartas_slug_idx on public.cartas (slug);
create index if not exists cartas_estado_idx on public.cartas (estado);
create index if not exists cartas_creada_en_idx on public.cartas (creada_en);

create table if not exists public.fotos (
  id uuid primary key default gen_random_uuid(),
  carta_id uuid not null references public.cartas(id) on delete cascade,
  ruta text not null,
  pie text not null default '',
  orden integer not null default 0,
  creada_en timestamptz not null default now()
);

create index if not exists fotos_carta_id_idx on public.fotos (carta_id, orden);

create table if not exists public.pagos (
  id uuid primary key default gen_random_uuid(),
  carta_id uuid not null references public.cartas(id) on delete cascade,
  referencia text not null unique,
  pasarela text not null,
  transaccion_id text,
  monto integer not null,
  moneda text not null default 'COP',
  pais text,
  estado pago_estado not null default 'pendiente',
  evento jsonb,
  fecha timestamptz not null default now(),
  actualizado_en timestamptz not null default now()
);

create index if not exists pagos_carta_id_idx on public.pagos (carta_id);
create index if not exists pagos_transaccion_id_idx on public.pagos (transaccion_id);

create table if not exists public.eventos (
  id uuid primary key default gen_random_uuid(),
  carta_id uuid references public.cartas(id) on delete set null,
  nombre text not null,
  metadata jsonb not null default '{}'::jsonb,
  fecha timestamptz not null default now()
);

create index if not exists eventos_nombre_fecha_idx on public.eventos (nombre, fecha);
create index if not exists eventos_carta_id_idx on public.eventos (carta_id);

-- updated_at automático (funciones separadas porque los nombres de columna difieren)
create or replace function public.set_cartas_actualizada_en()
returns trigger as $$
begin
  new.actualizada_en = now();
  return new;
end;
$$ language plpgsql;

create or replace function public.set_pagos_actualizado_en()
returns trigger as $$
begin
  new.actualizado_en = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists cartas_set_updated_at on public.cartas;
create trigger cartas_set_updated_at
before update on public.cartas
for each row execute function public.set_cartas_actualizada_en();

drop trigger if exists pagos_set_updated_at on public.pagos;
create trigger pagos_set_updated_at
before update on public.pagos
for each row execute function public.set_pagos_actualizado_en();

-- RLS: activado. Sin políticas para anon/authenticated = acceso denegado por defecto.
-- La app usa la service_role key solo en el servidor.
alter table public.cartas enable row level security;
alter table public.fotos enable row level security;
alter table public.pagos enable row level security;
alter table public.eventos enable row level security;

-- Storage: crear bucket privado "cartas-fotos" desde el panel de Supabase (Storage)
-- y marcarlo como PRIVATE (no público). Las fotos se sirven con URLs firmadas.
