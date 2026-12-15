-- Publish new answers and recommendations immediately. No historical status changes.
begin;
alter table public.brujula_answers_2027a alter column status set default 'approved';
alter policy qa_answer_submit on public.brujula_answers_2027a with check(
 status='approved' and accepted_rules and exists(
 select 1 from public.brujula_questions_2027a q where q.id=question_id and q.nrc=brujula_answers_2027a.nrc
 )
);
alter table public.brujula_group_comments_2027a alter column status set default 'approved';
alter policy brujula_submit_pending on public.brujula_group_comments_2027a with check(status='approved' and accepted_rules);
alter policy brujula_submit_pending on public.brujula_group_comments_2027a rename to brujula_submit_approved;
commit;
