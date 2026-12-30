-- Run after seeding and adding the owner, in a test project SQL editor.
-- Changes are rolled back. The owner must have at least one design.
begin;
select set_config('request.jwt.claim.sub', (select user_id::text from private.shop_owner), true);
set local role authenticated;
do $$
begin
 if not public.is_shop_owner() then raise exception 'Owner is not configured'; end if;
 if not exists(select from public.designs) then raise exception 'Load test designs first'; end if;
 update public.categories set hidden = true;
 update public.designs set hidden = false;
 if not exists(select from public.designs) then raise exception 'Owner cannot see hidden categories'; end if;
end $$;
select set_config('request.jwt.claim.sub', gen_random_uuid()::text, true);
do $$
begin
 if public.is_shop_owner() or exists(select from public.designs) then raise exception 'Non-owner visibility failure'; end if;
 delete from public.designs;
 if found then raise exception 'Non-owner deleted a row'; end if;
 begin
  insert into public.types(name) values (gen_random_uuid()::text);
  raise exception 'Non-owner inserted a row';
 exception when insufficient_privilege then null;
 end;
end $$;
set local role anon;
do $$begin
 if exists(select from public.designs) then raise exception 'Anonymous visibility failure'; end if;
end $$;
rollback;
