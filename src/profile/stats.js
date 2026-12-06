// Player stats, kept on this device, separately for SOLO and CO-OP, per signed-in wallet
// (or under "guest").
//
// A game is one mission that actually began (deployed, first countdown running) and then
// ended: down, Bitcoin cracked, victory, abandon, restart, leaving an online game, or closing
// the page. It is counted once, when it ends. It is CO-OP if another human was in it at any
// point, otherwise SOLO.
// Kills are this player's own (never the AI squad's, never other humans').
// Waves cleared are the numbered waves (1-10) completed while this player was in the game.
// The core fight is not a wave in the game's model (clearing wave 10 starts it), so a won
// mission is 10 waves; "best wave" shows CORE for a game that reached the core. The server is
// also told when this player cleared all ten and the core fell.
import { loadBackend } from './config.js';
import { getWallet } from './wallet.js';
import { WAVE_COUNT } from '../game/waves.js';

const KEY = 'bvs.profile.stats';
const OUTBOX = 'bvs.profile.outbox';
export const MODES = ['solo', 'coop'];

const blank = () => ({ games: 0, kills: 0, waves: 0, best: 0 });
const count = (v) => (Number.isFinite(v) && v > 0 ? Math.floor(v) : 0);

const read = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
};
const write = (key, v) => { try { localStorage.setItem(key, JSON.stringify(v)); } catch { /* storage blocked */ } };

/** { solo, coop } for one owner: a wallet address, or null for the guest. */
export function statsFor(address) {
  const rec = read(KEY, {})[address || 'guest'];
  const out = Object.fromEntries(MODES.map((m) => [m, Object.fromEntries(Object.entries(blank()).map(([k]) => [k, count(rec?.[m]?.[k])]))]));
  // records from the five-wave game kept "reached the core" as a best wave of 6
  if (rec && rec.waveCount !== WAVE_COUNT) for (const m of MODES) if (out[m].best > 5) out[m].best = WAVE_COUNT + 1;
  return out;
}

function record(address, mode, game) { // `game`: { kills, waves, wave }, in city terms
  const all = read(KEY, {});
  const mine = statsFor(address);
  const s = mine[mode];
  s.games++; s.kills += game.kills; s.waves += game.waves; s.best = Math.max(s.best, game.wave);
  all[address || 'guest'] = { ...mine, waveCount: WAVE_COUNT };
  write(KEY, all);
}

/** Games waiting to be sent to the optional server, oldest first. */
export const outbox = {
  all: () => { const a = read(OUTBOX, []); return Array.isArray(a) ? a : []; },
  save: (list) => write(OUTBOX, list.slice(-50)),
};

/** Sends what is waiting. Does nothing without the backend. */
export function syncStats() {
  if (!loadBackend || !getWallet()?.backend || !outbox.all().length) return Promise.resolve();
  return loadBackend().then((b) => b.flushGames()).catch(() => {});
}

/** Follows the local player's games. `game.player.tally` holds their own kills and waves. */
export function createStats(game) {
  let active = null;
  return {
    /** A mission has started (call after Game.reset()). */
    begin(mode) {
      const wallet = getWallet();
      const run = active = { mode: mode === 'coop' || game.humans().length > 1 ? 'coop' : 'solo', address: wallet?.address || null, backend: !!wallet?.backend, startedAt: Date.now(), session: null };
      // the server notes when the mission started; nothing waits for it, and without it the game still counts
      if (loadBackend && run.backend) loadBackend().then((b) => b.startGame(run.mode, run.address)).then((id) => { run.session = id; }).catch(() => {});
    },
    /** Another human is in the current mission, so it counts as co-op. */
    joined() { if (active) active.mode = 'coop'; },
    /** The mission is over, however it ended. Safe to call at any time: it counts once. */
    end({ unloading = false } = {}) {
      if (!active) return;
      const { mode, address, backend, startedAt, session } = active;
      active = null;
      const tally = game.player.tally;
      // records and the server count in the city's terms: its core fight is the wave after WAVE_COUNT
      const numbered = game.waveCount ?? WAVE_COUNT;
      const result = { kills: count(tally?.kills), waves: count(tally?.waves), wave: count(game.wave) };
      record(address, mode, { ...result, wave: result.wave > numbered ? WAVE_COUNT + 1 : result.wave });
      if (!loadBackend || !backend) return;
      const duration = Math.max(0, Math.round((Date.now() - startedAt) / 1000));
      // the core isn't a numbered wave: only a victory by someone who cleared all of them reports it
      const beaten = game.phase === 'victory' && result.waves >= numbered;
      // a shorter map's core fight counts as one more wave cleared (9 + core = 10); only the
      // full ten waves and the core are reported as the core, which is what the server expects
      const core = beaten && numbered === WAVE_COUNT;
      const waves = result.waves + (beaten && !core ? 1 : 0);
      outbox.save([...outbox.all(), { address, mode, kills: result.kills, waves, core, session, duration }]);
      // a closing page can't be trusted to finish a request: it goes next time
      if (!unloading) syncStats();
    },
    get active() { return active?.mode || null; },
  };
}
