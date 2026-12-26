-- Portfolio tables inside the khesir-studio project. They stand apart from the
-- studio's own tables. Visitors use the public key, so they may only:
--   * read published works and experience
--   * send a message through send_portfolio_message()

create table public.portfolio_works (
  slug text primary key check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  position integer not null,
  selected_position integer unique,
  title text not null check (char_length(btrim(title)) between 1 and 80),
  label text not null check (char_length(btrim(label)) between 1 and 80),
  year integer not null check (year between 2000 and 2100),
  tags text[] not null check (
    cardinality(tags) > 0
    and tags <@ array['games', 'ui', 'pixel-art', 'illustration', 'fan-art', 'software']
  ),
  accent text not null default 'tech',
  summary text check (char_length(summary) <= 300),
  facts jsonb not null default '[]' check (jsonb_typeof(facts) = 'array'),
  cover jsonb not null check (jsonb_typeof(cover) = 'object'),
  wide boolean not null default true,
  gallery jsonb not null default '[]' check (jsonb_typeof(gallery) = 'array'),
  published boolean not null default false,
  updated_at timestamptz not null default now()
);

create table public.portfolio_experience (
  id uuid primary key default gen_random_uuid(),
  position integer not null,
  role text not null check (char_length(btrim(role)) between 1 and 80),
  company text not null check (char_length(btrim(company)) between 1 and 120),
  dates text not null check (char_length(btrim(dates)) between 1 and 40),
  accent text not null default 'software' check (accent in ('art', 'software', 'tech')),
  published boolean not null default false,
  updated_at timestamptz not null default now()
);

create table public.portfolio_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(btrim(name)) between 1 and 100),
  email text not null check (char_length(email) <= 254 and email ~ '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  message text not null check (char_length(btrim(message)) between 1 and 4000),
  read_at timestamptz,
  created_at timestamptz not null default now()
);
create index portfolio_messages_created_at_idx on public.portfolio_messages (created_at desc);

alter table public.portfolio_works enable row level security;
alter table public.portfolio_experience enable row level security;
alter table public.portfolio_messages enable row level security;

-- New tables get wide default grants in this project, so start from nothing.
revoke all on public.portfolio_works, public.portfolio_experience, public.portfolio_messages
  from anon, authenticated;
grant select on public.portfolio_works, public.portfolio_experience to anon;
grant select, insert, update, delete on public.portfolio_works, public.portfolio_experience
  to authenticated;
grant select, update, delete on public.portfolio_messages to authenticated;

create policy public_read on public.portfolio_works
  for select to anon using (published);
create policy public_read on public.portfolio_experience
  for select to anon using (published);
create policy owner_all on public.portfolio_works
  for all to authenticated
  using ((select private.is_member())) with check ((select private.is_member()));
create policy owner_all on public.portfolio_experience
  for all to authenticated
  using ((select private.is_member())) with check ((select private.is_member()));
create policy owner_all on public.portfolio_messages
  for all to authenticated
  using ((select private.is_member())) with check ((select private.is_member()));

-- The only way in for visitors. It can add a message but never read one back,
-- and it stops a flood: 3 an hour for one address, 30 an hour in total.
create function public.send_portfolio_message(p_name text, p_email text, p_message text)
returns void
language plpgsql
security definer
set search_path to ''
as $$
declare
  v_email text := lower(btrim(p_email));
begin
  perform pg_advisory_xact_lock(hashtext('portfolio_messages'));
  if (select count(*) from public.portfolio_messages
      where created_at > now() - interval '1 hour') >= 30
    or (select count(*) from public.portfolio_messages
        where email = v_email and created_at > now() - interval '1 hour') >= 3
  then
    raise exception 'Too many messages. Try again later.' using errcode = 'PT429';
  end if;
  insert into public.portfolio_messages (name, email, message)
  values (btrim(p_name), v_email, btrim(p_message));
end $$;

revoke all on function public.send_portfolio_message(text, text, text) from public, authenticated;
grant execute on function public.send_portfolio_message(text, text, text) to anon;
