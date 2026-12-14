-- Horarios FILOSOFIA 2027-A: isolated objects in the authorized shared InvestigacionFilosofica project.
-- No schedules, authentication records, IP addresses, emails or personal IDs.
begin;
create schema brujula_private;
revoke all on schema brujula_private from public, anon, authenticated;
create table brujula_private.course_keys (course_id text primary key);
alter table brujula_private.course_keys enable row level security;
revoke all on brujula_private.course_keys from public, anon, authenticated;
insert into brujula_private.course_keys(course_id) values
  ('FI179:el liberalismo'),
  ('FI197:estetica ii'),
  ('FI232:filosofia politica ii'),
  ('FI104:metodos de investigacion filosofica'),
  ('FI146:seminario sobre la filosofia natural de newton'),
  ('FI231:filosofia politica i'),
  ('FI257:pensamiento precolombino'),
  ('FI267:filosofia de la psicologia'),
  ('FI196:estetica i'),
  ('FI234:teoria de las formas de gobierno'),
  ('FI240:filosofia de la cultura'),
  ('FI275:la filosofia del lenguaje ii'),
  ('LT190:etica y gestion de la practica profesional'),
  ('FI130:seminario sobre kant'),
  ('FI171:filosofia de la ilustracion'),
  ('FI214:seminario sobre textos de los presocraticos'),
  ('FI242:filosofia oriental'),
  ('FI266:teoria de sistemas'),
  ('FI114:conceptos fundamentales de las matematicas'),
  ('FI183:cosmologia'),
  ('FI259:seminario i sobre un filosofo latinoamericano'),
  ('FI272:metodos de analisis del discurso'),
  ('FI127:seminario sobre aristoteles'),
  ('FI162:seminario sobre nietzsche'),
  ('FI185:taller de analisis logico hermeneutico'),
  ('FI206:historia de la filosofia (racionalismo, empirismo e ilustracion)'),
  ('FI212:seminario sobre textos de filosofia postmoderna'),
  ('FI245:filosofia contemporanea en latinoamerica'),
  ('FI107:logica matematica i (logica proposicional)'),
  ('FI133:filosofia de las religiones'),
  ('FI137:filosofia mexicana'),
  ('FI198:seminario de titulacion en filosofia'),
  ('FI230:estetica iv'),
  ('FI268:filosofia de la educacion i'),
  ('FI125:seminario de tesis en filosofia'),
  ('FI223:seminario ii sobre textos de filosofos del siglo xx'),
  ('FI265:teoria critica'),
  ('FI269:filosofia de la educacion ii'),
  ('IG984:griego i'),
  ('FI129:seminario sobre descartes'),
  ('FI153:teoria del poder'),
  ('FI181:antropologia filosofica i'),
  ('FI193:logica matematica (filosofia de la logica)'),
  ('FI203:filosofia de la mente'),
  ('FI210:historia de la filosofia (filosofia contemporanea)'),
  ('FI274:la filosofia del lenguaje i'),
  ('FI276:etica aplicada'),
  ('FI147:seminario sobre la teoria de la relatividad ( einstein )'),
  ('FI105:historia de la filosofia (aristoteles helenismo y roma)'),
  ('FI109:historia de la filosofia (edad media y renacimiento)'),
  ('FI132:filosofia latinoamericana'),
  ('FI165:problemas generales de la filosofia'),
  ('FI166:seminario de literatura y filosofia'),
  ('FI188:teoria de la argumentacion'),
  ('FI190:ontologia (problemas contemporaneos)'),
  ('FI199:fundamentos de las matematicas'),
  ('FI120:didactica de la filosofia'),
  ('FI121:seminario sobre ser y tiempo'),
  ('FI139:filosofia de la biologia'),
  ('FI200:filosofia de la ciencia'),
  ('FI229:estetica iii'),
  ('FI235:filosofia del derecho'),
  ('FI237:filosofia y economia'),
  ('FI167:filosofia de las ciencias sociales'),
  ('FI208:historia de la filosofia (siglo xix)'),
  ('FI233:textos clasicos de filosofia politica'),
  ('FI255:historia de la filosofia en latinoamerica (siglo xx)'),
  ('FI270:epistemologia (problemas clasicos)'),
  ('FI271:epistemologia (problemas contemporaneos)'),
  ('FI103:teoria del conocimiento'),
  ('FI121:historia de la filosofia (primera mitad del siglo xx)'),
  ('FI168:filosofia de la liberacion'),
  ('LT251:expresion oral y escrita'),
  ('LT250:integracion de habilidades lectoras'),
  ('FI101:historia de la filosofia (presocraticos a platon)'),
  ('FI189:ontologia (problemas clasicos)'),
  ('FI264:filosofia analitica'),
  ('FI126:seminario sobre platon'),
  ('FI182:antropologia filosofica ii'),
  ('FI207:historia de la filosofia (de kant a hegel)'),
  ('FI227:etica'),
  ('FI244:seminario de filosofos mexicanos'),
  ('FI258:seminario del pensamiento indigena contemporaneo'),
  ('FI134:seminario sobre hegel'),
  ('FI184:axiologia'),
  ('FI187:introduccion a la filosofia'),
  ('FI194:etica (escuelas clasicas)'),
  ('FI213:seminario sobre textos de existencialismo'),
  ('LT189:analisis valorativo de textos'),
  ('LT195:latin'),
  ('FI138:seminario sobre marx'),
  ('FI141:filosofia francesa contemporanea'),
  ('FI172:seminario sobre hume'),
  ('FI195:etica (etica contemporanea)'),
  ('FI217:seminario sobre textos de filosofos medievales'),
  ('FI262:fenomenologia'),
  ('HI316:principios de historia de la ciencia'),
  ('FI110:filosofia de la historia'),
  ('FI124:epistemologia contemporanea'),
  ('FI169:antropologia biologica'),
  ('FI226:seminario sobre textos de filosofia escolastica'),
  ('FI236:utilitarismo'),
  ('FI277:bioetica'),
  ('FI111:logica matematica ii (logica de predicados)'),
  ('FI211:filosofia inglesa y norteamericana contemporaneas'),
  ('FI261:hermeneutica'),
  ('FI231:filosofia feminista'),
  ('FI222:seminario i sobre textos de filosofos del siglo xx'),
  ('FI141:seminario sobre gilles deleuze');
