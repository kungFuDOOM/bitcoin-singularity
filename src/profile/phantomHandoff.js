// The home-screen app's sign-in with Phantom. Phantom's redirect always opens Safari, never the standalone app, and the two
// have separate storage. So Safari finishes the whole sign-in by itself and hands the app a Supabase refresh token, sealed to
// a key only the app holds. Pure logic: storage, clock and network are passed in. Ported from PokeJam's phantomHandoff.ts.
//
//   app:    makes a dapp key for Phantom and a separate handoff key; keeps only the handoff secret (localStorage, 10 min, so
//           an iOS reload loses nothing); sends the dapp secret, handoff id and handoff PUBLIC key in the redirect link.
//   Safari: decrypts connect, shows the button, runs signMessage, signs in on a throwaway client, seals the refresh token to
//           the handoff public key and leaves it in the relay under the handoff id.
//   app:    polls the relay, opens the box, refreshSession(), wipes the handoff.
//
// The dapp secret rides in the URL Phantom already holds for this trip and never reaches the server. It only decrypts this
// one trip's connect and sign answers. Nothing here logs keys, sessions or tokens.
import { base58Decode, base58Encode, randomBytes } from './base58.js';
import { boxBefore, boxOpen, boxPublicKey, boxSeal } from './nacl.js';
import { FLOW_TTL_MS, PhantomError, stepError } from './phantom.js';
import { relayCodeOf } from './phantomDiag.js';
import { authError, connectLink, newId, phantomErrorFor, redirectLink, relayPut, relayTake } from './phantomLink.js';
import { HANDOFF_KEY, LANDING_KEY } from './phantomReturn.js';

export { HANDOFF_KEY, LANDING_KEY };
const b58 = (b) => base58Encode(b);

/** A short check code shown on both screens, so a player can tell the Safari page belongs to the sign-in they started. */
export const handoffCode = (id) => id.slice(-4).toUpperCase();

// ---------- the app ----------

/** The tap in the home-screen app: stores the handoff and returns the connect link. Synchronous, so it can run inside a tap. */
export function beginHandoff(store, { loc, now }) {
  const dapp = randomBytes(32), hand = randomBytes(32);
  const ref = { id: newId(), pub: b58(boxPublicKey(hand)), secret: b58(dapp) };
  store.setItem(HANDOFF_KEY, JSON.stringify({ v: 1, id: ref.id, secret: b58(hand), returnTo: 'profile', expiresAt: now + FLOW_TTL_MS }));
  return connectLink(loc, dapp, redirectLink(loc, newId(), ref));
}

export function clearHandoff(store) { try { store.removeItem(HANDOFF_KEY); } catch { /* nothing to clear */ } }

/** { handoff, expired }. An expired or corrupt one is wiped; expiry is reported so the page can say so. */
export function loadHandoff(store, now) {
  let raw = null;
  try { raw = store.getItem(HANDOFF_KEY); } catch { return { handoff: null, expired: false }; }
  if (!raw) return { handoff: null, expired: false };
  try {
    const h = JSON.parse(raw);
    if (h && h.v === 1 && typeof h.id === 'string' && typeof h.secret === 'string' && typeof h.expiresAt === 'number') {
      if (h.expiresAt > now) return { handoff: h, expired: false };
      clearHandoff(store);
      return { handoff: null, expired: true };
    }
  } catch { /* corrupt: wiped below */ }
  clearHandoff(store);
  return { handoff: null, expired: false };
}

/** Opens what Safari sealed. The same error for a wrong key, a tampered box and a malformed body. */
export function openRefreshToken(r, h) {
  try {
    const plain = boxOpen(base58Decode(r.d ?? ''), base58Decode(r.n ?? ''), boxBefore(base58Decode(r.k ?? ''), base58Decode(h.secret)));
    const rt = plain && JSON.parse(new TextDecoder().decode(plain))?.rt;
    if (typeof rt === 'string' && rt) return rt;
  } catch { /* the same answer as a bad tag */ }
  throw stepError('HB-READ');
}

let restoring = null;
/**
 * One poll of the home-screen app: { kind: 'none' | 'waiting' } or { kind: 'done', session }. Single use: the relay row is
 * deleted by the read, and the local handoff is wiped before the token is applied. Wipes on every outcome but "waiting".
 * Only one runs at a time (the poll, visibilitychange, pageshow and focus can fire together): a second caller shares the
 * first one's result instead of reading the relay or spending the single-use refresh token again.
 */
