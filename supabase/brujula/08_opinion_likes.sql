-- Reacciones anónimas por publicación. No modifica las opiniones existentes.
begin;
create schema brujula_reactions_private;
revoke all on schema brujula_reactions_private from public, anon, authenticated;
grant usage on schema brujula_reactions_private to anon, authenticated;

create table brujula_reactions_private.opinion_likes_2027a (
  comment_id uuid not null references public.brujula_group_comments_2027a(id) on delete cascade,
  browser_hash bytea not null check (octet_length(browser_hash)=32),
  created_at timestamptz not null default now(),
  primary key (comment_id,browser_hash)
);
alter table brujula_reactions_private.opinion_likes_2027a enable row level security;
revoke all on brujula_reactions_private.opinion_likes_2027a from public, anon, authenticated;
create index opinion_likes_rate_global on brujula_reactions_private.opinion_likes_2027a(created_at);
create index opinion_likes_rate_browser on brujula_reactions_private.opinion_likes_2027a(browser_hash,created_at);

-- Only aggregate counts and the caller's own state are exposed. The capability
-- is a random browser UUID, not a verified user identity (no login in Horarios).
create function brujula_reactions_private.opinion_like_stats(p_comment_ids uuid[],p_browser uuid)
returns table(comment_id uuid,like_count bigint,liked boolean)
language plpgsql stable security definer set search_path='' as $$
begin
  if p_comment_ids is null or cardinality(p_comment_ids)>100 then
    raise exception 'Consulta de reacciones inválida' using errcode='22023';
  end if;
  return query
    select c.id,count(l.comment_id),coalesce(bool_or(l.browser_hash=pg_catalog.sha256(pg_catalog.convert_to(p_browser::text,'UTF8'))),false)
    from public.brujula_group_comments_2027a c
    left join brujula_reactions_private.opinion_likes_2027a l on l.comment_id=c.id
    where c.id=any(p_comment_ids) and c.status='approved'
    group by c.id;
end $$;

-- Set the desired state rather than toggling on the server: retried requests
-- are idempotent. The lock also serializes the limits across visitors.
create function brujula_reactions_private.set_opinion_like(p_comment_id uuid,p_browser uuid,p_liked boolean)
returns table(comment_id uuid,like_count bigint,liked boolean)
language plpgsql security definer set search_path='' as $$
declare
  v_hash bytea;
begin
  if p_comment_id is null or p_browser is null or p_liked is null
    or p_browser::text !~ '^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$' then
    raise exception 'Reacción inválida' using errcode='22023';
  end if;
  perform pg_catalog.pg_advisory_xact_lock(202710,729);
  perform 1 from public.brujula_group_comments_2027a c
    where c.id=p_comment_id and c.status='approved' for share;
  if not found then
    raise exception 'Opinión no disponible' using errcode='22023';
  end if;
  v_hash:=pg_catalog.sha256(pg_catalog.convert_to(p_browser::text,'UTF8'));
  if p_liked then
    if not exists(select 1 from brujula_reactions_private.opinion_likes_2027a l where l.comment_id=p_comment_id and l.browser_hash=v_hash) then
      if (select count(*) from brujula_reactions_private.opinion_likes_2027a l where l.created_at>now()-interval '1 minute')>=120
        or (select count(*) from brujula_reactions_private.opinion_likes_2027a l where l.browser_hash=v_hash and l.created_at>now()-interval '1 minute')>=30 then
        raise exception 'Límite temporal de reacciones alcanzado' using errcode='P0001';
      end if;
      insert into brujula_reactions_private.opinion_likes_2027a(comment_id,browser_hash)
        values(p_comment_id,v_hash) on conflict on constraint opinion_likes_2027a_pkey do nothing;
    end if;
  else
    delete from brujula_reactions_private.opinion_likes_2027a l where l.comment_id=p_comment_id and l.browser_hash=v_hash;
  end if;
  return query select * from brujula_reactions_private.opinion_like_stats(array[p_comment_id],p_browser);
end $$;

-- The REST-exposed functions themselves are invokers. Privileged code stays
-- in a dedicated non-exposed schema with narrowly scoped execute privileges.
create function public.brujula_opinion_like_stats_2027a(p_comment_ids uuid[],p_browser uuid)
returns table(comment_id uuid,like_count bigint,liked boolean)
language sql stable security invoker set search_path='' as $$
  select * from brujula_reactions_private.opinion_like_stats(p_comment_ids,p_browser)
$$;
create function public.brujula_set_opinion_like_2027a(p_comment_id uuid,p_browser uuid,p_liked boolean)
returns table(comment_id uuid,like_count bigint,liked boolean)
language sql security invoker set search_path='' as $$
  select * from brujula_reactions_private.set_opinion_like(p_comment_id,p_browser,p_liked)
$$;
revoke all on function brujula_reactions_private.opinion_like_stats(uuid[],uuid),brujula_reactions_private.set_opinion_like(uuid,uuid,boolean),public.brujula_opinion_like_stats_2027a(uuid[],uuid),public.brujula_set_opinion_like_2027a(uuid,uuid,boolean) from public, anon, authenticated;
grant execute on function brujula_reactions_private.opinion_like_stats(uuid[],uuid),brujula_reactions_private.set_opinion_like(uuid,uuid,boolean),public.brujula_opinion_like_stats_2027a(uuid[],uuid),public.brujula_set_opinion_like_2027a(uuid,uuid,boolean) to anon, authenticated;
notify pgrst,'reload schema';
commit;
