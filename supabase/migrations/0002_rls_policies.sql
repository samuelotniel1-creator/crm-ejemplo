-- ================= profiles policies =================
-- Everyone can read their own profile; coordinador/admin can read all
-- (needed to populate "assign to vendedor" dropdowns and show names on leads).
create policy profiles_select on public.profiles
  for select
  using (
    id = auth.uid()
    or public.get_user_role() in ('coordinador', 'admin')
  );

-- Users may update their own row; only admin may change anyone's row.
-- (rol changes are further restricted by trigger below.)
create policy profiles_update on public.profiles
  for update
  using (id = auth.uid() or public.get_user_role() = 'admin')
  with check (id = auth.uid() or public.get_user_role() = 'admin');

-- No insert/delete policies for authenticated users: profiles are created
-- only via the handle_new_user trigger (security definer) or the service role.

create or replace function public.enforce_profiles_update_restrictions()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if new.rol is distinct from old.rol and public.get_user_role() <> 'admin' then
    raise exception 'Solo un admin puede cambiar el rol de un usuario';
  end if;
  return new;
end;
$$;

create trigger profiles_before_update
  before update on public.profiles
  for each row execute function public.enforce_profiles_update_restrictions();

-- ================= leads policies =================
-- SELECT: vendedor sees only their assigned leads; coordinador/admin see all.
create policy leads_select on public.leads
  for select
  using (
    public.get_user_role() in ('coordinador', 'admin')
    or vendedor_id = auth.uid()
  );

-- INSERT: only coordinador/admin create leads (vendedores only work leads
-- assigned to them, they don't create new ones).
create policy leads_insert on public.leads
  for insert
  with check (public.get_user_role() in ('coordinador', 'admin'));

-- UPDATE: same row-visibility as SELECT; column-level rules via trigger below.
create policy leads_update on public.leads
  for update
  using (
    public.get_user_role() in ('coordinador', 'admin')
    or vendedor_id = auth.uid()
  )
  with check (
    public.get_user_role() in ('coordinador', 'admin')
    or vendedor_id = auth.uid()
  );

-- DELETE: only coordinador/admin.
create policy leads_delete on public.leads
  for delete
  using (public.get_user_role() in ('coordinador', 'admin'));

create or replace function public.enforce_leads_update_restrictions()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  current_role public.user_role := public.get_user_role();
begin
  if current_role = 'vendedor' then
    if new.vendedor_id is distinct from old.vendedor_id then
      raise exception 'Un vendedor no puede reasignar el lead';
    end if;
    if new.comision is distinct from old.comision then
      raise exception 'Un vendedor no puede editar la comisión';
    end if;
  elsif current_role = 'coordinador' then
    if new.comision is distinct from old.comision then
      raise exception 'Un coordinador no puede editar la comisión';
    end if;
  end if;
  -- admin: no restrictions
  return new;
end;
$$;

create trigger leads_before_update
  before update on public.leads
  for each row execute function public.enforce_leads_update_restrictions();
