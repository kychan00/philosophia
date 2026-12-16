-- Run after migration 08 ONLY in an isolated test DB. No production fixtures.
-- All fixture writes, including reactions, are rolled back.
begin;
insert into public.brujula_group_comments_2027a(id,nrc,display_name,body,recommendation,accepted_rules,status)
values ('a8556867-0608-45b4-b0a8-d9aa5df4cd01','55177','QA likes 1','Comentario de prueba transaccional.','yes',true,'approved'),
       ('a8556867-0608-45b4-b0a8-d9aa5df4cd02','55177','QA likes 2','Comentario de prueba transaccional.','neutral',true,'rejected');
set local role anon;
do $$
declare
  a uuid:='a8556867-0608-45b4-b0a8-d9aa5df4cd01';
  hidden_id uuid:='a8556867-0608-45b4-b0a8-d9aa5df4cd02';
  b1 uuid:='bfac5d38-a614-4db6-ae39-7b62a74d0201';
  b2 uuid:='bfac5d38-a614-4db6-ae39-7b62a74d0202';
  r record;
begin
  if has_table_privilege(current_user,'brujula_reactions_private.opinion_likes_2027a','SELECT,INSERT,UPDATE,DELETE') then raise exception 'QA: tabla privada accesible'; end if;
  select * into strict r from public.brujula_opinion_like_stats_2027a(array[a,hidden_id],b1);
  if r.comment_id<>a or r.like_count<>0 or r.liked then raise exception 'QA: estado inicial'; end if;
  select * into strict r from public.brujula_set_opinion_like_2027a(a,b1,true);
  if r.like_count<>1 or not r.liked then raise exception 'QA: alta'; end if;
  select * into strict r from public.brujula_set_opinion_like_2027a(a,b1,true);
  if r.like_count<>1 or not r.liked then raise exception 'QA: idempotencia'; end if;
  select * into strict r from public.brujula_opinion_like_stats_2027a(array[a],b2);
  if r.like_count<>1 or r.liked then raise exception 'QA: aislamiento'; end if;
  select * into strict r from public.brujula_set_opinion_like_2027a(a,b2,true);
  if r.like_count<>2 or not r.liked then raise exception 'QA: segundo visitante'; end if;
  select * into strict r from public.brujula_set_opinion_like_2027a(a,b1,false);
  if r.like_count<>1 or r.liked then raise exception 'QA: retirada'; end if;
  select * into strict r from public.brujula_set_opinion_like_2027a(a,b1,false);
  if r.like_count<>1 or r.liked then raise exception 'QA: retirada repetida'; end if;
  select * into strict r from public.brujula_opinion_like_stats_2027a(array[a],null);
  if r.like_count<>1 or r.liked then raise exception 'QA: lectura sin identificador'; end if;
  begin
    perform public.brujula_set_opinion_like_2027a(hidden_id,b1,true);
    raise exception 'QA: voto a comentario oculto';
  exception when invalid_parameter_value then null; end;
  begin
    perform public.brujula_set_opinion_like_2027a(a,null,true);
    raise exception 'QA: voto sin identificador';
  exception when invalid_parameter_value then null; end;
  begin
    perform public.brujula_opinion_like_stats_2027a(array_fill(a,array[101]),b1);
    raise exception 'QA: lote no acotado';
  exception when invalid_parameter_value then null; end;
end $$;
reset role;
-- Simulate 30 recent likes by one token without sending any external requests.
insert into public.brujula_group_comments_2027a(id,nrc,display_name,body,recommendation,accepted_rules,status,created_at)
select md5('like-qa-'||i)::uuid,'55177','QA fixture '||i,'Comentario de prueba transaccional.','yes',true,'approved',now()-interval '1 day'
from generate_series(1,30) i;
insert into brujula_reactions_private.opinion_likes_2027a(comment_id,browser_hash)
select md5('like-qa-'||i)::uuid,sha256(convert_to('bfac5d38-a614-4db6-ae39-7b62a74d0203','UTF8'))
from generate_series(1,30) i;
set local role anon;
do $$
begin
  begin
    perform public.brujula_set_opinion_like_2027a('a8556867-0608-45b4-b0a8-d9aa5df4cd01','bfac5d38-a614-4db6-ae39-7b62a74d0203',true);
    raise exception 'QA: límite por navegador omitido' using errcode='22023';
  exception when raise_exception then null; end;
end $$;
reset role;
-- Reach the shared limit; a repeat or withdrawal must still work.
insert into brujula_reactions_private.opinion_likes_2027a(comment_id,browser_hash)
select 'a8556867-0608-45b4-b0a8-d9aa5df4cd01',sha256(convert_to('global-qa-'||i,'UTF8'))
from generate_series(1,90) i;
set local role anon;
do $$
declare r record;
begin
  begin
    perform public.brujula_set_opinion_like_2027a('a8556867-0608-45b4-b0a8-d9aa5df4cd01','bfac5d38-a614-4db6-ae39-7b62a74d0204',true);
    raise exception 'QA: límite global omitido' using errcode='22023';
  exception when raise_exception then null; end;
  select * into strict r from public.brujula_set_opinion_like_2027a('a8556867-0608-45b4-b0a8-d9aa5df4cd01','bfac5d38-a614-4db6-ae39-7b62a74d0202',true);
  if r.like_count<>91 or not r.liked then raise exception 'QA: reintento tras límite'; end if;
  select * into strict r from public.brujula_set_opinion_like_2027a('a8556867-0608-45b4-b0a8-d9aa5df4cd01','bfac5d38-a614-4db6-ae39-7b62a74d0202',false);
  if r.like_count<>90 or r.liked then raise exception 'QA: retirada tras límite'; end if;
end $$;
reset role;
update public.brujula_group_comments_2027a set status='rejected' where id='a8556867-0608-45b4-b0a8-d9aa5df4cd01';
set local role authenticated;
do $$
begin
  if exists(select 1 from public.brujula_opinion_like_stats_2027a(array['a8556867-0608-45b4-b0a8-d9aa5df4cd01'::uuid],null)) then raise exception 'QA: recuento de comentario retirado visible'; end if;
  if has_table_privilege(current_user,'brujula_reactions_private.opinion_likes_2027a','SELECT,INSERT,UPDATE,DELETE') then raise exception 'QA: tabla privada accesible'; end if;
end $$;
reset role;
rollback;
