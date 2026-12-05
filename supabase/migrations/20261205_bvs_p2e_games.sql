-- Bitcoin vs The Singularity: play-to-earn, step one. A record of every finished game with anti-cheat flags,
-- and a read-only weekly summary for the admin page. public.bvs_* objects only (the Supabase project is shared).
-- Additive and safe to run again. NOT applied by the repo: the owner runs it by hand.
--
-- ORDER: run this AFTER 20261204_bvs_profiles.sql and 20261205_bvs_waves_cap.sql (its name sorts before the
-- latter). Both of those create the old three-argument bvs_record_game; if either is ever run again after this
-- file, run this file again too, or PostgREST sees two overloads and refuses the call as ambiguous.
--
-- Flags NEVER reject a game. Only the existing hard caps and rate limit do. Stats are still reported by the
-- player's browser: a verified game means "nothing implausible was noticed", not "proven fair".
--
-- WAVES AND THE CORE
-- The game counts a wave in player.tally.waves when one of the 10 numbered waves is cleared (src/game/game.js,
-- updateWaves). Clearing wave 10 starts the core fight, and destroying the core (winSequence) adds no wave, so
-- the tally never exceeds 10. The client therefore sends p_waves = 11 only when the mission ended in victory
-- AND this player's tally is 10 (src/profile/drain.js). destroyed_core = (waves >= 11).
-- Older clients never send 11, and a co-op guest who joined late never gets core credit.
-- bvs_player_stats.waves_cleared keeps counting numbered waves only: least(p_waves, 10).

-- ---------- tables ----------
create table if not exists public.bvs_game_sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  mode text,
  started_at timestamptz not null default now(),
  used_at timestamptz
);
create index if not exists bvs_game_sessions_user_started on public.bvs_game_sessions (user_id, started_at);
alter table public.bvs_game_sessions enable row level security;
revoke all on public.bvs_game_sessions from anon, authenticated, public;

create table if not exists public.bvs_games (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  wallet text,
  mode text,
  kills integer,
  waves integer,                       -- 0-10 numbered waves cleared; 11 = all ten and the core
  destroyed_core boolean not null default false,
  session_id uuid,
  started_at timestamptz,
  ended_at timestamptz not null default now(),  -- when the server received the record
  duration_s integer,                  -- verified: server elapsed (now() - session start); else as the client says
  client_duration_s integer,
  verified boolean not null default false,
  flags text[] not null default '{}',
  created_at timestamptz not null default now()
);
create index if not exists bvs_games_ended on public.bvs_games (ended_at);
create index if not exists bvs_games_user_ended on public.bvs_games (user_id, ended_at);
create index if not exists bvs_games_wallet on public.bvs_games (wallet);
alter table public.bvs_games enable row level security;
revoke all on public.bvs_games from anon, authenticated, public;

-- Who may read the weekly summary. Not seeded: the owner adds rows by hand.
create table if not exists public.bvs_admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  added_at timestamptz not null default now()
);
alter table public.bvs_admins enable row level security;
revoke all on public.bvs_admins from anon, authenticated, public;

-- ---------- starting a game ----------
-- A server-side start time for one game. Errors are 'stats:signin', 'stats:invalid', 'stats:rate'
-- (at most one per 3 seconds and 300 in 24 hours).
create or replace function public.bvs_start_game(p_mode text)
returns uuid language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid(); sid uuid;
begin
  if me is null or public.bvs_my_wallet() is null then raise exception 'stats:signin'; end if;
  if p_mode is null or p_mode not in ('solo', 'coop') then raise exception 'stats:invalid'; end if;
  perform pg_advisory_xact_lock(hashtext('bvs_start_game'), hashtext(me::text));
  if exists (select 1 from public.bvs_game_sessions s where s.user_id = me and s.started_at > now() - interval '3 seconds')
     or (select count(*) from public.bvs_game_sessions s where s.user_id = me and s.started_at > now() - interval '24 hours') >= 300 then
    raise exception 'stats:rate';
  end if;
  insert into public.bvs_game_sessions(user_id, mode) values (me, p_mode) returning id into sid;
  return sid;
end $$;