export function restoreInApp(store, relay, auth, now) {
  restoring ??= restoreOnce(store, relay, auth, now).finally(() => { restoring = null; });
  return restoring;
}

async function restoreOnce(store, relay, auth, now) {
  const { handoff, expired } = loadHandoff(store, now);
  if (expired) throw stepError('EXP');
  if (!handoff) return { kind: 'none' };
  const answer = await relayTake(relay, handoff.id).catch(() => null);
  if (!answer) return { kind: 'waiting' };
  // cancelled, or replaced by a newer attempt, during the request
  if (loadHandoff(store, now).handoff?.id !== handoff.id) return { kind: 'none' };
  clearHandoff(store);
  if (answer.e !== undefined) throw phantomErrorFor(answer.e, 'connect');
  const refresh_token = openRefreshToken(answer, handoff);
  let session = null, failure = null;
  try {
    const { data, error } = await auth.refreshSession({ refresh_token });
    session = data?.session ?? null;
    if (error || !session) failure = error ?? { status: 200 };
  } catch (e) { failure = e; }
  if (failure) throw authError('RF', failure);
  return { kind: 'done', session };
}

// ---------- Safari ----------

/** Safari's trip state lives under its own key, apart from any in-browser sign-in. */
export const landingStore = (store) => ({
  getItem: () => store.getItem(LANDING_KEY),
  setItem: (_k, v) => store.setItem(LANDING_KEY, v),
  removeItem: () => store.removeItem(LANDING_KEY),
});

/**
 * The trip a handoff callback belongs to. Second trip: Safari's own stored state, if it matches the id and was tapped.
 * Otherwise it is the first trip, and the dapp secret in the link is all it needs to read Phantom's answer.
 */
export function landingTrip(cb, loaded, now) {
  const h = cb.handoff;
  if (!h) return null;
  if (loaded && loaded.step === 'sign' && loaded.opened && loaded.id === cb.id && loaded.handoff?.id === h.id) return loaded;
  return { v: 1, id: cb.id, step: 'connect', opened: true, expiresAt: now + FLOW_TTL_MS, secret: h.secret, handoff: h };
}

/** Seals the refresh token (and nothing else) to the app's handoff public key, with a one-use key of its own. */
export function sealRefreshToken(refreshToken, handoffPub) {
  const eph = randomBytes(32), nonce = randomBytes(24);
  const box = boxSeal(new TextEncoder().encode(JSON.stringify({ rt: refreshToken })), nonce, boxBefore(base58Decode(handoffPub), eph));
  return { k: b58(boxPublicKey(eph)), n: b58(nonce), d: b58(box) };
}

/**
 * Safari's last step: sign in and hand the refresh token to the app through the relay. For a handoff the caller passes a
 * throwaway client that stores nothing, so there is nothing to sign out of. It must NEVER sign out: Supabase's /logout (even
 * scope 'local') revokes this very session on the server, which kills the token the app is about to use.
 * `keepSession`: this page is the app itself, so the session stays here. Returns { data } of signInWithWeb3.
 */
export async function finishInSafari(auth, relay, { message, signature, handoff, keepSession = false }) {
  let data = null, failure = null;
  try {
    const r = await auth.signInWithWeb3({ chain: 'solana', message, signature });
    data = r.data;
    if (r.error || !data?.session?.refresh_token) failure = r.error ?? { status: 200 };
  } catch (e) { failure = e; }
  if (failure) throw authError('W3', failure);
  if (!keepSession) {
    const stored = await relayPut(relay, { id: handoff.id, response: sealRefreshToken(data.session.refresh_token, handoff.pub) }).catch(() => false);
    if (!stored) throw stepError('HO-PUT');
  }
  return { data };
}

/** Tells a waiting app that Safari gave up. `why` is the error, or true for "cancelled". Best effort. */
export async function reportFailure(relay, h, why) {
  const key = why === true || (why instanceof PhantomError && why.cancelled) ? 'CXL' : (why instanceof PhantomError && why.diag) || 'UNK';
  await relayPut(relay, { id: h.id, response: { e: relayCodeOf(key) } }).catch(() => false);
}
