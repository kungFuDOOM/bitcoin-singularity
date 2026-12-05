// The player's display name for online play. A name picked on the PROFILE screen
// (src/profile/) is saved in this browser; without one a guest default is made up once
// and kept. Names from anywhere, including other players, must pass the username rules.
import { checkUsername } from '../profile/username.js';

const KEY = 'bvs.profile.name';
const GUEST_KEY = 'bvs.profile.guest';
const DEFAULT = /^PLAYER[A-Z0-9]{4}$/;

const checked = new Map(); // snapshots repeat the same few names 20 times a second
export function isValidName(n) {
  if (typeof n !== 'string' || n.length > 16) return false;
  let ok = checked.get(n);
  if (ok === undefined) {
    if (checked.size >= 200) checked.clear();
    checked.set(n, (ok = checkUsername(n) === null));
  }
  return ok;
}

/** A name from anywhere untrusted: itself if the rules allow it, otherwise the fallback. */
export const cleanName = (n, fallback = 'PLAYER') => (isValidName(n) || isDefault(n) ? n : fallback);

// made-up defaults are always acceptable ("PLAYER2269" would otherwise read as the reserved "player")
const isDefault = (n) => typeof n === 'string' && DEFAULT.test(n) && (checkUsername(n) ?? 'reserved') === 'reserved';

const read = (key) => { try { return localStorage.getItem(key); } catch { return null; } };
const write = (key, v) => { try { localStorage.setItem(key, v); return true; } catch { return false; } };

/** The name the player picked, or null while they are still on a guest default. */
export function getChosenName() {
  const saved = read(KEY);
  return isValidName(saved) && !DEFAULT.test(saved) ? saved : null;
}

let session = null; // a default that couldn't be saved

function guestName() {
  // (earlier builds saved the default under the name key)
  for (const n of [read(GUEST_KEY), read(KEY), session]) if (isDefault(n)) return n;
  do session = `PLAYER${Math.random().toString(36).slice(2, 6).toUpperCase().padEnd(4, '0')}`;
  while (!isDefault(session));
  write(GUEST_KEY, session);
  return session;
}

export function getDisplayName() {
  // ?name=Foo names this tab only, so two test tabs can differ
  const asked = new URLSearchParams(location.search).get('name');
  if (isValidName(asked)) return asked;
  return getChosenName() || guestName();
}

/** Saves a picked name on this device. False if the rules refuse it or storage is blocked. */
export function setDisplayName(name) {
  return isValidName(name) && write(KEY, name);
}

/** Drops the picked name, back to the guest default. */
export function clearDisplayName() {
  try { localStorage.removeItem(KEY); } catch { /* storage blocked */ }
}