-- ---------- recording a game ----------
-- ANTI-CHEAT THRESHOLDS (from src/game/waves.js and src/game/game.js)
--
-- Enemies per wave (grunt + phase + sentinel + elite). startWave does NOT scale them with the number of
-- players, so a 4-player co-op match has the same machines as solo:
--   wave      1   2   3   4   5   6   7   8    9   10
--   enemies   6   9  11  13  14  16  18  19   18   23
--   running   6  15  26  39  53  69  87 106  124  147
--
-- 'too_fast': minimum server seconds for the waves cleared. The real game waits 4 s before wave 1 and 18 s
-- (BREAK) before every other wave, and spawns one machine every 0.6-1.5 s (mean 1.05; the first after 0.2 s).
-- The floor takes half of each wait (2 s, then 9 s) plus 0.5 s per enemy:
--   wave      1     2     3     4     5     6     7     8     9    10
--   this wave 5    13.5  14.5  15.5  16    17    18    18.5  18    20.5
--   floor     5    18.5  33    48.5  64.5  81.5  99.5  118   136   156.5
-- For scale, timers and the fastest possible spawning alone make ten waves take about 250 s.
-- Core (waves = 11): +8 s. It has 4200 HP and a rifle does 24 a hit every 0.098 s (about 17 s for one
-- player firing without a miss).
-- Co-op: a guest may join in the middle of a wave, so the first wave they are credited with can be nearly
-- free: the co-op floor is 5 s (wave 1) lower.
--
-- 'kills_high': kills above what could have spawned, plus 10 slack.
--   solo: all enemies of waves 1 .. least(waves + 1, 10), i.e. including the wave in progress.
--   co-op: all 147, because a late joiner's waves count doesn't say which wave the match reached.
--   core reinforcements (solo only once waves >= 10, co-op always, for the same reason): one every 3.2 s,
--     so 8 + ceil(seconds outside the wave floor / 3.2), never more than 600 (the decryption meter ends
--     the match long before that).
--   whenever the length is known: also no more than ceil(seconds / 0.6) + 12 (the fastest spawn rate,
--     plus the machines already standing when a guest joins), again plus the slack.
--   "seconds" is the server's elapsed time, but no more than the client's duration + 30 (a record sent
--     late must not loosen the cap).
--
-- Other flags:
--   'unverified'        no session, unknown, another user's, or the wrong mode. A session started 'solo' may be
--                       recorded 'coop' (a friend joined mid-mission); never the other way round.
--   'session_reused'    the session already paid for a game.
--   'session_stale'     the session is more than 3 hours old.
--   'duration_mismatch' the client's duration exceeds the server's elapsed time by more than 30 s.
--   'many_games_hour'   the account had already recorded more than 12 games in the past hour.
--   'multi_account'     the same wallet appears under another account in bvs_games or bvs_profiles.
-- verified = a good session and no flags at all.
--
-- The old three-argument function must go: with it, PostgREST couldn't choose between two overloads. Calls that
-- name only p_mode, p_kills and p_waves resolve to this one through the defaults.
drop function if exists public.bvs_record_game(text, integer, integer);

-- Adds one finished game to my totals and to the game records. Errors are 'stats:signin', 'stats:invalid',
-- 'stats:rate'. Hard caps: at most 1000 kills and 11 waves a game; one record per 10 seconds and 200 a day.
create or replace function public.bvs_record_game(
  p_mode text, p_kills integer, p_waves integer, p_session uuid default null, p_duration_s integer default null)
returns void language plpgsql security definer set search_path = public as $$
declare
  me uuid := auth.uid();
  w text := public.bvs_my_wallet();
  r public.bvs_stats_rate;
  s public.bvs_game_sessions;
  f text[] := '{}';
  good boolean := false;          -- the session is mine, unused and of the right mode
  elapsed numeric;                -- server seconds since the session started
  client_s integer := case when p_duration_s between 0 and 604800 then p_duration_s end;
  secs numeric;                   -- the length used for the kill caps; null when unknown
  floors constant numeric[] := array[5, 18.5, 33, 48.5, 64.5, 81.5, 99.5, 118, 136, 156.5];
  running constant integer[] := array[6, 15, 26, 39, 53, 69, 87, 106, 124, 147];
  numbered integer;               -- numbered waves cleared, 0-10
  min_s numeric := 0;
  cap integer;
