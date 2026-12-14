-- Run only for an empty/low-traffic 2027-A feed. No persistent test rows.
begin;
set local role anon;
insert into public.brujula_comments_2027a(course_id,display_name,body,recommendation,accepted_rules)
 values ('FI130:seminario sobre kant','QA transient 20261214','Comentario de prueba transaccional, no publicar.','neutral',true);
do $test$ begin
 if exists(select id from public.brujula_comments_2027a where display_name='QA transient 20261214') then raise exception 'pending leaked'; end if;
 begin
  insert into public.brujula_comments_2027a(course_id,display_name,body,recommendation,accepted_rules,status) values('FI130:seminario sobre kant','QA transient','Comentario de prueba privilegiada.','yes',true,'approved');
  raise exception 'status privilege incorrectly granted';
 exception when insufficient_privilege then null; end;
 begin
  update public.brujula_comments_2027a set body='una edición no permitida' where display_name='QA transient 20261214';
  raise exception 'UPDATE incorrectly granted';
 exception when insufficient_privilege then null; end;
 begin
  delete from public.brujula_comments_2027a where display_name='QA transient 20261214';
  raise exception 'DELETE incorrectly granted';
 exception when insufficient_privilege then null; end;
 begin
  insert into public.brujula_comments_2027a(course_id,display_name,body,recommendation,accepted_rules) values('unknown','QA transient','Comentario de prueba de clave falsa.','yes',true);
  raise exception 'unknown course accepted';
 exception when foreign_key_violation then null; end;
 begin
  insert into public.brujula_comments_2027a(course_id,display_name,body,recommendation,accepted_rules) values('FI130:seminario sobre kant','QA transient','Comentario sin aceptar las reglas.','yes',false);
  raise exception 'rules bypassed';
 exception when insufficient_privilege or check_violation then null; end;
end $test$;
reset role;
do $test$ begin
 if (select count(*) from public.brujula_comments_2027a where display_name='QA transient 20261214' and status='pending') <> 1 then raise exception 'pending missing'; end if;
end $test$;
update public.brujula_comments_2027a set status='approved' where display_name='QA transient 20261214';
set local role anon;
do $test$ begin
 if (select count(id) from public.brujula_comments_2027a where display_name='QA transient 20261214') <> 1 then raise exception 'approved invisible'; end if;
end $test$;
reset role;
rollback;
