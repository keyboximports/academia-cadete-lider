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

-- Límite contra spam en el servidor: 3 mensajes por hora por correo o celular, 60 en total.
create or replace function public.limit_contact_messages()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  -- Evita que envíos simultáneos se salten el conteo.
  perform pg_advisory_xact_lock(hashtext('contact_messages'));
  -- La fecha la pone el servidor, aunque el cliente envíe otra.
  new.created_at := now();

  if (
    select count(*) from public.contact_messages
    where created_at > now() - interval '1 hour'
      and (lower(email) = lower(new.email) or phone = new.phone)
  ) >= 3 then
    raise exception 'rate_limit';
  end if;

  if (
    select count(*) from public.contact_messages
    where created_at > now() - interval '1 hour'
  ) >= 60 then
    raise exception 'rate_limit';
  end if;

  return new;
end;
$$;

drop trigger if exists limit_contact_messages on public.contact_messages;
create trigger limit_contact_messages
  before insert on public.contact_messages
  for each row execute function public.limit_contact_messages();
