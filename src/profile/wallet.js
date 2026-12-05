// The signed-in wallet, as remembered on this device: { address, signedAt, verified, backend }.
//
// BE HONEST ABOUT WHAT THIS IS: without the optional backend, signing in proves to THIS BROWSER
// ONLY that whoever tapped it controls the wallet. Nothing else can check this record, and anyone
// with access to the browser's storage can edit it. Never grant anything of value because of it.
// verified: 'local' (ed25519 signature checked here), 'server' (Supabase checked it),
// or 'unverified' (this browser has no WebCrypto Ed25519).
import { isAddress } from './base58.js';

const KEY = 'bvs.profile.wallet';

export function getWallet() {
  try {
    const w = JSON.parse(localStorage.getItem(KEY));
    return w && isAddress(w.address) ? w : null;
  } catch { return null; }
}

export function saveWallet({ address, verified, backend = false }) {
  const w = { address, signedAt: new Date().toISOString(), verified, backend };
  try { localStorage.setItem(KEY, JSON.stringify(w)); } catch { return null; }
  return w;
}

export function clearWallet() {
  try { localStorage.removeItem(KEY); } catch { /* storage blocked */ }
}

export const shortAddress = (a) => `${a.slice(0, 4)}…${a.slice(-4)}`;
