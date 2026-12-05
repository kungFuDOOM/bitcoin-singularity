// The OPTIONAL server side (docs/phantom-signin.md). Only ever imported through
// config.js's loadBackend, which is null unless the two build variables are set.
import { createClient } from '@supabase/supabase-js';
import { SIGN_IN_STATEMENT, connect, asPhantomError } from './phantom.js';
import { isAddress } from './base58.js';
import { authError } from './phantomLink.js';
import { getWallet } from './wallet.js';
import { outbox } from './stats.js';

const client = (auth) => createClient(import.meta.env.VITE_BVS_SUPABASE_URL, import.meta.env.VITE_BVS_SUPABASE_ANON_KEY, { auth });
const sb = client({ storageKey: 'bvs.auth', persistSession: true, autoRefreshToken: true, detectSessionInUrl: false });

/** For the phone sign-in: the relay (works without a session) and this device's own auth. */
export const relay = sb;
export const auth = sb.auth;

/**
 * The throwaway client Safari uses to finish a home-screen sign-in: memory only, never refreshes (that would rotate the token
 * handed to the app), never reads the URL, never touches 'bvs.auth'. It is never signed out (that would revoke the session).
 */
export function ephemeralAuth() {
  const mem = new Map();
  return client({
    persistSession: false, autoRefreshToken: false, detectSessionInUrl: false, storageKey: 'bvs.phantom.ephemeral',
    storage: { getItem: (k) => mem.get(k) ?? null, setItem: (k, v) => { mem.set(k, v); }, removeItem: (k) => { mem.delete(k); } },
  }).auth;
}

/** The wallet record for a session this device now holds. */
export async function walletOf(session, expected) {
  const address = addressOf(session.user) || expected || addressOf((await sb.auth.getUser()).data.user);
  if (!address) throw new Error('no wallet on this account');
  return { address, verified: 'server', backend: true };
}

/** The Solana address a Supabase user signed in with, or null. */
function addressOf(user) {
  for (const r of [...(user?.identities ?? []).map((i) => i.identity_data), user?.user_metadata]) {
    const direct = r?.custom_claims?.address ?? r?.address;
    if (isAddress(direct)) return direct;
    const m = /^web3:solana:(.+)$/.exec(r?.sub ?? r?.provider_id ?? '');
    if (m && isAddress(m[1])) return m[1];
  }
  return null;
}

async function signIn(credentials, expected) {
  const { data, error } = await sb.auth.signInWithWeb3({ chain: 'solana', ...credentials });
  if (error) throw error;
  const address = addressOf(data.user) || expected;
  return { address, verified: 'server', backend: true };
}

/** Injected wallet: supabase-js asks it to sign, and Supabase verifies. */
export async function signInWithWallet(provider) {
  try {
    const address = await connect(provider);
    return await signIn({ statement: SIGN_IN_STATEMENT, wallet: provider }, address);
  } catch (e) { throw asPhantomError(e); }
}

/** Deeplink path: we already hold the signed message. */
export async function signInWithMessage({ address, message, signature }) {
  try { return await signIn({ message, signature }, address); } catch (e) { throw authError('W3', e); }
}

export const signOut = () => sb.auth.signOut({ scope: 'local' });

async function rpc(fn, args) {
  const { data, error } = await sb.rpc(fn, args);
  if (error) throw new Error(error.message);
  return data;
}

/** The account's claimed name, or null. */
export const myName = async () => (await rpc('bvs_my_profile'))?.username ?? null;
/** Claims a name. Throws with 'username:<code>' when the server refuses it. */
export const setName = (name) => rpc('bvs_set_name', { p_name: name });

/** Account totals as { solo, coop }, or null without a session. */
export async function myStats() {
  const { data: { session } } = await sb.auth.getSession();
  if (!session) return null;
  const { data, error } = await sb.from('bvs_player_stats').select('mode, games, kills, waves_cleared').eq('user_id', session.user.id);
  if (error) return null;
  const out = { solo: { games: 0, kills: 0, waves: 0 }, coop: { games: 0, kills: 0, waves: 0 } };
  for (const r of data) if (out[r.mode]) out[r.mode] = { games: r.games, kills: r.kills, waves: r.waves_cleared };
  return out;
}

let flushing = null;
/** Sends the signed-in wallet's waiting games, one at a time; what can't go now waits. */
export function flushGames() {
  return (flushing ||= (async () => {
    const { data: { session } } = await sb.auth.getSession();
    const address = getWallet()?.address;
    if (!session || !address || addressOf(session.user) !== address) return;
    for (;;) {
      const list = outbox.all();
      const i = list.findIndex((g) => g.address === address);
      if (i < 0) return;
      const [g] = list.splice(i, 1);
      outbox.save(list);
      try {
        await rpc('bvs_record_game', { p_mode: g.mode, p_kills: g.kills, p_waves: g.waves });
      } catch (e) {
        if (/stats:invalid/.test(e.message)) continue; // the server will never take it
        outbox.save([g, ...outbox.all()]);
        return;
      }
    }
  })().finally(() => { flushing = null; }));
}
