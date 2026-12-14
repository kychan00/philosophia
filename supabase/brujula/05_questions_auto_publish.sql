-- New questions publish immediately; responses and opinions remain moderated.
-- Preserve existing statuses, grants, RLS, foreign keys and rate-limit triggers.
begin;
alter table public.brujula_questions_2027a alter column status set default 'approved';
alter policy qa_question_submit on public.brujula_questions_2027a with check(status='approved' and accepted_rules);
commit;