create table public.brujula_comments_2027a (
  id uuid primary key default gen_random_uuid(),
  course_id text not null references brujula_private.course_keys(course_id),
  display_name text not null check (char_length(btrim(display_name)) between 2 and 60),
  body text not null check (char_length(btrim(body)) between 10 and 1000),
  recommendation text not null check (recommendation in ('yes','no','neutral')),
  accepted_rules boolean not null check (accepted_rules),
  status text not null default 'pending' check (status in ('pending','approved','rejected')),
  created_at timestamptz not null default now()
);
alter table public.brujula_comments_2027a enable row level security;
revoke all on public.brujula_comments_2027a from public, anon, authenticated;
grant select (id,course_id,display_name,body,recommendation,created_at) on public.brujula_comments_2027a to anon, authenticated;
grant insert (course_id,display_name,body,recommendation,accepted_rules) on public.brujula_comments_2027a to anon, authenticated;
create policy brujula_read_approved on public.brujula_comments_2027a for select to anon, authenticated using (status='approved');
create policy brujula_submit_pending on public.brujula_comments_2027a for insert to anon, authenticated with check (status='pending' and accepted_rules);
create index brujula_public_feed on public.brujula_comments_2027a(course_id,created_at desc) where status='approved';
create index brujula_rate_created on public.brujula_comments_2027a(created_at desc);
create index brujula_rate_name on public.brujula_comments_2027a(lower(btrim(display_name)),created_at desc);
create function brujula_private.limit_comment() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  -- Transaction lock makes the global/alias limits race-safe.
  perform pg_catalog.pg_advisory_xact_lock(202710,727);
  new.display_name := pg_catalog.btrim(new.display_name);
  new.body := pg_catalog.btrim(new.body);
  if (select count(*) from public.brujula_comments_2027a where created_at > now()-interval '1 minute') >= 20
     or (select count(*) from public.brujula_comments_2027a where lower(btrim(display_name))=lower(new.display_name) and created_at > now()-interval '10 minutes') >= 3
     or (select count(*) from public.brujula_comments_2027a where status='pending') >= 500 then
    raise exception 'Límite temporal de comentarios alcanzado' using errcode='P0001';
  end if;
  return new;
end $$;
revoke all on function brujula_private.limit_comment() from public, anon, authenticated;
create trigger brujula_limit_comment before insert on public.brujula_comments_2027a for each row execute function brujula_private.limit_comment();
commit;
-- Moderation via dashboard SQL editor, privileged administrator only:
-- select id,course_id,display_name,body,recommendation,created_at from public.brujula_comments_2027a where status='pending' order by created_at;
-- update public.brujula_comments_2027a set status='approved' where id='<reviewed UUID>' and status='pending';
-- update public.brujula_comments_2027a set status='rejected' where id='<reviewed UUID>';
-- delete from public.brujula_comments_2027a where id='<reviewed UUID>';
