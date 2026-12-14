-- Additive Q&A, distinct from opinions. All rows are scoped to the official NRC.
begin;
create table public.brujula_questions_2027a (
 id uuid primary key default gen_random_uuid(),
 nrc text not null references brujula_private.group_keys_2027a(nrc),
 display_name text not null check(char_length(btrim(display_name)) between 2 and 60),
 body text not null check(char_length(btrim(body)) between 10 and 1000),
 accepted_rules boolean not null check(accepted_rules),
 status text not null default 'pending' check(status in ('pending','approved','rejected')),
 created_at timestamptz not null default now(),
 unique(id,nrc)
);
create table public.brujula_answers_2027a (
 id uuid primary key default gen_random_uuid(),
 question_id uuid not null,
 nrc text not null,
 display_name text not null check(char_length(btrim(display_name)) between 2 and 60),
 body text not null check(char_length(btrim(body)) between 10 and 1000),
 accepted_rules boolean not null check(accepted_rules),
 status text not null default 'pending' check(status in ('pending','approved','rejected')),
 created_at timestamptz not null default now(),
 foreign key(question_id,nrc) references public.brujula_questions_2027a(id,nrc)
);
alter table public.brujula_questions_2027a enable row level security;
alter table public.brujula_answers_2027a enable row level security;
revoke all on public.brujula_questions_2027a, public.brujula_answers_2027a from public,anon,authenticated;
grant select(id,nrc,display_name,body,created_at) on public.brujula_questions_2027a to anon,authenticated;
grant select(id,question_id,nrc,display_name,body,created_at) on public.brujula_answers_2027a to anon,authenticated;
grant insert(nrc,display_name,body,accepted_rules) on public.brujula_questions_2027a to anon,authenticated;
grant insert(question_id,nrc,display_name,body,accepted_rules) on public.brujula_answers_2027a to anon,authenticated;
create policy qa_question_read on public.brujula_questions_2027a for select to anon,authenticated using(status='approved');
create policy qa_question_submit on public.brujula_questions_2027a for insert to anon,authenticated with check(status='pending' and accepted_rules);
-- The subquery is evaluated as the caller and sees only approved questions under RLS.
create policy qa_answer_read on public.brujula_answers_2027a for select to anon,authenticated using(status='approved' and exists(select 1 from public.brujula_questions_2027a q where q.id=question_id and q.nrc=brujula_answers_2027a.nrc));
create policy qa_answer_submit on public.brujula_answers_2027a for insert to anon,authenticated with check(status='pending' and accepted_rules and exists(select 1 from public.brujula_questions_2027a q where q.id=question_id and q.nrc=brujula_answers_2027a.nrc));
create index qa_question_feed on public.brujula_questions_2027a(nrc,created_at desc,id) where status='approved';
create index qa_answer_feed on public.brujula_answers_2027a(question_id,nrc,created_at,id);
create index qa_question_rate on public.brujula_questions_2027a(created_at);
create index qa_answer_rate on public.brujula_answers_2027a(created_at);
-- Private trigger, not callable through Data API. Shared limits across Q&A.
create function brujula_private.limit_qa_2027a() returns trigger
language plpgsql security definer set search_path='' as $$
declare recent integer; same_name integer; waiting integer;
begin
 perform pg_catalog.pg_advisory_xact_lock(202710,729);
 new.display_name:=pg_catalog.btrim(new.display_name);
 new.body:=pg_catalog.btrim(new.body);
 select count(*) filter(where created_at>now()-interval '1 minute'),
 count(*) filter(where created_at>now()-interval '10 minutes' and lower(btrim(display_name))=lower(new.display_name)),
 count(*) filter(where status='pending')
 into recent,same_name,waiting
 from (select created_at,display_name,status from public.brujula_questions_2027a where created_at>now()-interval '10 minutes' or status='pending'
 union all select created_at,display_name,status from public.brujula_answers_2027a where created_at>now()-interval '10 minutes' or status='pending') posts;
 if recent>=20 or same_name>=5 or waiting>=500 then raise exception 'Límite temporal de preguntas y respuestas alcanzado' using errcode='P0001'; end if;
 return new;
end $$;
revoke all on function brujula_private.limit_qa_2027a() from public,anon,authenticated;
create trigger qa_question_limit before insert on public.brujula_questions_2027a for each row execute function brujula_private.limit_qa_2027a();
create trigger qa_answer_limit before insert on public.brujula_answers_2027a for each row execute function brujula_private.limit_qa_2027a();
commit;
