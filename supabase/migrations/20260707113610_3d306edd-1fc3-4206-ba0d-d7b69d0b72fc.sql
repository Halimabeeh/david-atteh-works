create type public.app_role as enum ('admin');

create table public.user_roles (
    id uuid primary key default gen_random_uuid(),
    user_id uuid references auth.users(id) on delete cascade not null,
    role public.app_role not null,
    created_at timestamp with time zone not null default now(),
    updated_at timestamp with time zone not null default now(),
    unique (user_id, role)
);

grant select, insert, update, delete on public.user_roles to service_role;
grant select on public.user_roles to authenticated;

alter table public.user_roles enable row level security;

create or replace function public.update_updated_at_column()
returns trigger
language plpgsql
set search_path = public
as $$
begin
    new.updated_at = now();
    return new;
end;
$$;

create trigger update_user_roles_updated_at
before update on public.user_roles
for each row
execute function public.update_updated_at_column();

create policy "Users can view own roles"
on public.user_roles
for select
to authenticated
using (auth.uid() = user_id);

create or replace function public.has_role(_user_id uuid, _role public.app_role)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.user_roles
    where user_id = _user_id
      and role = _role
  )
$$;

grant execute on function public.has_role(uuid, public.app_role) to authenticated;

create policy "Admins can manage roles"
on public.user_roles
for all
to authenticated
using (public.has_role(auth.uid(), 'admin'))
with check (public.has_role(auth.uid(), 'admin'));

insert into public.user_roles (user_id, role)
values ('a3375cfa-d2d1-49ea-b204-71ec41e452ec', 'admin');

drop policy if exists "Authenticated can insert projects" on public.projects;
drop policy if exists "Authenticated can update projects" on public.projects;
drop policy if exists "Authenticated can delete projects" on public.projects;

create policy "Admins can insert projects"
on public.projects
for insert
to authenticated
with check (public.has_role(auth.uid(), 'admin'));

create policy "Admins can update projects"
on public.projects
for update
to authenticated
using (public.has_role(auth.uid(), 'admin'))
with check (public.has_role(auth.uid(), 'admin'));

create policy "Admins can delete projects"
on public.projects
for delete
to authenticated
using (public.has_role(auth.uid(), 'admin'));
