-- Student reading recommendations: shared by curricular title + code, not by teacher.
-- Additive migration only; existing conversations, permissions and catalog remain intact.
begin;
create table public.brujula_readings_2027a (
 id uuid primary key default gen_random_uuid(),
 course_id text not null references brujula_private.course_keys(course_id),
 display_name text not null check (char_length(btrim(display_name)) between 2 and 60),
 title text not null check (char_length(btrim(title)) between 1 and 240),
 author text not null check (char_length(btrim(author)) between 1 and 180),
 body text not null check (char_length(btrim(body)) between 10 and 1000),
 accepted_rules boolean not null check (accepted_rules),
 status text not null default 'approved' check (status in ('pending','approved','rejected')),
 created_at timestamptz not null default now()
);
alter table public.brujula_readings_2027a enable row level security;
revoke all on public.brujula_readings_2027a from public,anon,authenticated;
grant select(id,course_id,display_name,title,author,body,created_at) on public.brujula_readings_2027a to anon,authenticated;
grant insert(course_id,display_name,title,author,body,accepted_rules) on public.brujula_readings_2027a to anon,authenticated;
create policy brujula_readings_select_approved on public.brujula_readings_2027a for select to anon,authenticated using (status='approved');
create policy brujula_readings_insert_approved on public.brujula_readings_2027a for insert to anon,authenticated with check (status='approved' and accepted_rules);
create index brujula_readings_public_feed on public.brujula_readings_2027a(course_id,created_at desc,id desc) where status='approved';
create index brujula_readings_recent on public.brujula_readings_2027a(created_at desc);
create function brujula_private.limit_readings_2027a() returns trigger
language plpgsql security definer set search_path='' as $$
declare recent integer; same_name integer;
begin
 perform pg_catalog.pg_advisory_xact_lock(202710,730);
 new.display_name:=pg_catalog.btrim(new.display_name);
 new.title:=pg_catalog.btrim(new.title);
 new.author:=pg_catalog.btrim(new.author);
 new.body:=pg_catalog.btrim(new.body);
 select count(*) filter(where created_at>now()-interval '1 minute'),
 count(*) filter(where lower(btrim(display_name))=lower(new.display_name))
 into recent,same_name from public.brujula_readings_2027a where created_at>now()-interval '10 minutes';
 if recent>=20 or same_name>=3 then raise exception 'Límite temporal de lecturas alcanzado' using errcode='P0001'; end if;
 return new;
end $$;
revoke all on function brujula_private.limit_readings_2027a() from public,anon,authenticated;
create trigger brujula_readings_limit before insert on public.brujula_readings_2027a for each row execute function brujula_private.limit_readings_2027a();
commit;
