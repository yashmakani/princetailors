begin;
create table if not exists public.bookings (
 id uuid primary key default gen_random_uuid(),
 created_at timestamptz not null default now(),
 customer text not null check(length(trim(customer)) between 2 and 80),
 mobile text not null check(mobile ~ '^[6-9][0-9]{9}$'),
 garment text not null check(length(trim(garment)) between 1 and 60),
 required_date date not null,
 message text check(length(message)<=600),
 design_id uuid references public.designs(id) on delete set null,
 design_code text,
 status text not null default 'New' check(status in ('New','Contacted','Confirmed','Closed'))
);
alter table public.bookings enable row level security;
revoke all on public.bookings from public, anon, authenticated;
grant select,update(status) on public.bookings to authenticated;
drop policy if exists owner_access on public.bookings;
create policy owner_access on public.bookings to authenticated using(public.is_shop_owner()) with check(public.is_shop_owner());
alter table public.design_enquiries add column if not exists status text not null default 'New' check(status in ('New','Reviewed','Closed'));
grant update(status) on public.design_enquiries to authenticated;
drop policy if exists owner_update on public.design_enquiries;
create policy owner_update on public.design_enquiries for update to authenticated using(public.is_shop_owner()) with check(public.is_shop_owner());
create index if not exists booking_recent on public.bookings(mobile,created_at);
create or replace function public.request_booking(person text, phone text, item text, needed date, note text, ref text)
returns text language plpgsql security definer set search_path='' as '
declare
 design_uuid uuid;
begin
 if needed < (now() at time zone ''Asia/Kolkata'')::date then return ''date''; end if;
 if ref is not null then
 design_uuid := (select d.id from public.designs d
 join public.categories c on c.id=d.category
 join public.types t on t.id=d.garment
 where d.code=ref and not d.hidden and not c.hidden and not t.hidden);
 if design_uuid is null then return ''code''; end if;
 end if;
 perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtext(phone));
 if exists(select 1 from public.bookings where mobile=phone and created_at>now()-interval ''2 minutes'')
 or exists(select 1 from public.bookings where mobile=phone and created_at>now()-interval ''1 hour'' offset 4) then return ''wait''; end if;
 insert into public.bookings(customer,mobile,garment,required_date,message,design_id,design_code)
 values(person,phone,item,needed,note,design_uuid,ref);
 return ''saved'';
end;';
revoke all on function public.request_booking(text,text,text,date,text,text) from public;
grant execute on function public.request_booking(text,text,text,date,text,text) to anon,authenticated;

alter table public.design_enquiries add column if not exists garment text;
alter table public.design_enquiries alter column design_code drop not null;
create index if not exists wear_recent on public.design_enquiries(lower(garment),recipient,created_at);
create or replace function public.record_wear_enquiry(wear text, contact_name text)
returns void language plpgsql security definer set search_path='' as '
begin
 if wear is null or length(trim(wear)) not between 1 and 60 or contact_name not in (''Alpesh'',''Ketan'') then raise exception ''Invalid selection''; end if;
 wear := trim(wear);
 if not exists(select 1 from public.types where not hidden and lower(name)=lower(wear))
 and wear not in (''Shirt'',''Trousers'',''Suit'',''Blazer'',''Overshirt'',''Jacket'',''Kurta'',''Dhoti'',''Koti'',''Jodhpuri'',''Sherwani'',''Corporate uniforms'',''Traditional wear'',''Formal wear'',''Casual wear'',''Other'') then return; end if;
 perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtext(lower(wear) || contact_name));
 if not exists(select 1 from public.design_enquiries where lower(garment)=lower(wear) and recipient=contact_name and created_at>now()-interval ''10 seconds'') then
 insert into public.design_enquiries(garment,recipient) values(wear,contact_name);
 end if;
end;';
revoke all on function public.record_wear_enquiry(text,text) from public;
grant execute on function public.record_wear_enquiry(text,text) to anon,authenticated;
revoke execute on function public.record_design_enquiry(text,text) from public,anon,authenticated;
notify pgrst, 'reload schema';
commit;
select to_regprocedure('public.record_wear_enquiry(text,text)') is not null as enquiries_ready, to_regprocedure('public.request_booking(text,text,text,date,text,text)') is not null as form_ready;
