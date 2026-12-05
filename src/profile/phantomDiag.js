// Step-specific failure text and the small on-screen diagnostic code for the Phantom phone sign-in. Pure: no DOM.
// A code names the step and reason, never anything private: no ids, keys, addresses, nonces or tokens, and no raw server text.
//
//   BVS-<step>[-<http status>-<reason>] · <app|safari|tab> · <standalone signal> · b<build>      e.g. BVS-W3-400-CHAIN · app · sa:nav · b1a2b3c
//
// Safari reports a failure to the waiting app as a number in the relay (it must match ^-?[0-9]{1,6}$); relayCodeOf and
// keyFromRelay map it both ways. Ported from PokeJam's phantomDiag.ts. See docs/phantom-signin.md for the table.

/** Why the Supabase auth call failed, as a short token. The order is part of the relay numbers: only append. */
export const AUTH_REASONS = ['OTHER', 'CHAIN', 'URI', 'DOMAIN', 'EXPIRED', 'SIG', 'RATE', 'NET', 'SRV', 'DISABLED'];

/** Fixed step keys. W3-/RF- keys carry an HTTP status and a reason on top (see authKey). */
const FIXED = {
  'CN-READ': { msg: "Phantom's connect answer couldn't be read. Try again.", relay: 100 },
  'CN-PH': { msg: "Phantom couldn't finish connecting. Try again.", relay: 101 },
  'SG-READ': { msg: "Phantom's signature answer couldn't be read. Try again.", relay: 110 },
  'SG-PH': { msg: "Phantom couldn't finish signing. Try again.", relay: 111 },
  EXP: { msg: 'This sign-in expired. Try again.', relay: 120 },
  MIS: { msg: "That sign-in didn't match. Try again.", relay: 130 },
  STATE: { msg: "This sign-in couldn't be continued. Start it again.", relay: 131 },
  CXL: { msg: 'Cancelled in Phantom.', relay: 4001 },
  'PH-UNK': { msg: "Phantom couldn't finish that. Try again.", relay: 1 },
  // the last four happen on one page and can't be reported through the relay
  'HO-PUT': { msg: "Couldn't hand the sign-in back to the app. Go back to the game and try again.", relay: null },
  'HO-PASS': { msg: "Couldn't pass Phantom's answer back to the game. Go back to it and try again.", relay: null },
  'HB-READ': { msg: "The app couldn't read the handed-back sign-in. Try again.", relay: null },
  UNK: { msg: "Couldn't sign in with Phantom. Try again.", relay: null },
};

const AUTH_RE = /^(W3|RF)-(\d{1,3})-([A-Z]+)$/;
const clampStatus = (s) => Math.max(0, Math.min(999, Math.trunc(s) || 0));

export const authKey = (step, status, reason) => `${step}-${clampStatus(status)}-${reason}`;

/** Maps a Supabase auth error (or anything thrown by the call) to an HTTP status and a short reason. */
export function classifyAuthError(err) {
  const e = err && typeof err === 'object' ? err : {};
  const status = Number.isFinite(e.status) ? clampStatus(e.status) : 0;
  const text = `${typeof e.code === 'string' ? e.code : ''} ${typeof e.message === 'string' ? e.message : ''}`.toLowerCase();
  const name = typeof e.name === 'string' ? e.name.toLowerCase() : '';
  let reason = 'OTHER';
  if (status === 429 || /rate.?limit/.test(text)) reason = 'RATE';
  else if (status === 0 || /fetch/.test(name) || /failed to fetch|networkerror|load failed/.test(text)) reason = 'NET';
  else if (/chain id/.test(text)) reason = 'CHAIN';
  else if (/domain/.test(text)) reason = 'DOMAIN';
  else if (/\buri\b|redirect/.test(text)) reason = 'URI';
  else if (/expir|not before|issued at|too old|in the future/.test(text)) reason = 'EXPIRED';
  else if (/signature|verif/.test(text)) reason = 'SIG';
  else if (/disabled|not enabled/.test(text)) reason = 'DISABLED';
  else if (status >= 500) reason = 'SRV';
  return { status, reason };
}

export const isKnownKey = (k) => Object.hasOwn(FIXED, k) || AUTH_RE.test(k);

/** The plain-words message for a step key. */
export function diagMessage(key) {
  const m = AUTH_RE.exec(key);
  if (m) return m[1] === 'W3' ? 'Signing in was refused by the server. Try again.' : "The app couldn't use the handed-back sign-in. Try again.";
  return (Object.hasOwn(FIXED, key) ? FIXED[key] : FIXED.UNK).msg;
}

/** Server-refused sign-ins in Safari: 20000 + reason index * 1000 + HTTP status (0 = no answer). */
const W3_BASE = 20000;

/** The number Safari leaves in the relay for a failure. Unreportable steps fall back to 1. */
export function relayCodeOf(key) {
  const m = AUTH_RE.exec(key);
  if (m && m[1] === 'W3') return String(W3_BASE + Math.max(0, AUTH_REASONS.indexOf(m[3])) * 1000 + Number(m[2]));
  return String((Object.hasOwn(FIXED, key) ? FIXED[key].relay : null) ?? 1);
}

/** The step key for a relay (or Phantom) error code. Unknown codes are PH-UNK. */
export function keyFromRelay(code) {
  if (!/^-?[0-9]{1,6}$/.test(code)) return 'PH-UNK';
  const n = Number(code);
  if (n >= W3_BASE && n < W3_BASE + AUTH_REASONS.length * 1000) {
    const off = n - W3_BASE;
    return authKey('W3', off % 1000, AUTH_REASONS[Math.floor(off / 1000)]);
  }
  return Object.keys(FIXED).find((k) => FIXED[k].relay === n) ?? 'PH-UNK';
}

/** Short, printable build id: only [A-Za-z0-9._-], at most 7 characters. */
export function shortBuild(raw) {
  const s = typeof raw === 'string' ? raw.replace(/[^A-Za-z0-9._-]/g, '').slice(0, 7) : '';
  return s && s !== 'unknown' ? s : 'dev';
}

/** ctx: 'app' (home-screen app), 'safari' (finishing or passing on) or 'tab'. */
export const formatDiag = ({ key, ctx, standalone, build }) =>
  `BVS-${isKnownKey(key) ? key : 'UNK'} · ${ctx} · sa:${standalone ?? 'no'} · b${shortBuild(build)}`;
