// Sign in with Phantom where no wallet is injected (iOS Safari, the iOS home-screen app, Android Chrome), through Phantom's
// universal links: connect, then signMessage, each a trip to the Phantom app and back. Pure logic: no DOM at import, and
// storage, clock and network are passed in. phantomSheet.js draws it. Ported from PokeJam's phantomLink.ts.
//
// A trip in a normal browser lives in localStorage (Phantom may return in a new tab) for at most 10 minutes: a one-time
// encryption key, Phantom's session token and the message. It is never logged and is wiped on success, failure, cancel or
// expiry. If Phantom returns to a browser without it, the still-encrypted answer goes through the relay to the page that has it.
// The home-screen app's path is phantomHandoff.js. No wallet private key is involved anywhere.
import { base58Decode, base58Encode, isAddress, randomBytes } from './base58.js';
import { boxBefore, boxOpen, boxPublicKey, boxSeal } from './nacl.js';
import { FLOW_TTL_MS, buildSiwsMessage, checkSiwsMessage, newNonce, stepError } from './phantom.js';
import { authKey, classifyAuthError, keyFromRelay } from './phantomDiag.js';
import { APP_URL_PARAMS, PENDING_KEY } from './phantomReturn.js';

export { PENDING_KEY };
export const PHANTOM_UL = 'https://phantom.com/ul/v1';

const ID_RE = /^[1-9A-HJ-NP-Za-km-z]{32,44}$/;
const B58_RE = /^[1-9A-HJ-NP-Za-km-z]{1,3500}$/;
const CODE_RE = /^-?\d{1,6}$/;

/** A failed signInWithWeb3 ('W3') or refreshSession ('RF'): keeps the HTTP status and a reason token, never the raw text. */
export const authError = (step, err) => {
  const { status, reason } = classifyAuthError(err);
  return stepError(authKey(step, status, reason));
};
/** What Phantom (or Safari, through the relay) reported as an error code. 4001 is the player saying no. */
export const phantomErrorFor = (code, step) => {
  const key = keyFromRelay(code);
  return stepError(key === 'PH-UNK' && code !== '1' ? (step === 'connect' ? 'CN-PH' : 'SG-PH') : key);
};

export const newId = () => base58Encode(randomBytes(32));

// ---------- encryption ----------

export function seal(payload, shared) {
  const nonce = randomBytes(24);
  return { nonce: base58Encode(nonce), payload: base58Encode(boxSeal(new TextEncoder().encode(JSON.stringify(payload)), nonce, shared)) };
}

/** Decrypts JSON from Phantom's answer `r` = { n, d }. `onFail` is the step key thrown when it can't be read. */
function open(r, phantomPub, secret, onFail) {
  try {
    const plain = boxOpen(base58Decode(r.d ?? ''), base58Decode(r.n ?? ''), boxBefore(base58Decode(phantomPub), base58Decode(secret)));
    const parsed = plain && JSON.parse(new TextDecoder().decode(plain));
    if (parsed && typeof parsed === 'object') return parsed;
  } catch { /* the same answer as a bad tag */ }
  throw stepError(onFail);
}

// ---------- links ----------

/** `h` = { id, pub, secret }: a home-screen sign-in's handoff id and PUBLIC key, and the dapp secret for this one trip. */
export function redirectLink(loc, id, h) {
  const hand = h ? `&${APP_URL_PARAMS.handoffId}=${h.id}&${APP_URL_PARAMS.handoffPub}=${h.pub}&${APP_URL_PARAMS.dappSecret}=${h.secret}` : '';
  return `${loc.origin}${loc.pathname}?${APP_URL_PARAMS.trip}=${id}${hand}`;
}

export function connectLink(loc, secret, redirect) {
  const q = new URLSearchParams({
    app_url: loc.origin,
    dapp_encryption_public_key: base58Encode(boxPublicKey(secret)),
    redirect_link: redirect,
    cluster: 'mainnet-beta',
  });
  return `${PHANTOM_UL}/connect?${q}`;
}

/** Starts an in-browser sign-in and returns the connect link. Synchronous, so it can run inside a tap. */
export function beginConnect(store, { loc, now }) {
  const secret = randomBytes(32);
  const p = { v: 1, id: newId(), step: 'connect', opened: true, expiresAt: now + FLOW_TTL_MS, secret: base58Encode(secret) };
  savePending(store, p);
  return connectLink(loc, secret, redirectLink(loc, p.id));
}

/** The signMessage link for a trip waiting at its second step. */
export function signLink(p, loc) {
  if (p.step !== 'sign' || !p.message || !p.session || !p.phantomPub) throw stepError('STATE');
  const sealed = seal({ message: base58Encode(new TextEncoder().encode(p.message)), session: p.session, display: 'utf8' },
    boxBefore(base58Decode(p.phantomPub), base58Decode(p.secret)));
  const q = new URLSearchParams({
    dapp_encryption_public_key: base58Encode(boxPublicKey(base58Decode(p.secret))),
    nonce: sealed.nonce,
    redirect_link: redirectLink(loc, p.id, p.handoff),
    payload: sealed.payload,
  });
  return `${PHANTOM_UL}/signMessage?${q}`;
}

// ---------- storage ----------

export function savePending(store, p) { store.setItem(PENDING_KEY, JSON.stringify(p)); }
export function clearPending(store) { try { store.removeItem(PENDING_KEY); } catch { /* nothing to clear */ } }

