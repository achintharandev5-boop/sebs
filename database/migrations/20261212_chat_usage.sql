begin;

create schema chatbot_private;
revoke all on schema chatbot_private from public, anon, authenticated;

create table chatbot_private.usage (
  scope text not null,
  window_start timestamptz not null,
  requests integer not null check (requests > 0),
  primary key (scope, window_start)
);

create index chatbot_usage_expiry on chatbot_private.usage (window_start);
alter table chatbot_private.usage enable row level security;

create function public.reserve_chatbot_request(p_visitor text, p_daily integer, p_visitor_limit integer)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare
  utc_day timestamptz := pg_catalog.date_trunc('day', pg_catalog.statement_timestamp(), 'UTC');
  visitor_window timestamptz := pg_catalog.date_bin('10 minutes', pg_catalog.statement_timestamp(), timestamptz '2000-01-01T00:00:00Z');
begin
  if p_visitor is null or p_visitor !~ '^[0-9a-f]{64}$'
    or p_daily is null or p_daily not between 1 and 100000
    or p_visitor_limit is null or p_visitor_limit not between 1 and 1000 then
    return false;
  end if;

  insert into chatbot_private.usage as usage (scope, window_start, requests)
    values ('visitor:' || p_visitor, visitor_window, 1)
    on conflict (scope, window_start) do update set requests = usage.requests + 1
    where usage.requests < p_visitor_limit;
  if not found then return false; end if;

  insert into chatbot_private.usage as usage (scope, window_start, requests)
    values ('daily', utc_day, 1)
    on conflict (scope, window_start) do update set requests = usage.requests + 1
    where usage.requests < p_daily;
  if not found then
    -- Roll back the visitor reservation if the shared daily cap has been reached.
    raise sqlstate 'P7711';
  end if;

  return true;
exception when sqlstate 'P7711' then
  return false;
end;
$$;

revoke all on function public.reserve_chatbot_request(text, integer, integer) from public, anon, authenticated;
grant execute on function public.reserve_chatbot_request(text, integer, integer) to service_role;

commit;
