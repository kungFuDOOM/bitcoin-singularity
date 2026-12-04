-- Bitcoin vs The Singularity: player names and stats for the OPTIONAL backend. bvs_* objects only,
-- so it can live in a shared Supabase project. Additive and safe to run again.
-- NOT applied by the repo: the owner runs it by hand (docs/phantom-signin.md).
-- Adapted from PokeJam's 20261114_pokejam_profiles.sql.
--
-- Names: 3 to 16 letters, digits or underscore, at least one letter; unique ignoring case; not reserved,
-- staff-like or profane. Only an account that signed in with a Solana wallet can claim one. The first pick
-- is free, then one change per 30 days. Written only by bvs_set_name; no direct writes.
-- The filter mirrors src/profile/username.js. The word lists at the bottom are generated from
-- src/profile/nameFilterData.json by tools/gen_name_filter_sql.mjs (tools/test_username.mjs fails on drift).
--
-- Stats are REPORTED BY THE PLAYER'S BROWSER. The caps and rate limit stop nonsense, not cheating.

-- ---------- tables ----------
create table if not exists public.bvs_profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  username text check (username is null or username ~ '^[A-Za-z0-9_]{3,16}$'),
  wallet text,                       -- copied from the account's web3 identity by the server, never from the client
  changed_at timestamptz,            -- last pick or change; the 30-day wait counts from here
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create unique index if not exists bvs_profiles_username_lower on public.bvs_profiles (lower(username));

alter table public.bvs_profiles enable row level security;
revoke all on public.bvs_profiles from anon, authenticated, public;
-- Public fields only: who and what name. The wallet and timestamps stay private.
grant select (user_id, username) on public.bvs_profiles to anon, authenticated;
drop policy if exists "bvs names are readable" on public.bvs_profiles;
create policy "bvs names are readable" on public.bvs_profiles for select to anon, authenticated using (username is not null);

create table if not exists public.bvs_player_stats (
  user_id uuid not null references auth.users(id) on delete cascade,
  mode text not null check (mode in ('solo', 'coop')),
  games integer not null default 0 check (games >= 0),
  kills bigint not null default 0 check (kills >= 0),
  waves_cleared integer not null default 0 check (waves_cleared >= 0),
  updated_at timestamptz not null default now(),
  primary key (user_id, mode)
);
alter table public.bvs_player_stats enable row level security;
revoke all on public.bvs_player_stats from anon, authenticated, public;
grant select on public.bvs_player_stats to authenticated;
drop policy if exists "bvs players read their own stats" on public.bvs_player_stats;
create policy "bvs players read their own stats" on public.bvs_player_stats for select to authenticated using (user_id = auth.uid());

-- Rate limiting for bvs_record_game. Server only.
create table if not exists public.bvs_stats_rate (
  user_id uuid primary key references auth.users(id) on delete cascade,
  last_at timestamptz,
  day date,
  day_count integer not null default 0
);
alter table public.bvs_stats_rate enable row level security;
revoke all on public.bvs_stats_rate from anon, authenticated, public;

-- The blocklist and its allowlist. Server only (no policies, no grants); generated below.
create table if not exists public.bvs_name_blocklist (
  kind text not null check (kind in ('severe', 'mild', 'allow', 'reserved', 'impersonation', 'impersonation_allow')),
  term text not null check (term ~ '^[a-z]+$'),
  primary key (kind, term)
);
alter table public.bvs_name_blocklist enable row level security;
revoke all on public.bvs_name_blocklist from anon, authenticated, public;

-- ---------- normalising ----------
-- Repeated letters collapsed: "fuuuck" -> "fuck".
create or replace function public.bvs_name_collapse(p text)
returns text language sql immutable set search_path = public as $$
  select regexp_replace(p, '(.)\1+', '\1', 'g')
$$;

-- Lowercase, look-alike characters mapped (0 o, 3 e, 4 a, 5 s, 7 t, 8 b, @ a, $ s, ! i; 1 is either i or l, so two results),
-- everything that is not a letter removed. Repeats are NOT collapsed here.
create or replace function public.bvs_name_skels(p text)
returns text[] language sql immutable set search_path = public as $$
  select array(select distinct regexp_replace(replace(translate(lower(coalesce(p, '')), '034578@$!', 'oeastbasi'), '1', v), '[^a-z]', '', 'g')
               from unnest(array['i', 'l']) as v)
