// Stale-bundle guard. An iOS home-screen app can be resumed from memory with a JavaScript bundle from before the last
// deploy, so a sign-in would run old code. build-id.txt (written by vite.config.js) holds the live build's id; when it
// differs from the running one, reload before the player starts a Phantom sign-in. Best effort and silent: any network
// trouble means "carry on". Ported from PokeJam's staleBuild.ts.
import { phantomWaiting } from './phantomReturn.js';

export const RELOAD_KEY = 'bvs.stale.reloaded';
/** sessionStorage: reopen the profile after such a reload (read by main.js on boot). */
export const RESUME_KEY = 'bvs.stale.resume';
const ID_RE = /^[A-Za-z0-9._-]{1,64}$/;
const MIN_GAP_MS = 20_000;

/** The id baked into this bundle ('dev' in the dev server and in Node, which never reload). */
export const runningBuild = () => (typeof __BVS_BUILD__ === 'string' && ID_RE.test(__BVS_BUILD__) ? __BVS_BUILD__ : 'dev');

/** True when the live id is a valid id that differs from the running build. An HTML error page is never "stale". */
export function isStale(running, live) {
  const l = (live ?? '').trim();
  return running !== 'dev' && ID_RE.test(l) && l !== running;
}

/** Reloads once per live build, so a cache that keeps serving old code can't loop. True when it reloaded. Never rejects. */
export async function reloadIfStale({ running, fetchLive, store, reload }) {
  try {
    const live = (await fetchLive()).trim();
    if (!isStale(running, live) || store.getItem(RELOAD_KEY) === live) return false;
    store.setItem(RELOAD_KEY, live);
    reload();
    return true;
  } catch {
    return false;
  }
}

async function fetchLive() {
  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), 4000);
  try {
    const r = await fetch(new URL(`build-id.txt?t=${Date.now()}`, document.baseURI), { cache: 'no-store', signal: ctl.signal });
    if (!r.ok) throw new Error('no build id');
    return (await r.text()).slice(0, 80);
  } finally { clearTimeout(timer); }
}

let last = 0, safeHere = null, watching = false;
function check() {
  // never under a sign-in that is under way, and only while the caller says a reload loses nothing
  if (!safeHere?.() || phantomWaiting() || Date.now() - last < MIN_GAP_MS) return;
  last = Date.now();
  void reloadIfStale({
    running: runningBuild(),
    fetchLive,
    store: { getItem: (k) => sessionStorage.getItem(k), setItem: (k, v) => sessionStorage.setItem(k, v) },
    // asked again: the fetch took a moment
    reload: () => { if (!safeHere() || phantomWaiting()) return; sessionStorage.setItem(RESUME_KEY, 'profile'); location.reload(); },
  });
}

/** Call when the Sign in with Phantom button is drawn: checks now, and again whenever the page becomes visible while `safe()`. */
export function guardStaleBuild(safe) {
  if (runningBuild() === 'dev') return;
  safeHere = safe;
  setTimeout(check, 0);
  if (watching) return;
  watching = true;
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') check(); });
}