begin
  if me is null or w is null then raise exception 'stats:signin'; end if;
  if p_mode is null or p_mode not in ('solo', 'coop') or p_kills is null or p_waves is null
     or p_kills < 0 or p_kills > 1000 or p_waves < 0 or p_waves > 11 then
    raise exception 'stats:invalid';
  end if;
  insert into public.bvs_stats_rate(user_id) values (me) on conflict (user_id) do nothing;
  select * into r from public.bvs_stats_rate where user_id = me for update;
  if r.last_at > now() - interval '10 seconds' or (r.day = current_date and r.day_count >= 200) then
    raise exception 'stats:rate';
  end if;
  update public.bvs_stats_rate set last_at = now(), day = current_date,
    day_count = case when r.day = current_date then r.day_count + 1 else 1 end where user_id = me;
  numbered := least(p_waves, 10);
  insert into public.bvs_player_stats as t (user_id, mode, games, kills, waves_cleared)
    values (me, p_mode, 1, p_kills, numbered)
    on conflict (user_id, mode) do update
      set games = t.games + 1, kills = t.kills + excluded.kills, waves_cleared = t.waves_cleared + excluded.waves_cleared, updated_at = now();

  -- the session
  if p_session is not null then
    select * into s from public.bvs_game_sessions g where g.id = p_session and g.user_id = me for update;
  end if;
  if s.id is null or not (s.mode = p_mode or (s.mode = 'solo' and p_mode = 'coop')) then
    f := array_append(f, 'unverified');
  elsif s.used_at is not null then
    f := array_append(f, 'session_reused');
  else
    good := true;
    elapsed := extract(epoch from (now() - s.started_at));
    update public.bvs_game_sessions set used_at = now() where id = s.id;
    if s.started_at < now() - interval '3 hours' then f := array_append(f, 'session_stale'); end if;
  end if;

  -- timing
  if good then
    if numbered > 0 then min_s := floors[numbered]; end if;
    if p_mode = 'coop' then min_s := greatest(min_s - 5, 0); end if;
    if p_waves = 11 then min_s := min_s + 8; end if;
    if elapsed < min_s then f := array_append(f, 'too_fast'); end if;
    if client_s > elapsed + 30 then f := array_append(f, 'duration_mismatch'); end if;
    secs := least(elapsed, client_s + 30);   -- least() skips a null client duration
  else
    secs := client_s;
  end if;

  -- kills
  if p_mode = 'coop' then cap := running[10]; else cap := running[least(numbered + 1, 10)]; end if;
  if p_mode = 'coop' or numbered = 10 then
    cap := cap + case when secs is null then 600
      else least(600, 8 + ceil(greatest(secs - case when p_mode = 'coop' then 0 else floors[10] end, 0) / 3.2))::integer end;
  end if;
  if secs is not null then cap := least(cap, (ceil(secs / 0.6) + 12)::integer); end if;
  if p_kills > cap + 10 then f := array_append(f, 'kills_high'); end if;

  -- the account
  if (select count(*) from public.bvs_games g where g.user_id = me and g.ended_at > now() - interval '1 hour') > 12 then
    f := array_append(f, 'many_games_hour');
  end if;
  if exists (select 1 from public.bvs_games g where g.wallet = w and g.user_id <> me)
     or exists (select 1 from public.bvs_profiles u where u.wallet = w and u.user_id <> me) then
    f := array_append(f, 'multi_account');
  end if;

  insert into public.bvs_games (user_id, wallet, mode, kills, waves, destroyed_core, session_id, started_at, ended_at,
                                duration_s, client_duration_s, verified, flags)
    values (me, w, p_mode, p_kills, p_waves, p_waves >= 11, p_session, case when good then s.started_at end, now(),
            case when good and cardinality(f) = 0 then round(elapsed)::integer else client_s end, client_s,
            good and cardinality(f) = 0, f);
end $$;

-- ---------- admin ----------
-- Who am I, and may I see the weekly summary? For the admin page.
create or replace function public.bvs_admin_whoami()
returns json language sql stable security definer set search_path = public as $$
  select json_build_object('user_id', auth.uid(), 'wallet', public.bvs_my_wallet(),
                           'is_admin', exists (select 1 from public.bvs_admins a where a.user_id = auth.uid()))
$$;