$$;

-- A mild term as a regex: every run of a letter must be at least as long as in the term ("ass" -> ^a+s{2,}$).
create or replace function public.bvs_name_mild_rx(p text)
returns text language sql immutable set search_path = public as $$
  select '^' || string_agg(m[2] || '{' || length(m[1]) || ',}', '' order by n) || '$'
  from regexp_matches(p, '((.)\2*)', 'g') with ordinality as t(m, n)
$$;

-- Removes every allowlisted word (longest first) from an already collapsed string, leaving a space so the pieces can't join.
create or replace function public.bvs_name_strip_allow(s text, p_kind text)
returns text language plpgsql stable set search_path = public as $$
declare r record; o text := s;
begin
  for r in select term from public.bvs_name_blocklist where kind = p_kind order by length(term) desc, term collate "C" loop
    o := replace(o, r.term, ' ');
  end loop;
  return o;
end $$;

create or replace function public.bvs_name_mild_hit(k text)
returns boolean language sql stable set search_path = public as $$
  select k <> '' and exists (select 1 from public.bvs_name_blocklist b where b.kind = 'mild' and k ~ public.bvs_name_mild_rx(b.term))
$$;

-- null when the name is fine, else a code: length, charset, reserved, impersonation, profanity.
create or replace function public.bvs_name_check(p text)
returns text language plpgsql stable set search_path = public as $$
declare k text; s text; seg text;
begin
  if p is null or char_length(p) < 3 or char_length(p) > 16 then return 'length'; end if;
  if p !~ '^[A-Za-z0-9_]+$' or p !~ '[A-Za-z]' then return 'charset'; end if;
  foreach k in array public.bvs_name_skels(p) loop
    if exists (select 1 from public.bvs_name_blocklist b where b.kind = 'reserved' and b.term = public.bvs_name_collapse(k)) then return 'reserved'; end if;
  end loop;
  foreach k in array public.bvs_name_skels(p) loop
    s := public.bvs_name_strip_allow(public.bvs_name_collapse(k), 'impersonation_allow');
    if exists (select 1 from public.bvs_name_blocklist b where b.kind = 'impersonation' and position(b.term in s) > 0) then return 'impersonation'; end if;
  end loop;
  foreach k in array public.bvs_name_skels(p) loop
    s := public.bvs_name_strip_allow(public.bvs_name_collapse(k), 'allow');
    if exists (select 1 from public.bvs_name_blocklist b where b.kind = 'severe' and position(b.term in s) > 0) then return 'profanity'; end if;
    if public.bvs_name_mild_hit(k) then return 'profanity'; end if;
  end loop;
  foreach seg in array string_to_array(lower(p), '_') loop
    foreach k in array public.bvs_name_skels(seg) loop
      if public.bvs_name_mild_hit(k) then return 'profanity'; end if;
    end loop;
  end loop;
  return null;
end $$;

-- ---------- player RPCs ----------
-- The Solana address of the signed-in account, or null (guest, or another kind of sign-in).
create or replace function public.bvs_my_wallet()
returns text language sql stable security definer set search_path = public as $$
  select coalesce(i.identity_data -> 'custom_claims' ->> 'address', i.identity_data ->> 'address',
                  substring(coalesce(i.identity_data ->> 'sub', i.provider_id) from '^web3:solana:([1-9A-HJ-NP-Za-km-z]{32,44})$'))
  from auth.identities i
  where i.user_id = auth.uid() and i.provider = 'web3'
    and coalesce(i.identity_data ->> 'sub', i.provider_id) like 'web3:solana:%'
  limit 1
$$;

