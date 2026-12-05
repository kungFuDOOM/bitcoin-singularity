-- Bitcoin vs The Singularity: this file touches only public.bvs_record_game. Safe to run again.
-- NOT applied by the repo: the owner runs it by hand.
--
-- Raises the sanity caps for the 10-wave map: p_waves 6 -> 11 (10 waves plus the core phase) and
-- p_kills 500 -> 1000 (room for a 147-enemy co-op match). Everything else matches the live definition.
-- Same signature, so create or replace keeps the current grants.

-- Adds one finished game to my totals. Errors are 'stats:signin', 'stats:invalid', 'stats:rate'.
-- Sanity caps: at most 1000 kills and 11 waves a game; one record per 10 seconds and 200 a day.
create or replace function public.bvs_record_game(p_mode text, p_kills integer, p_waves integer)
returns void language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid(); r public.bvs_stats_rate;
begin
  if me is null or public.bvs_my_wallet() is null then raise exception 'stats:signin'; end if;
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
  insert into public.bvs_player_stats as s (user_id, mode, games, kills, waves_cleared)
    values (me, p_mode, 1, p_kills, p_waves)
    on conflict (user_id, mode) do update
      set games = s.games + 1, kills = s.kills + excluded.kills, waves_cleared = s.waves_cleared + excluded.waves_cleared, updated_at = now();
end $$;
