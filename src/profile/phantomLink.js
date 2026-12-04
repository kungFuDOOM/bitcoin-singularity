// Sign in with Phantom where no wallet is injected (iOS Safari, Android Chrome), through
// Phantom's universal links: connect, then signMessage, each a trip to the Phantom app and
// back to this page. Ported from PokeJam's phantomLink.ts, without its server relay: BVS has
// no backend, so the trip must come back to the same browser (a home-screen app can't use it).
//
// The trip lives in localStorage for at most 10 minutes (Phantom may return in a new tab): a
// one-time encryption key made for this trip, Phantom's session token and the message. It is
// never logged and is wiped on success, failure or expiry. No wallet private key is involved.
import { base58Decode, base58Encode, isAddress, randomBytes } from './base58.js';
import { boxBefore, boxOpen, boxPublicKey, boxSeal } from './nacl.js';
import { PhantomError, FLOW_TTL_MS, buildSiwsMessage, checkSiwsMessage, newNonce } from './phantom.js';
import { RETURN_PARAM } from './phantomReturn.js';

export const PHANTOM_UL = 'https://phantom.com/ul/v1';
export const PENDING_KEY = 'bvs.phantom.pending';

const ID_RE = /^[1-9A-HJ-NP-Za-km-z]{32,44}$/;
const B58_RE = /^[1-9A-HJ-NP-Za-km-z]{1,3500}$/;

const unreadable = () => new PhantomError("Couldn't read Phantom's answer. Try again.");
const redirect = (loc, id) => `${loc.origin}${loc.pathname}?${RETURN_PARAM}=${id}`;
const save = (p) => localStorage.setItem(PENDING_KEY, JSON.stringify(p));
export function clearPending() { try { localStorage.removeItem(PENDING_KEY); } catch { /* nothing to clear */ } }

/** The trip in progress, or null. An expired or damaged one is wiped. */
export function loadPending(now = Date.now()) {
  try {
    const p = JSON.parse(localStorage.getItem(PENDING_KEY));
    if (!p) return null;
    if (typeof p.id === 'string' && typeof p.secret === 'string' && (p.step === 'connect' || p.step === 'sign') && p.expiresAt > now) return p;
  } catch { /* corrupt, or storage blocked */ }
  clearPending();
  return null;
}

/** Starts a sign-in and returns the connect link. Synchronous, so it can run inside a tap. */
export function beginConnect(loc = location, now = Date.now()) {
  const secret = randomBytes(32);
  const p = { step: 'connect', id: base58Encode(randomBytes(32)), secret: base58Encode(secret), expiresAt: now + FLOW_TTL_MS };
  save(p);
  const q = new URLSearchParams({
    app_url: loc.origin,
    dapp_encryption_public_key: base58Encode(boxPublicKey(secret)),
    redirect_link: redirect(loc, p.id),
    cluster: 'mainnet-beta',
  });
  return `${PHANTOM_UL}/connect?${q}`;
}

/** The signMessage link for a trip waiting at its second step. */
export function signLink(p, loc = location) {
  const shared = boxBefore(base58Decode(p.phantomPub), base58Decode(p.secret));
  const nonce = randomBytes(24);
  const body = { message: base58Encode(new TextEncoder().encode(p.message)), session: p.session, display: 'utf8' };
  const q = new URLSearchParams({
    dapp_encryption_public_key: base58Encode(boxPublicKey(base58Decode(p.secret))),
    nonce: base58Encode(nonce),
    redirect_link: redirect(loc, p.id),
    payload: base58Encode(boxSeal(new TextEncoder().encode(JSON.stringify(body)), nonce, shared)),
  });
  return `${PHANTOM_UL}/signMessage?${q}`;
}

/** Phantom's callback from a query string, or null. Its free-text errorMessage is ignored: anyone can write it. */
export function parseCallback(search) {
  // tolerates a second "?" if the wallet appends its params without noticing ours
  const q = new URLSearchParams(search.replace(/^\?/, '').replace(/\?/g, '&'));
  const id = q.get(RETURN_PARAM);
  if (!id || !ID_RE.test(id)) return null;
  const e = q.get('errorCode');
  if (e !== null) return /^-?\d{1,6}$/.test(e) ? { id, error: e } : null;
  const n = q.get('nonce'), d = q.get('data'), k = q.get('phantom_encryption_public_key');
  if (!n || !d || !B58_RE.test(n) || !B58_RE.test(d) || (k !== null && !ID_RE.test(k))) return null;
  return { id, n, d, k };
}

function open(cb, phantomPub, secret) {
  try {
    const plain = boxOpen(base58Decode(cb.d), base58Decode(cb.n), boxBefore(base58Decode(phantomPub), base58Decode(secret)));
    const parsed = plain && JSON.parse(new TextDecoder().decode(plain));
    if (parsed && typeof parsed === 'object') return parsed;
  } catch { /* the same answer as a bad tag */ }
  throw unreadable();
}

/**
 * Applies Phantom's answer to the trip in progress. Returns { step: 'sign', pending } (the
 * player must tap once more) or { step: 'signed', address, message, signature }.
 * A callback that isn't for this trip throws and leaves the trip alone; any other failure
 * wipes it, so a callback can't be applied twice.
 */
export function advance(cb, loc = location, now = Date.now()) {
  const p = loadPending(now);
  if (!p || !cb || p.id !== cb.id) throw new PhantomError('That Phantom sign-in expired or was started in another browser. Try again.');
  clearPending();
  if (cb.error !== undefined) {
    throw cb.error === '4001' ? new PhantomError('Sign-in cancelled in Phantom.', true) : new PhantomError(`Phantom couldn't finish the sign-in (error ${cb.error}). Try again.`);
  }
  if (p.step === 'connect') {
    if (!cb.k) throw unreadable();
    const body = open(cb, cb.k, p.secret);
    const address = body.public_key;
    if (!isAddress(address) || typeof body.session !== 'string' || !body.session) throw unreadable();
    const nonce = newNonce(), expiresAt = now + FLOW_TTL_MS;
    const next = {
      step: 'sign', id: base58Encode(randomBytes(32)), secret: p.secret, expiresAt, phantomPub: cb.k, session: body.session, address, nonce,
      message: buildSiwsMessage({ host: loc.host, uri: loc.origin, address, nonce, issuedAt: now, expiresAt }),
    };
    save(next);
    return { step: 'sign', pending: next };
  }
  let signature;
  try { signature = base58Decode(open(cb, p.phantomPub, p.secret).signature); } catch { throw unreadable(); }
  if (signature.length !== 64) throw unreadable();
  checkSiwsMessage(p.message, { address: p.address, nonce: p.nonce, now });
  return { step: 'signed', address: p.address, message: p.message, signature };
}