-- Pick or change my name. Errors are 'username:<code>': signin, length, charset, reserved, impersonation,
-- profanity, taken, cooldown:<days>.
create or replace function public.bvs_set_name(p_name text)
returns jsonb language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid(); w text := public.bvs_my_wallet(); err text; cur public.bvs_profiles;
begin
  if me is null or w is null then raise exception 'username:signin'; end if;
  err := public.bvs_name_check(p_name);
  if err is not null then raise exception 'username:%', err; end if;
  insert into public.bvs_profiles(user_id, wallet) values (me, w) on conflict (user_id) do nothing;
  select * into cur from public.bvs_profiles where user_id = me for update;
  if cur.username = p_name then return jsonb_build_object('username', cur.username); end if;
  -- changing only the capitals is free
  if cur.username is not null and lower(cur.username) <> lower(p_name) and cur.changed_at > now() - interval '30 days' then
    raise exception 'username:cooldown:%', ceil(extract(epoch from (cur.changed_at + interval '30 days' - now())) / 86400)::int;
  end if;
  if exists (select 1 from public.bvs_profiles u where lower(u.username) = lower(p_name) and u.user_id <> me) then
    raise exception 'username:taken';
  end if;
  begin
    update public.bvs_profiles set username = p_name, wallet = w, updated_at = now(),
      changed_at = case when lower(cur.username) = lower(p_name) then cur.changed_at else now() end
      where user_id = me;
  exception when unique_violation then
    raise exception 'username:taken';
  end;
  return jsonb_build_object('username', p_name);
end $$;

-- My name, wallet, and when I may change the name (null = now).
create or replace function public.bvs_my_profile()
returns jsonb language plpgsql stable security definer set search_path = public as $$
declare me uuid := auth.uid(); cur public.bvs_profiles; nxt timestamptz;
begin
  if me is null then raise exception 'username:signin'; end if;
  select * into cur from public.bvs_profiles where user_id = me;
  nxt := cur.changed_at + interval '30 days';
  return jsonb_build_object('username', cur.username, 'wallet', public.bvs_my_wallet(),
                            'next_change_at', case when nxt > now() then nxt else null end);
end $$;

-- Adds one finished game to my totals. Errors are 'stats:signin', 'stats:invalid', 'stats:rate'.
-- Sanity caps: at most 500 kills and 6 waves a game; one record per 10 seconds and 200 a day.
create or replace function public.bvs_record_game(p_mode text, p_kills integer, p_waves integer)
returns void language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid(); r public.bvs_stats_rate;
begin
  if me is null or public.bvs_my_wallet() is null then raise exception 'stats:signin'; end if;
  if p_mode is null or p_mode not in ('solo', 'coop') or p_kills is null or p_waves is null
     or p_kills < 0 or p_kills > 500 or p_waves < 0 or p_waves > 6 then
    raise exception 'stats:invalid';
  end if;
  insert into public.bvs_stats_rate(user_id) values (me) on conflict (user_id) do nothing;
  select * into r from public.bvs_stats_rate where user_id = me for update;
  if r.last_at > now() - interval '10 seconds' or (r.day = current_date and r.day_count >= 200) then
    raise exception 'stats:rate';
  end if;
  update public.bvs_stats_rate set last_at = now(), day = current_date,
    day_count = case when r.day = current_date then r.day_count + 1 else 1 end where user_id = me;
  insert into public.bvs_player_stats as s (user_id, mode, games, kills, waves_cleared)
    values (me, p_mode, 1, p_kills, p_waves)
    on conflict (user_id, mode) do update
      set games = s.games + 1, kills = s.kills + excluded.kills, waves_cleared = s.waves_cleared + excluded.waves_cleared, updated_at = now();
end $$;

-- ---------- privileges ----------
revoke all on function
  public.bvs_name_collapse(text), public.bvs_name_skels(text), public.bvs_name_mild_rx(text),
  public.bvs_name_strip_allow(text, text), public.bvs_name_mild_hit(text), public.bvs_name_check(text),
  public.bvs_my_wallet(), public.bvs_set_name(text), public.bvs_my_profile(), public.bvs_record_game(text, integer, integer)
  from public, anon, authenticated;
grant execute on function public.bvs_set_name(text), public.bvs_my_profile(), public.bvs_record_game(text, integer, integer)
  to authenticated;

