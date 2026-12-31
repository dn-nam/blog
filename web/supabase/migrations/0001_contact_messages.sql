-- Notes sent from the form on namdinh.xyz.
create extension if not exists pg_net;

create table public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  reason text not null check (reason in ('project', 'hi')),
  name text not null check (char_length(name) between 1 and 100),
  email text not null check (char_length(email) between 3 and 254),
  note text not null check (char_length(note) between 1 and 5000)
);

-- No policies on purpose: only the site's server, using the secret key, can read or write.
alter table public.contact_messages enable row level security;
revoke all on public.contact_messages from anon, authenticated;
grant select, insert on public.contact_messages to service_role;

-- Each new row calls the site's webhook, which sends the email.
-- The URL and secret are in Vault, see supabase/README.md.
create function public.notify_contact_message()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  hook_url text;
  hook_secret text;
begin
  select decrypted_secret into hook_url
    from vault.decrypted_secrets where name = 'contact_webhook_url';
  select decrypted_secret into hook_secret
    from vault.decrypted_secrets where name = 'contact_webhook_secret';

  if hook_url is null or hook_secret is null then
    raise warning 'contact webhook is not set up, no email for message %', new.id;
    return new;
  end if;

  perform net.http_post(
    url := hook_url,
    body := jsonb_build_object('type', 'INSERT', 'table', 'contact_messages', 'record', to_jsonb(new)),
    headers := jsonb_build_object('Content-Type', 'application/json', 'x-webhook-secret', hook_secret),
    timeout_milliseconds := 10000
  );
  return new;
exception when others then
  -- The note is worth more than the email about it, so never lose the row.
  raise warning 'contact webhook failed for message %: %', new.id, sqlerrm;
  return new;
end;
$$;

revoke execute on function public.notify_contact_message() from public, anon, authenticated;

create trigger contact_message_created
  after insert on public.contact_messages
  for each row execute function public.notify_contact_message();
