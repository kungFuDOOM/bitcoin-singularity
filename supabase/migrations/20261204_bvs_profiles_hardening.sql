-- Bitcoin vs The Singularity: follow-up to 20261204_bvs_profiles.sql. bvs_* objects only, safe to run again.
--
-- bvs_name_blocklist and bvs_stats_rate are internal tables, only touched by security-definer functions.
-- They already have RLS on and no grants; these explicit deny-all policies say so, and clear the security
-- advisor's "RLS enabled, no policy" notice.

drop policy if exists "bvs internal: no client access" on public.bvs_name_blocklist;
create policy "bvs internal: no client access" on public.bvs_name_blocklist
  for all to anon, authenticated using (false) with check (false);

drop policy if exists "bvs internal: no client access" on public.bvs_stats_rate;
create policy "bvs internal: no client access" on public.bvs_stats_rate
  for all to anon, authenticated using (false) with check (false);

-- Intentional advisor warnings: "authenticated can execute SECURITY DEFINER function" for
--   public.bvs_set_name(text)
--   public.bvs_my_profile()
--   public.bvs_record_game(text, integer, integer)
-- These three RPCs are the game's only way to write, so signed-in users must be able to execute them. They
-- run as definer because clients have no direct write access to the tables, and they act only on auth.uid().
-- bvs_set_name and bvs_record_game reject accounts without a Solana wallet inside the function;
-- bvs_my_profile rejects callers who aren't signed in and only returns the caller's own row (a non-wallet
-- account has no name or wallet to see). Their grants are unchanged here.
