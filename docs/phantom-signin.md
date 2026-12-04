# Profile, Sign in with Phantom and player stats

Modelled on PokeJam's Phantom sign-in. **No transaction, no payment, no private keys**: the wallet only signs this login
message, with the statement:

> Sign in to Bitcoin vs The Singularity. This only proves you own this wallet. It does not move funds or cost anything.

The backend is **on in the production build**: `.env.production` points it at the shared Supabase project
`ksvfgxodbwfntqnahukn`, where this game uses only `bvs_*` tables and functions. Builds without the two variables
(such as `npm run dev`) have no backend.

## Files

| File | What it does |
| --- | --- |
| `src/profile/screen.js`, `profile.css` | The PROFILE screen (loaded when first opened). |
| `src/profile/username.js`, `nameFilterData.json` | Name rules and word lists. |
| `src/net/profileName.js` | The saved name and the guest default; `cleanName` for names from other players. |
| `src/profile/wallet.js` | The signed-in wallet as remembered on this device. |
| `src/profile/phantom.js` | Injected wallet, the Sign in with Solana message, local ed25519 check. |
| `src/profile/phantomLink.js`, `phantomReturn.js`, `nacl.js`, `base58.js` | Phone sign-in through Phantom's deeplinks. |
| `src/profile/stats.js` | Solo and co-op stats. |
| `src/profile/config.js`, `backend.js` | The Supabase side. |
| `supabase/migrations/20261204_bvs_profiles.sql`, `20261204_bvs_profiles_hardening.sql` | The database (both applied). |

## The flows

**Desktop extension or Phantom's in-app browser** (`window.phantom.solana`): connect, then `signMessage` of a Sign in with
Solana message: domain `location.host`, `URI: location.origin`, a random nonce, `Issued At`, an `Expiration Time` 10 minutes
later and `Chain ID: solana:mainnet` (Supabase accepts only `solana:(main|dev|test|local)net` or no line at all).

**Phones without an injected wallet:**

1. The tap on **Sign in with Phantom** makes a one-time x25519 key and id, saves them in `localStorage`
   (`bvs.phantom.pending`, 10 minutes) and follows `phantom.com/ul/v1/connect`.
2. Phantom returns to `origin + pathname` with `?bvs_phantom=<id>` and an encrypted `{public_key, session}`. The page removes
   the parameters from the address bar at once, builds the message and shows **Sign in Phantom**. A second tap is required.
3. That follows `phantom.com/ul/v1/signMessage`; the page comes back with an encrypted signature, checks wallet, nonce and
   expiry, and the signature. The trip state is wiped on success, failure or expiry, so a callback can't be replayed.

The return must land in the same browser that started. If Phantom returns somewhere else, the player is told to try again.

**iPhone home-screen app:** Phantom's redirect opens Safari, which has separate storage. PokeJam bridges that with a server
relay; BVS has none, so the screen says "Open playbvs.xyz in Safari to sign in with Phantom". A sign-in done in
Safari does not carry over to the home-screen app. (This is so with the backend on too.)

## What "signed in" means without the backend

In a build without the two variables, the signature is checked in the player's own browser with WebCrypto Ed25519 and `{address, signedAt, verified}` is saved in
`localStorage` (`bvs.profile.wallet`). Where a browser has no Ed25519, it is saved as `unverified`. A wrong signature is
refused. This proves ownership **to this device only**. Anyone can edit their own storage, and in co-op the wallet badge is
the other player's unproven claim (only a yes/no flag is sent, never the address). Never give anything of value for it.

Names are unique only with the backend. Without it, two players can pick the same name.

## The backend

- **Applied:** both migration files above. They are run by hand, not by the build.
- **One manual step remains:** in
  [Auth > URL Configuration](https://supabase.com/dashboard/project/ksvfgxodbwfntqnahukn/auth/url-configuration),
  add `https://playbvs.xyz` and `https://playbvs.xyz/**` to **Redirect URLs**. The project is shared: don't remove
  existing entries or change the Site URL.
- **Build variables:** `VITE_BVS_SUPABASE_URL` and `VITE_BVS_SUPABASE_ANON_KEY`, committed in `.env.production`.
  These are public client values; **never** put the service-role key there. supabase-js is a separate file, fetched
  only when a signed-in player needs it (or someone signs in).

With the backend on:

- Sign-in uses `supabase.auth.signInWithWeb3({ chain: 'solana', statement, wallet })`, or `{ message, signature }` after the
  phone deeplinks. Supabase verifies the signature.
- A signed-in player's name is claimed with the `bvs_set_name` RPC: unique ignoring case, same filter, first pick free, then
  one change per 30 days (changing only capitals is free). Guests keep device-only names.
- Players who signed in on a build without the backend must sign out and in again to use it.
- Co-op names still come from each browser over peer-to-peer, so a modified client can show any name the filter allows,
  including someone else's claimed one.

## Player stats

Kept per owner (`guest`, or the signed-in wallet) in `localStorage` (`bvs.profile.stats`), separately for **Solo** and
**Co-op**: games, kills, waves cleared, best wave.

- **A game** is one mission that began (deployed, first countdown running) and ended: down, Bitcoin cracked, victory,
  abandon, restart, leaving an online game, or closing the page (`pagehide`). Counted once, at the end. A browser killed
  without `pagehide` loses that game.
- **Co-op** if another human was in it at any time; a host alone in a room is playing Solo.
- **Kills** are the player's own. AI teammates' kills count for nobody. The host counts each guest's kills and sends that
  guest their own in the snapshots.
- **Waves cleared** are numbered waves (1-5) completed while the player was in the game, downed or not. The core fight is not
  a wave in the game's model (clearing wave 5 starts it), so a victory is 5. Best wave shows `CORE` if it was reached.

With the backend on, each finished game of a signed-in player is also sent to `bvs_record_game(mode, kills, waves)` and the
profile shows the account totals. Caps: 500 kills and 6 waves a game, one record per 10 seconds, 200 a day. Games that can't
be sent (page closing, offline, rate limit) wait in `bvs.profile.outbox` for the next load or game.

**These stats are not cheat-proof.** The browser reports them (and a co-op guest relays what the host's browser says). The
caps only stop nonsense. Trustworthy stats or leaderboards would need a server that runs or verifies the match.

## Checks

`node tools/test_username.mjs` covers the name rules, that the SQL word lists match `nameFilterData.json`, the NaCl port and
the signature check. After editing the lists run `node tools/gen_name_filter_sql.mjs` (and re-apply the migration).
Word lists: obscenity (MIT), derived from cuss (MIT), via PokeJam.

Still untested: signing in with a real Phantom app or extension against the live project.