-- One row per wallet for the week from Monday 00:00 to the next Monday 00:00, America/Los_Angeles. Any date
-- picks the week it falls in. A game belongs to the week the server received it (ended_at).
-- Counts, kills, waves, cores, best wave and play time cover ALL games; waves counts numbered waves only,
-- best_wave 11 means the core. Play time is the shorter of duration_s and the client's duration, so that a
-- record sent late isn't counted as play.
-- suggested_score is from VERIFIED games only:  sum(numbered waves * 10 + kills + 50 if the core was destroyed)
-- It is a hint for a person to review, not a payout.
create or replace function public.bvs_admin_weekly(p_week_start date)
returns table (
  wallet text, username text, user_ids integer, games integer, verified_games integer, kills bigint, waves bigint,
  cores_destroyed integer, best_wave integer, play_seconds bigint, flags_unverified integer, flags_too_fast integer,
  flags_kills_high integer, flags_other integer, flags jsonb, suggested_score bigint)
language plpgsql stable security definer set search_path = public as $$
#variable_conflict use_column
declare monday date; t0 timestamptz; t1 timestamptz;
begin
  if auth.uid() is null or not exists (select 1 from public.bvs_admins a where a.user_id = auth.uid()) then
    raise exception 'admin:denied';
  end if;
  if p_week_start is null then raise exception 'admin:invalid'; end if;
  monday := date_trunc('week', p_week_start::timestamp)::date;
  t0 := monday::timestamp at time zone 'America/Los_Angeles';
  t1 := (monday + 7)::timestamp at time zone 'America/Los_Angeles';
  return query
    with g as (
      select * from public.bvs_games x where x.ended_at >= t0 and x.ended_at < t1
    ), totals as (
      select g.wallet,
        count(distinct g.user_id)::integer as user_ids,
        count(*)::integer as games,
        (count(*) filter (where g.verified))::integer as verified_games,
        coalesce(sum(g.kills), 0)::bigint as kills,
        coalesce(sum(least(g.waves, 10)), 0)::bigint as waves,
        (count(*) filter (where g.destroyed_core))::integer as cores_destroyed,
        coalesce(max(g.waves), 0)::integer as best_wave,
        coalesce(sum(least(g.duration_s, g.client_duration_s)), 0)::bigint as play_seconds,
        coalesce(sum(least(g.waves, 10) * 10 + g.kills + case when g.destroyed_core then 50 else 0 end)
                 filter (where g.verified), 0)::bigint as suggested_score
      from g group by g.wallet
    ), flagged as (
      select c.wallet,
        coalesce(sum(c.n) filter (where c.flag = 'unverified'), 0)::integer as flags_unverified,
        coalesce(sum(c.n) filter (where c.flag = 'too_fast'), 0)::integer as flags_too_fast,
        coalesce(sum(c.n) filter (where c.flag = 'kills_high'), 0)::integer as flags_kills_high,
        coalesce(sum(c.n) filter (where c.flag not in ('unverified', 'too_fast', 'kills_high')), 0)::integer as flags_other,
        jsonb_object_agg(c.flag, c.n) as flags
      from (select g.wallet, u.flag, count(*) as n from g cross join lateral unnest(g.flags) as u(flag) group by g.wallet, u.flag) c
      group by c.wallet
    )
    select t.wallet,
      (select p.username from public.bvs_profiles p
        where p.username is not null and p.user_id in (select g.user_id from g where g.wallet is not distinct from t.wallet)
        order by p.updated_at desc limit 1),
      t.user_ids, t.games, t.verified_games, t.kills, t.waves, t.cores_destroyed, t.best_wave, t.play_seconds,
      coalesce(d.flags_unverified, 0), coalesce(d.flags_too_fast, 0), coalesce(d.flags_kills_high, 0),
      coalesce(d.flags_other, 0), coalesce(d.flags, '{}'::jsonb), t.suggested_score
    from totals t left join flagged d on d.wallet is not distinct from t.wallet
    order by t.suggested_score desc, t.wallet;
end $$;

-- ---------- privileges ----------
revoke all on function
  public.bvs_start_game(text), public.bvs_record_game(text, integer, integer, uuid, integer),
  public.bvs_admin_whoami(), public.bvs_admin_weekly(date)
  from public, anon, authenticated;
grant execute on function
  public.bvs_start_game(text), public.bvs_record_game(text, integer, integer, uuid, integer),
  public.bvs_admin_whoami(), public.bvs_admin_weekly(date)
  to authenticated;

-- PostgREST: pick up the new signatures at once.
notify pgrst, 'reload schema';
