// The player's display name for online play. Saved in the browser; a later profile screen
// can set it with setDisplayName().
const KEY = 'bvs.profile.name';
const VALID = /^[A-Za-z0-9_]{3,16}$/;

export const isValidName = (n) => typeof n === 'string' && VALID.test(n);

/** A name from anywhere untrusted: itself if valid, otherwise the fallback. */
export const cleanName = (n, fallback = 'PLAYER') => (isValidName(n) ? n : fallback);

let session = null; // ?name=Foo, or a default that couldn't be saved

export function getDisplayName() {
  // ?name=Foo names this tab only, so two test tabs can differ
  const asked = new URLSearchParams(location.search).get('name');
  if (isValidName(asked)) return asked;
  try {
    const saved = localStorage.getItem(KEY);
    if (isValidName(saved)) return saved;
  } catch { /* storage blocked: fall through to a session name */ }
  session ||= `PLAYER${Math.random().toString(36).slice(2, 6).toUpperCase().padEnd(4, '0')}`;
  setDisplayName(session);
  return session;
}

export function setDisplayName(name) {
  if (!isValidName(name)) return false;
  try { localStorage.setItem(KEY, name); } catch { /* storage blocked */ }
  return true;
}
