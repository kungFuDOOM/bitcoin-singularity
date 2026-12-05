// How the waiting games are sent. On its own (no imports) so it can be tested without a server.

/** The most waves and kills a game may have in supabase/migrations/20261204_bvs_profiles.sql (bvs_record_game). */
const OLD_SERVER_WAVE_CAP = 6, KILL_CAP = 500;
/** A long game a still-capped server refuses is offered this many times, this far apart, then dropped. */
export const MAX_TRIES = 3, RETRY_AFTER = 24 * 60 * 60 * 1000;
/** What bvs_record_game calls ten waves plus a destroyed core (supabase/migrations/20261205_bvs_p2e_games.sql). */
const CORE_WAVES = 11;
/** PostgREST's answer when no function takes these parameter names: the server isn't migrated yet. */
const NO_SUCH_SIGNATURE = /PGRST202|could not find the function/i;

/**
 * Records one waiting game with `rpc(fn, args)`, with its server session and length where it has them (games queued
 * by an older build don't). A server without those parameters gets the old three, so nothing is lost.
 */
export async function recordGame(rpc, g) {
  const basic = { p_mode: g.mode, p_kills: g.kills, p_waves: g.waves };
  try {
    return await rpc('bvs_record_game', { ...basic, p_waves: g.core ? CORE_WAVES : g.waves, p_session: g.session ?? null, p_duration_s: g.duration ?? null });
  } catch (e) {
    if (!NO_SUCH_SIGNATURE.test(e.message)) throw e;
    return rpc('bvs_record_game', basic);
  }
}

/**
 * Sends `address`'s games from the outbox one at a time with `send(game)`, oldest first.
 * 'stats:invalid' is final, except for a game that is only too long for the old server: that
 * one waits a day between a few more tries. Any other failure ends this round, to be tried at
 * the next load or game.
 */
export async function drain(outbox, address, send, now = Date.now) {
  let capped = false; // the server has just refused a long game: the other long ones needn't ask
  for (;;) {
    const list = outbox.all();
    const i = list.findIndex((g) => g.address === address && !(g.retryAt > now()));
    if (i < 0) return;
    const [g] = list.splice(i, 1);
    outbox.save(list);
    const long = g.waves > OLD_SERVER_WAVE_CAP && g.kills <= KILL_CAP;
    try {
      if (!(long && capped)) {
        await send(g);
        continue;
      }
    } catch (e) {
      if (!/stats:invalid/.test(e.message)) {
        outbox.save([g, ...outbox.all()]);
        return;
      }
      if (!long) continue; // the server will never take it
      capped = true;
    }
    const tries = (g.tries || 0) + 1;
    if (tries < MAX_TRIES) outbox.save([{ ...g, tries, retryAt: now() + RETRY_AFTER }, ...outbox.all()]);
  }
}
