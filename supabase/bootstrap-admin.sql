do $$
declare
  owner_email text := lower('REPLACE_WITH_OWNER_EMAIL');
  updated_count integer;
begin
  if owner_email = 'replace_with_owner_email' then
    raise exception 'Edit owner_email in this file before running it.';
  end if;

  update public.profiles as profile
  set role = 'admin'
  from auth.users as auth_user
  where profile.id = auth_user.id
    and lower(auth_user.email) = owner_email;

  get diagnostics updated_count = row_count;
  if updated_count <> 1 then
    raise exception 'Expected one matching registered account; updated % rows.', updated_count;
  end if;
end;
$$;
