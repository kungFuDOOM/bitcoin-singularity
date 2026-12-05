// "Sign in with Phantom" = Sign in with Solana. The wallet ONLY signs a login message: no
// transaction, no payment, and this code never sees a private key. This file covers the
// injected wallet (desktop extension, Phantom's in-app browser) and the message itself;
// phones without one go through phantomLink.js and phantomHandoff.js. No DOM at import time.
import { base58Encode, base58Decode, randomBytes } from './base58.js';
import { diagMessage } from './phantomDiag.js';

export const SIGN_IN_STATEMENT = 'Sign in to Bitcoin vs The Singularity. This only proves you own this wallet. It does not move funds or cost anything.';
export const PHANTOM_DOWNLOAD_URL = 'https://phantom.app/download';
/** The whole sign-in, and the lifetime of the signed message. */
export const FLOW_TTL_MS = 10 * 60_000;
/** Supabase Auth only accepts solana:(main|dev|test|local)net, or no Chain ID line at all. */
export const SIWS_CHAIN_ID = 'solana:mainnet';

export class PhantomError extends Error {
  /** `cancelled`: the player said no, which isn't a fault. `diag`: the step key behind the on-screen code (phantomDiag.js). */
  constructor(message, cancelled = false, diag = undefined) { super(message); this.name = 'PhantomError'; this.cancelled = cancelled; this.diag = diag; }
}
/** An error for one step of a phone sign-in. 'CXL' is the cancelled one. */
export const stepError = (key) => new PhantomError(diagMessage(key), key === 'CXL', key);
const rejected = (e) => e?.code === 4001 || /reject|declin|denied|cancel/i.test(e?.message ?? '');
export function asPhantomError(e) {
  if (e instanceof PhantomError) return e;
  if (rejected(e)) return new PhantomError('Sign-in cancelled in Phantom.', true);
  return new PhantomError('Could not sign in with Phantom. Try again.');
}

/** Phantom's injected Solana provider, or null. `window.phantom.solana` can't be taken over by other wallets. */
export function getPhantomProvider(w = window) {
  if (w.phantom?.solana?.isPhantom) return w.phantom.solana;
  return w.solana?.isPhantom ? w.solana : null;
}

/** Phones and tablets (iPadOS reports as a Mac with touch). */
export function isMobile(w = window) {
  const n = w.navigator;
  if (!n) return false;
  if (/Android|iPhone|iPad|iPod|Mobile/i.test(n.userAgent ?? '')) return true;
  return n.platform === 'MacIntel' && (n.maxTouchPoints ?? 0) > 1;
}

/** Which signal says this is an installed web app (iOS's navigator.standalone first), or null. */
export function standaloneSignal(w = window) {
  if (w.navigator?.standalone === true) return 'nav';
  // not 'fullscreen': the game itself goes fullscreen in an ordinary phone browser
  return ['standalone', 'minimal-ui'].find((mode) => !!w.matchMedia?.(`(display-mode: ${mode})`).matches) ?? null;
}

/** A home-screen app, where Phantom's redirect opens the browser instead of coming back (phantomHandoff.js). */
export const isStandalone = (w = window) => standaloneSignal(w) !== null;

/** What the profile screen should offer on this device: 'injected', 'standalone', 'deeplink' or 'install'. */
export function phantomAction(w = window) {
  if (getPhantomProvider(w)) return 'injected';
  if (!isMobile(w)) return 'install';
  return isStandalone(w) ? 'standalone' : 'deeplink';
}

export const newNonce = () => base58Encode(randomBytes(16));

/** The Sign in with Solana message, laid out the way Supabase Auth parses it. */
export function buildSiwsMessage({ host, uri, address, nonce, issuedAt, expiresAt }) {
  return [
    `${host} wants you to sign in with your Solana account:`,
    address,
    '',
    SIGN_IN_STATEMENT,
    '',
    'Version: 1',
    `URI: ${uri}`,
    `Issued At: ${new Date(issuedAt).toISOString()}`,
    `Expiration Time: ${new Date(expiresAt).toISOString()}`,
    `Chain ID: ${SIWS_CHAIN_ID}`,
    `Nonce: ${nonce}`,
  ].join('\n');
}

/** Our own message must still name this wallet and this nonce, and not have expired. */
export function checkSiwsMessage(message, { address, nonce, now }) {
  const lines = message.split('\n');
  const field = (name) => lines.find((l) => l.startsWith(`${name}: `))?.slice(name.length + 2);
  if (lines[1] !== address || field('Nonce') !== nonce) throw stepError('MIS');
  if (!(Date.parse(field('Expiration Time') ?? '') > now)) throw stepError('EXP');
}

/**
 * Checks an ed25519 signature in this browser: true, false, or null when the browser's
 * WebCrypto has no Ed25519. A true result convinces this device only, nobody else.
 */
export async function verifySignature(address, message, signature) {
  let key;
  try {
    key = await crypto.subtle.importKey('raw', base58Decode(address), { name: 'Ed25519' }, false, ['verify']);
  } catch (e) {
    return !crypto?.subtle || e?.name === 'NotSupportedError' ? null : false;
  }
  try { return await crypto.subtle.verify({ name: 'Ed25519' }, key, signature, new TextEncoder().encode(message)); }
  catch (e) { return e?.name === 'NotSupportedError' ? null : false; }
}

/** 'local' or 'unverified' for a signature; throws when it is plainly wrong. */
export async function judgeSignature(address, message, signature) {
  const ok = signature?.length === 64 ? await verifySignature(address, message, signature) : false;
  if (ok === false) throw new PhantomError("That signature doesn't match the wallet. Nothing was saved.");
  return ok ? 'local' : 'unverified';
}

export async function connect(provider) {
  const res = await provider.connect();
  const address = (res?.publicKey || provider.publicKey)?.toString();
  if (!address) throw new PhantomError('Phantom gave no wallet address. Unlock it and try again.');
  return address;
}

/** Sign-in through the injected wallet with no server: connect, sign the message, check it here. */
export async function signInInjected(provider, loc = location) {
  try {
    const address = await connect(provider);
    const now = Date.now(), nonce = newNonce();
    const message = buildSiwsMessage({ host: loc.host, uri: loc.origin, address, nonce, issuedAt: now, expiresAt: now + FLOW_TTL_MS });
    const res = await provider.signMessage(new TextEncoder().encode(message), 'utf8');
    const signature = new Uint8Array(res?.signature || res || []);
    return { address, verified: await judgeSignature(address, message, signature) };
  } catch (e) {
    throw asPhantomError(e);
  }
}
