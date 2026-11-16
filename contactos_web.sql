-- =====================================================================
-- ARQUEO · Formulario de la página web (tabla contactos_web)
-- Pega TODO este archivo en Supabase → SQL Editor → Run.
-- Es seguro: NO borra datos y se puede ejecutar las veces que quieras.
-- Cualquiera puede ENVIAR el formulario (insertar), pero nadie puede
-- leerlo desde internet: solo ustedes, desde Supabase (Table Editor).
-- =====================================================================
create table if not exists public.contactos_web (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  nombre text not null check (length(nombre) <= 120),
  negocio text not null check (length(negocio) <= 120),
  whatsapp text not null check (length(whatsapp) <= 30),
  correo text check (length(correo) <= 160),
  rubro text check (length(rubro) <= 160),
  donde_vende text check (length(donde_vende) <= 40),
  plan_interes text check (length(plan_interes) <= 40),
  mensaje text check (length(mensaje) <= 2000)
);
alter table public.contactos_web enable row level security;
drop policy if exists "cualquiera puede enviar" on public.contactos_web;
create policy "cualquiera puede enviar" on public.contactos_web for insert to anon, authenticated with check (true);
grant insert on public.contactos_web to anon, authenticated;
revoke select, update, delete on public.contactos_web from anon, authenticated;

notify pgrst, 'reload schema';

select case when exists (select 1 from information_schema.tables where table_name = 'contactos_web')
  then '✔ listo: tabla contactos_web creada' else '✘ FALTA' end as estado;