-- ---------- word lists (generated) ----------
-- BEGIN GENERATED
-- From src/profile/nameFilterData.json (obscenity 0.4.6 English dataset, MIT, derived from cuss, MIT; adapted).
-- Regenerate: node tools/gen_name_filter_sql.mjs. Mild terms are stored as written (matched with bvs_name_mild_rx);
-- every other kind is stored with repeated letters collapsed, like the names it is compared with.
delete from public.bvs_name_blocklist;
insert into public.bvs_name_blocklist(kind, term)
  select v.kind, case when v.kind = 'mild' then v.term else public.bvs_name_collapse(v.term) end
  from (values
  ('severe', 'abeed'),
  ('severe', 'africoon'),
  ('severe', 'arabush'),
  ('severe', 'beaner'),
  ('severe', 'bestiality'),
  ('severe', 'bitch'),
  ('severe', 'blowjob'),
  ('severe', 'boonga'),
  ('severe', 'buttplug'),
  ('severe', 'chingchong'),
  ('severe', 'chink'),
  ('severe', 'cunt'),
  ('severe', 'deepthroat'),
  ('severe', 'dick'),
  ('severe', 'dildo'),
  ('severe', 'doggystyle'),
  ('severe', 'doublepenetration'),
  ('severe', 'dyke'),
  ('severe', 'ejaculate'),
  ('severe', 'fag'),
  ('severe', 'fellatio'),
  ('severe', 'fggot'),
  ('severe', 'fingerbang'),
  ('severe', 'fistin'),
  ('severe', 'fisting'),
  ('severe', 'fuck'),
  ('severe', 'gangbang'),
  ('severe', 'handjob'),
  ('severe', 'hitler'),
  ('severe', 'jizz'),
  ('severe', 'kike'),
  ('severe', 'lubejob'),
  ('severe', 'masterbate'),
  ('severe', 'masturbate'),
  ('severe', 'molest'),
  ('severe', 'negro'),
  ('severe', 'nigga'),
  ('severe', 'nigger'),
  ('severe', 'orgasm'),
  ('severe', 'penis'),
  ('severe', 'piss'),
  ('severe', 'pussy'),
  ('severe', 'rapist'),
  ('severe', 'retard'),
  ('severe', 'shit'),
  ('severe', 'slut'),
  ('severe', 'spastic'),
  ('severe', 'tranny'),
  ('severe', 'vagina'),
  ('severe', 'wetback'),
  ('severe', 'whore'),
  ('mild', 'abo'),
  ('mild', 'anal'),
  ('mild', 'anus'),
  ('mild', 'arse'),
  ('mild', 'ass'),
  ('mild', 'bastard'),
  ('mild', 'bich'),
  ('mild', 'bollocks'),
  ('mild', 'boob'),
  ('mild', 'cock'),
  ('mild', 'cocks'),
  ('mild', 'cuck'),
  ('mild', 'cum'),
  ('mild', 'dck'),
  ('mild', 'felch'),
  ('mild', 'fk'),
  ('mild', 'fuk'),
  ('mild', 'hentai'),
  ('mild', 'hooker'),
  ('mild', 'incest'),
  ('mild', 'jerkoff'),
  ('mild', 'nig'),
  ('mild', 'nigs'),
  ('mild', 'orgies'),
  ('mild', 'orgy'),
  ('mild', 'pnis'),
  ('mild', 'porn'),
  ('mild', 'prick'),
  ('mild', 'prn'),
  ('mild', 'rape'),
  ('mild', 'scat'),
  ('mild', 'semen'),
  ('mild', 'sex'),
  ('mild', 'tiddies'),
  ('mild', 'tit'),
  ('mild', 'tities'),
  ('mild', 'tits'),
  ('mild', 'titt'),
  ('mild', 'trany'),
  ('mild', 'turd'),
  ('mild', 'twat'),
  ('mild', 'wank'),
  ('allow', 'analabos'),
  ('allow', 'analagous'),
  ('allow', 'analav'),
  ('allow', 'analog'),
  ('allow', 'analy'),
  ('allow', 'arsen'),
  ('allow', 'assem'),
  ('allow', 'assen'),
  ('allow', 'asser'),
  ('allow', 'assess'),
  ('allow', 'asset'),
  ('allow', 'assev'),
  ('allow', 'assoc'),
  ('allow', 'assoi'),
  ('allow', 'benedick'),
  ('allow', 'cockney'),
  ('allow', 'cuckoo'),
  ('allow', 'dickens'),
  ('allow', 'dickerson'),
  ('allow', 'dickety'),
  ('allow', 'dickey'),
  ('allow', 'dickinson'),
  ('allow', 'dickory'),
  ('allow', 'dickson'),
  ('allow', 'fagan'),
  ('allow', 'fagin'),
  ('allow', 'gasma'),
  ('allow', 'janus'),
  ('allow', 'manus'),
  ('allow', 'montenegro'),
  ('allow', 'negron'),
  ('allow', 'negroni'),
  ('allow', 'nigam'),
  ('allow', 'nigeria'),
  ('allow', 'nigerian'),
  ('allow', 'penistone'),
  ('allow', 'pissarro'),
  ('allow', 'porgy'),
  ('allow', 'pussycat'),
  ('allow', 'pussywillow'),
  ('allow', 'rapper'),
  ('allow', 'retardant'),
  ('allow', 'scunthorpe'),
  ('allow', 'shiitake'),
  ('allow', 'shitake'),
  ('allow', 'snigger'),
  ('allow', 'stoneground'),
  ('allow', 'tetanus'),
  ('allow', 'turducken'),
  ('allow', 'twattle'),
  ('allow', 'uranus'),
  ('allow', 'winegrow'),
  ('reserved', 'admin'),
  ('reserved', 'administrator'),
  ('reserved', 'ai'),
  ('reserved', 'anonymous'),
  ('reserved', 'bitcoin'),
  ('reserved', 'bitcoinvsthesingularity'),
  ('reserved', 'bot'),
  ('reserved', 'btc'),
  ('reserved', 'bvs'),
  ('reserved', 'ceo'),
  ('reserved', 'cpu'),
  ('reserved', 'cryptodoom'),
  ('reserved', 'deleted'),
  ('reserved', 'dev'),
  ('reserved', 'developer'),
  ('reserved', 'false'),
  ('reserved', 'founder'),
  ('reserved', 'gm'),
  ('reserved', 'grunt'),
  ('reserved', 'guest'),
  ('reserved', 'help'),
  ('reserved', 'hodl'),
  ('reserved', 'host'),
  ('reserved', 'info'),
  ('reserved', 'kungfudoom'),
  ('reserved', 'lasereyes'),
  ('reserved', 'mod'),
  ('reserved', 'moderator'),
  ('reserved', 'mods'),
  ('reserved', 'nakamoto'),
  ('reserved', 'nan'),
  ('reserved', 'none'),
  ('reserved', 'null'),
  ('reserved', 'official'),
  ('reserved', 'owner'),
  ('reserved', 'phantom'),
  ('reserved', 'phasedrone'),
  ('reserved', 'playbvs'),
  ('reserved', 'player'),
  ('reserved', 'root'),
  ('reserved', 'satoshi'),
  ('reserved', 'satoshinakamoto'),
  ('reserved', 'security'),
  ('reserved', 'sentinel'),
  ('reserved', 'server'),
  ('reserved', 'singularity'),
  ('reserved', 'singularitycore'),
  ('reserved', 'solana'),
  ('reserved', 'squad'),
  ('reserved', 'staff'),
  ('reserved', 'support'),
  ('reserved', 'system'),
  ('reserved', 'test'),
  ('reserved', 'thesingularity'),
  ('reserved', 'true'),
  ('reserved', 'undefined'),
  ('reserved', 'unknown'),
  ('reserved', 'wallet'),
  ('reserved', 'you'),
  ('impersonation', 'admin'),
  ('impersonation', 'cryptodoom'),
  ('impersonation', 'kungfudoom'),
  ('impersonation', 'mod'),
  ('impersonation', 'moderator'),
  ('impersonation', 'official'),
  ('impersonation', 'playbvs'),
  ('impersonation', 'staff'),
  ('impersonation', 'support'),
  ('impersonation_allow', 'accommodate'),
  ('impersonation_allow', 'commodity'),
  ('impersonation_allow', 'commodore'),
  ('impersonation_allow', 'modal'),
  ('impersonation_allow', 'model'),
  ('impersonation_allow', 'modem'),
  ('impersonation_allow', 'moderate'),
  ('impersonation_allow', 'moderation'),
  ('impersonation_allow', 'modern'),
  ('impersonation_allow', 'modest'),
  ('impersonation_allow', 'modify'),
  ('impersonation_allow', 'modish'),
  ('impersonation_allow', 'module'),
  ('impersonation_allow', 'modulo'),
  ('impersonation_allow', 'moody'),
  ('impersonation_allow', 'staffan'),
  ('impersonation_allow', 'stafford')
  ) as v(kind, term)
  on conflict do nothing;
-- END GENERATED
