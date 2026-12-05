// The names of a phone sign-in's URL parameters and storage keys, and what main.js needs at boot. Kept tiny: it is in the
// main bundle. public/phantom-return.js (a classic script, first in index.html) has already taken Phantom's answer out of
// the address bar and kept it in memory; its list of parameters must match these.
export const APP_URL_PARAMS = { trip: 'bvs_phantom', handoffId: 'bvs_h', handoffPub: 'bvs_hk', dappSecret: 'bvs_ds' };
/** localStorage: a sign-in in a normal browser, the home-screen app's handoff, and Safari's trip between its two visits. */
export const PENDING_KEY = 'bvs.phantom.pending';
export const HANDOFF_KEY = 'bvs.phantom.handoff';
export const LANDING_KEY = 'bvs.phantom.landing';

/** Phantom's callback query string, once, or undefined. It holds a trip's keys, so it doesn't stay on window. */
export function takePhantomReturn() {
  const search = window.__phantomCb;
  window.__phantomCb = undefined;
  return search;
}

/** Whether a phone sign-in is part-way through on this device (the app may have been reloaded while it waited). */
export function phantomWaiting() {
  try { return [PENDING_KEY, HANDOFF_KEY, LANDING_KEY].some((k) => localStorage.getItem(k)); } catch { return false; }
}
