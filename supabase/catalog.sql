begin;
create schema if not exists private;
create table private.shop_owner (
 singleton boolean primary key default true check(singleton),
 user_id uuid not null references auth.users(id) on delete cascade
);
revoke all on private.shop_owner from public,anon,authenticated;
create function public.is_shop_owner() returns boolean language sql stable security definer set search_path='' as $$
 select exists(select from private.shop_owner where user_id=auth.uid())
$$;
revoke all on function public.is_shop_owner() from public;
grant execute on function public.is_shop_owner() to authenticated,anon;

create table public.categories(id text primary key default gen_random_uuid()::text,name text unique not null check(length(trim(name)) between 1 and 80),hidden boolean not null default false);
create table public.types(like public.categories including all);
create table public.designs(
 id uuid primary key default gen_random_uuid(), title text not null check(length(trim(title))>0),
 code text unique not null check(code ~ '^[A-Z0-9_-]{1,40}$'),
 category text not null references public.categories(id), garment text not null references public.types(id),
 pattern text not null default '', colours text not null default '', combination text not null default '',
 alt text not null check(length(trim(alt))>0), hidden boolean not null default false,
 file text unique not null, video boolean not null default false,
 width int not null check(width>0),height int not null check(height>0),
 temporary boolean not null default false, created_at timestamptz not null default now()
);
alter table public.categories enable row level security;
alter table public.types enable row level security;
alter table public.designs enable row level security;
revoke all on public.categories,public.types,public.designs from public,anon,authenticated;
grant select on public.categories,public.types,public.designs to anon,authenticated;
grant insert,update,delete on public.categories,public.types,public.designs to authenticated;
create policy owner on public.categories for all to authenticated using (public.is_shop_owner()) with check(public.is_shop_owner());
create policy owner on public.types for all to authenticated using (public.is_shop_owner()) with check(public.is_shop_owner());
create policy owner on public.designs for all to authenticated using (public.is_shop_owner()) with check(public.is_shop_owner());
create policy visible on public.categories for select using (not hidden);
create policy visible on public.types for select using (not hidden);
create policy visible on public.designs for select using (not hidden and exists(select from public.categories where id=category and not hidden) and exists(select from public.types where id=garment and not hidden));

insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
values ('designs','designs',false,20971520,array['image/webp','video/mp4','video/webm']);
create policy design_owner on storage.objects for all to authenticated using(bucket_id='designs' and public.is_shop_owner()) with check(bucket_id='designs' and public.is_shop_owner());
create policy design_read on storage.objects for select using(bucket_id='designs' and exists(select from public.designs where file=storage.objects.name));
commit;
