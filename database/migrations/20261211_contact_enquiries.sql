begin;

create schema if not exists contact_private;
revoke all on schema contact_private from public, anon, authenticated;

create table contact_private.enquiries (
  id uuid primary key default gen_random_uuid(),
  received_at timestamptz not null default statement_timestamp(),
  fingerprint text not null,
  category text not null check (category in ('Business Enquiries', 'Partnerships', 'Technical Support')),
  status text not null default 'New' check (status in ('New', 'Contacted', 'In Progress', 'Qualified', 'Closed')),
  consent_version text not null,
  consent_at timestamptz not null default statement_timestamp(),
  details jsonb not null check (jsonb_typeof(details) = 'object' and details @> '{"consent": true}'),
  attachment jsonb
);

create index enquiries_recent_fingerprint on contact_private.enquiries (fingerprint, received_at desc);

create table contact_private.rate_limits (
  visitor text primary key,
  window_start timestamptz not null,
  attempts integer not null check (attempts > 0)
);

create index contact_rate_limits_window on contact_private.rate_limits (window_start);
alter table contact_private.enquiries enable row level security;
alter table contact_private.rate_limits enable row level security;

create function public.consume_contact_rate_limit(p_visitor text, p_limit integer)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare
  allowed boolean;
  current_window timestamptz := date_bin(interval '10 minutes', statement_timestamp(), '2000-01-01 UTC'::timestamptz);
begin
  delete from contact_private.rate_limits where window_start < current_window - interval '1 day';
  insert into contact_private.rate_limits as limits (visitor, window_start, attempts)
    values (p_visitor, current_window, 1)
    on conflict (visitor) do update set
      attempts = case when limits.window_start < current_window then 1 else limits.attempts + 1 end,
      window_start = current_window
    where limits.window_start < current_window or limits.attempts < p_limit
    returning true into allowed;
  return coalesce(allowed, false);
end;
$$;

create function public.record_contact_enquiry(
  p_fingerprint text, p_details jsonb, p_consent_version text, p_attachment jsonb
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  enquiry_id uuid;
begin
  perform pg_advisory_xact_lock(hashtextextended('contact-enquiry:' || p_fingerprint, 0));

  select id into enquiry_id from contact_private.enquiries
    where fingerprint = p_fingerprint and received_at >= statement_timestamp() - interval '15 minutes'
    order by received_at desc limit 1;

  if enquiry_id is not null then
    return jsonb_build_object('id', enquiry_id, 'duplicate', true);
  end if;

  insert into contact_private.enquiries (fingerprint, category, details, consent_version, attachment)
    values (p_fingerprint, p_details->>'category', p_details, p_consent_version, p_attachment)
    returning id into enquiry_id;
  return jsonb_build_object('id', enquiry_id, 'duplicate', false);
end;
$$;

revoke all on function public.consume_contact_rate_limit(text, integer) from public, anon, authenticated;
revoke all on function public.record_contact_enquiry(text, jsonb, text, jsonb) from public, anon, authenticated;
grant execute on function public.consume_contact_rate_limit(text, integer) to service_role;
grant execute on function public.record_contact_enquiry(text, jsonb, text, jsonb) to service_role;

commit;
