begin;
create table if not exists public.design_enquiries (
 id uuid primary key default gen_random_uuid(),
 design_id uuid references public.designs(id) on delete set null,
 design_code text not null,
 recipient text not null check (recipient in ('Alpesh','Ketan')),
 created_at timestamptz not null default now()
);
alter table public.design_enquiries enable row level security;
revoke all on public.design_enquiries from public, anon, authenticated;
grant select on public.design_enquiries to authenticated;
drop policy if exists owner_read on public.design_enquiries;
create policy owner_read on public.design_enquiries for select to authenticated using(public.is_shop_owner());
create index if not exists design_enquiries_recent on public.design_enquiries(design_id,recipient,created_at);
commit;
select to_regclass('public.design_enquiries') is not null as table_ready;
begin;
create or replace function public.record_design_enquiry(design_ref text, contact_name text)
returns void language plpgsql security definer set search_path='' as '
declare design_uuid uuid := (
 select d.id from public.designs d
 join public.categories c on c.id=d.category
 join public.types t on t.id=d.garment
 where d.code=design_ref and not d.hidden and not c.hidden and not t.hidden);
begin
 if design_uuid is null or contact_name not in (''Alpesh'',''Ketan'') then raise exception ''Invalid selection''; end if;
 perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtext(design_ref || contact_name));
 if not exists(select from public.design_enquiries where design_id=design_uuid and recipient=contact_name and created_at>now()-interval ''10 seconds'') then
 insert into public.design_enquiries(design_id,design_code,recipient) values(design_uuid,design_ref,contact_name);
 end if;
end ';
revoke all on function public.record_design_enquiry(text,text) from public;
grant execute on function public.record_design_enquiry(text,text) to anon,authenticated;
notify pgrst, 'reload schema';
commit;
select to_regprocedure('public.record_design_enquiry(text,text)') is not null as function_ready, (select count(*) from public.designs) as designs;
