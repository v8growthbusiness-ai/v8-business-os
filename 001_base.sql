create schema if not exists private;
create type public.member_role as enum ('owner','admin','member');
create table public.companies (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(trim(name)) between 2 and 120),
  created_at timestamptz not null default now()
);
create table public.memberships (
  company_id uuid not null references public.companies on delete cascade,
  user_id uuid not null references auth.users on delete cascade,
  role public.member_role not null default 'member',
  primary key (company_id, user_id)
);
create table public.activity_logs (
  id bigint generated always as identity primary key,
  company_id uuid not null references public.companies on delete cascade,
  user_id uuid, action text not null,
  created_at timestamptz not null default now()
);
create function private.has_role(c uuid, roles public.member_role[]) returns boolean
language sql stable security definer set search_path = '' as $$
  select exists(select 1 from public.memberships m
    where m.company_id = c and m.user_id = auth.uid() and m.role = any(roles));
$$;
grant usage on schema private to authenticated;
grant execute on function private.has_role to authenticated;

alter table public.companies enable row level security;
alter table public.memberships enable row level security;
alter table public.activity_logs enable row level security;
revoke all on public.companies, public.memberships, public.activity_logs from anon, authenticated;
grant select, update(name) on public.companies to authenticated;
grant select, insert, update(role), delete on public.memberships to authenticated;
grant select on public.activity_logs to authenticated;

create policy read on public.companies for select to authenticated
  using (private.has_role(id, '{owner,admin,member}'));
create policy edit on public.companies for update to authenticated
  using (private.has_role(id, '{owner,admin}')) with check (private.has_role(id, '{owner,admin}'));
create policy read on public.memberships for select to authenticated
  using (private.has_role(company_id, '{owner,admin,member}'));
-- só o dono gerencia a equipe; vínculos de dono não podem ser alterados
create policy manage on public.memberships for all to authenticated
  using (role <> 'owner' and private.has_role(company_id, '{owner}'))
  with check (role <> 'owner' and private.has_role(company_id, '{owner}'));
create policy read on public.activity_logs for select to authenticated
  using (private.has_role(company_id, '{owner,admin}'));

create function public.create_company(company_name text) returns uuid
language plpgsql security definer set search_path = '' as $$
declare new_id uuid;
begin
  if auth.uid() is null then raise exception 'não autenticado'; end if;
  insert into public.companies(name) values (trim(company_name)) returning id into new_id;
  insert into public.memberships values (new_id, auth.uid(), 'owner');
  insert into public.activity_logs(company_id, user_id, action) values (new_id, auth.uid(), 'empresa criada');
  return new_id;
end $$;
revoke execute on function public.create_company from public, anon;
grant execute on function public.create_company to authenticated;