/** { pending, expired }. An expired record, or one this build can't use, is wiped. */
export function loadPending(store, now) {
  let raw = null;
  try { raw = store.getItem(PENDING_KEY); } catch { return { pending: null, expired: false }; }
  if (!raw) return { pending: null, expired: false };
  try {
    const p = JSON.parse(raw);
    if (p && p.v === 1 && typeof p.id === 'string' && typeof p.secret === 'string' && (p.step === 'connect' || p.step === 'sign') && typeof p.expiresAt === 'number') {
      if (p.expiresAt > now) {
        const h = p.handoff;
        if (h && !(typeof h.id === 'string' && typeof h.pub === 'string' && typeof h.secret === 'string')) delete p.handoff;
        return { pending: { ...p, opened: p.opened === true }, expired: false };
      }
      clearPending(store);
      return { pending: null, expired: true };
    }
  } catch { /* corrupt: wiped below */ }
  clearPending(store);
  return { pending: null, expired: false };
}

// ---------- coming back ----------

/**
 * Phantom's callback from a query string: { id, response: {k,n,d} | {e}, handoff? }, or null when it isn't one or has a field
 * of the wrong shape. Phantom's free-text errorMessage is dropped: anyone can write it into a link.
 */
export function parseCallback(search) {
  // tolerates a second "?" if the wallet appends its params without noticing ours
  const q = new URLSearchParams(search.replace(/^\?/, '').replace(/\?/g, '&'));
  const id = q.get(APP_URL_PARAMS.trip);
  if (!id || !ID_RE.test(id)) return null;
  // all three or none: a half-formed handoff is not one
  const hand = [APP_URL_PARAMS.handoffId, APP_URL_PARAMS.handoffPub, APP_URL_PARAMS.dappSecret].map((k) => q.get(k));
  let handoff;
  if (hand.some((v) => v !== null)) {
    if (!hand.every((v) => v && ID_RE.test(v))) return null;
    handoff = { id: hand[0], pub: hand[1], secret: hand[2] };
  }
  const done = (response) => (handoff ? { id, response, handoff } : { id, response });
  const e = q.get('errorCode');
  if (e !== null) return CODE_RE.test(e) ? done({ e }) : null;
  const n = q.get('nonce'), d = q.get('data'), k = q.get('phantom_encryption_public_key');
  if (!n || !d || !B58_RE.test(n) || !B58_RE.test(d) || (k !== null && !ID_RE.test(k))) return null;
  return done(k ? { k, n, d } : { n, d });
}

/**
 * 'direct': the callback belongs to the trip this browser holds. 'relay': it doesn't (a different browser), so the ciphertext
 * is passed to whoever does. Local state is untouched, so a forged or replayed callback changes nothing here.
 */
export const routeCallback = (cb, pending) => (pending && pending.opened && pending.id === cb.id ? 'direct' : 'relay');

/**
 * Applies Phantom's answer to a trip. Returns { kind: 'need-sign', pending } (the player must tap once more) or
 * { kind: 'signed', address, message, signature }. The id is used up first, so a callback can't be applied twice; any
 * failure wipes the key and session.
 */
export function advance(store, p, r, { host, uri, now }) {
  clearPending(store);
  if (p.expiresAt <= now) throw stepError('EXP');
  if (r.e !== undefined) throw phantomErrorFor(r.e, p.step);
  if (p.step === 'connect') {
    if (!r.k) throw stepError('CN-READ');
    const body = open(r, r.k, p.secret, 'CN-READ');
    const address = body.public_key;
    if (!isAddress(address) || typeof body.session !== 'string' || !body.session) throw stepError('CN-READ');
    const nonce = newNonce(), expiresAt = now + FLOW_TTL_MS;
    const next = {
      ...p, id: newId(), step: 'sign', opened: false, expiresAt, phantomPub: r.k, session: body.session, address, nonce,
      message: buildSiwsMessage({ host, uri, address, nonce, issuedAt: now, expiresAt }),
    };
    savePending(store, next);
    return { kind: 'need-sign', pending: next };
  }
  if (!p.phantomPub || !p.message || !p.address || !p.nonce) throw stepError('STATE');
  const sig = open(r, p.phantomPub, p.secret, 'SG-READ').signature;
  let signature = null;
  try { signature = typeof sig === 'string' ? base58Decode(sig) : null; } catch { /* reported below */ }
  if (!signature || signature.length !== 64) throw stepError('SG-READ');
  checkSiwsMessage(p.message, { address: p.address, nonce: p.nonce, now });
  return { kind: 'signed', address: p.address, message: p.message, signature };
}

// ---------- relay (supabase/migrations/20261204_bvs_phantom_relay.sql) ----------

/** Leaves a callback for the page that holds the key. Only ciphertext or an error code is ever sent. `sb` has .rpc(). */
export async function relayPut(sb, cb) {
  const { k, n, d, e } = cb.response;
  const payload = e !== undefined ? { e } : { ...(k ? { k } : {}), n, d };
  const { data, error } = await sb.rpc('bvs_relay_put', { p_id: cb.id, p_payload: payload });
  return !error && data === true;
}

/** Fetches and deletes what was left for this id, or null when nothing is there yet. */
export async function relayTake(sb, id) {
  const { data, error } = await sb.rpc('bvs_relay_take', { p_id: id });
  if (error || !data || typeof data !== 'object') return null;
  const str = (v) => (typeof v === 'string' ? v : undefined);
  return { k: str(data.k), n: str(data.n), d: str(data.d), e: str(data.e) };
}
