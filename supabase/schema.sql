-- Ejecutar en el editor SQL de Supabase.
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null check (char_length(name) between 3 and 80),
  email text not null check (char_length(email) <= 120),
  phone text not null check (char_length(phone) <= 20),
  message text not null check (char_length(message) between 10 and 800)
);

alter table public.contact_messages enable row level security;

-- El público solo puede insertar. Los mensajes se leen desde el panel de Supabase.
drop policy if exists "Cualquiera puede enviar un mensaje" on public.contact_messages;
create policy "Cualquiera puede enviar un mensaje"
  on public.contact_messages for insert
  to anon, authenticated
  with check (true);

-- Desde 2026 Supabase no expone las tablas nuevas a la API sin un permiso explícito.
grant insert on table public.contact_messages to anon, authenticated;
