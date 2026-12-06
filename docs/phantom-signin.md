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
| `src/profile/phantom.js` | Injected wallet, the Sign in with Solana message, standalone detection, local ed25519 check. |
| `src/profile/phantomLink.js`, `nacl.js`, `base58.js` | Phone sign-in through Phantom's deeplinks: links, encryption, callbacks, expiry, relay calls. No DOM. |
| `src/profile/phantomHandoff.js` | The home-screen app path: the app's handoff, Safari finishing alone, the sealed refresh token. No DOM. |
| `src/profile/phantomSheet.js` | The status sheet, the waiting and polling, what the page does on return. |
| `src/profile/phantomDiag.js` | Step-specific messages and the diagnostic code. |
| `public/phantom-return.js`, `src/profile/phantomReturn.js` | Takes the callback out of the address bar before any other script; parameter and storage names. |
| `src/profile/staleBuild.js`, `vite.config.js` | Reloads before a sign-in if a newer build is live. |
| `src/profile/stats.js` | Solo and co-op stats. |
| `src/profile/config.js`, `backend.js` | The Supabase side. |
| `supabase/migrations/20261204_bvs_profiles.sql`, `20261204_bvs_profiles_hardening.sql` | The database (both applied). |
| `supabase/migrations/20261204_bvs_phantom_relay.sql` | The relay for phone sign-ins. **Apply before this ships.** |

## The flows

**Desktop extension or Phantom's in-app browser** (`window.phantom.solana`): connect, then `signMessage` of a Sign in with
Solana message: domain `location.host`, `URI: location.origin`, a random nonce, `Issued At`, an `Expiration Time` 10 minutes
later and `Chain ID: solana:mainnet` (Supabase accepts only `solana:(main|dev|test|local)net` or no line at all).

**Phones without an injected wallet, in a browser (Safari, Chrome):**

1. The tap on **Sign in with Phantom** makes a one-time x25519 key and id, saves them in `localStorage`
   (`bvs.phantom.pending`, 10 minutes) and follows `phantom.com/ul/v1/connect`.
2. Phantom returns to `origin + pathname` with `?bvs_phantom=<id>` and an encrypted `{public_key, session}`.
   `public/phantom-return.js` removes the parameters from the address bar at once. The page builds the message and shows
   **Sign in Phantom**. A second tap is required.
3. That follows `phantom.com/ul/v1/signMessage`; the page comes back with an encrypted signature, checks wallet, nonce and
   expiry, and signs in with Supabase (a build without a backend only checks the signature itself). The trip state is wiped
   on success, failure, cancel or expiry, so a callback can't be applied twice.

If Phantom returns to a *different* browser (one without the key), that page leaves the still-encrypted answer in the relay,
shows a check code and says to go back. The page that started polls and carries on. This needs the backend.

## The home-screen app (iPhone): Safari finishes, the app collects

Ported from PokeJam. Phantom's redirect opens Safari, which has separate storage, so Safari does the whole sign-in and the
app only collects the result.

1. **App, on the tap.** Makes a fresh *dapp* x25519 key for Phantom, a separate *handoff* x25519 key and a random handoff id.
   It keeps only `{id, handoff secret, returnTo, expiresAt}` in `localStorage` (`bvs.phantom.handoff`, 10 minutes), so an iOS
   reload loses nothing. The connect `redirect_link` carries `bvs_phantom` (trip id), `bvs_h` (handoff id), `bvs_hk` (handoff
   **public** key) and `bvs_ds` (the dapp secret for this trip only). The app shows "Approve in Phantom. It finishes in
   Safari, then come back here." with a 4-character check code, and polls the relay every 2.5 s and on
   `visibilitychange`, `pageshow` and `focus`.
2. **Safari lands.** The parameters are stripped first. Safari decrypts the connect answer with `bvs_ds`, keeps the trip in
   its own `localStorage` (`bvs.phantom.landing`, 10 minutes) and shows **Sign in Phantom** and the same check code.
3. **Second trip.** The tap follows `signMessage`; its `redirect_link` repeats the handoff parameters. Safari checks wallet,
   nonce and expiry and calls `signInWithWeb3` on a **throwaway client** (memory storage, `persistSession: false`,
   `autoRefreshToken: false`, `detectSessionInUrl: false`).
4. **Hand-over.** Safari seals `{rt: <refresh token>}` to the handoff public key with a one-use key and a fresh nonce, and puts
   `{k, n, d}` in the relay under the handoff id. It **never signs out**: that would revoke the session the app is about to
   use. It says "Signed in — go back to Bitcoin vs The Singularity on your home screen."
5. **App restores.** It takes the row (deleted by the read), wipes its handoff, opens the box, calls
   `supabase.auth.refreshSession` (one restore at a time), saves the wallet as server-verified, loads the account name and
   stats and reopens the profile.

Cancel, failure and expiry wipe both sides. If Safari fails or the player cancels there, it leaves an error code in the relay
so the app stops waiting.

**Honest note about iOS:** Phantom's return link **always opens Safari**, never the home-screen app, and nothing here can
change that. The player has to switch back to the home-screen app **by hand**; it picks the sign-in up within a few seconds.

## The relay and security

- `bvs_phantom_relay` holds ciphertext or a numeric code only; the SQL refuses anything else. Rows expire after 5 minutes,
  are deleted when read (an expired one is ignored, and purged by the next relay call), the first write wins, and clients can
  only call `bvs_relay_put` and `bvs_relay_take`. Caps: 4 KB a row, 20 live rows per client (an md5 of the IP, gone with the
  row), 5,000 overall.
- The handoff secret never leaves the app, and the refresh token never travels in the clear.
- The dapp secret is never sent to the relay, but it is part of the address Phantom opens, so the web host (GitHub Pages)
  receives it along with that trip's encrypted answer. It only decrypts that one trip and can sign nothing.
- **Residual risk (phishing):** someone who builds a link with *their own* handoff key and gets a player to approve it in
  Phantom would receive that player's session. The check code is the mitigation: a player who didn't just start a sign-in in
  their home-screen app has no matching code. Keep it on both screens.
- Phantom's `errorMessage` is dropped, never shown.

## Diagnostic codes

A failure shows a plain sentence and a small code:

    BVS-<step>[-<HTTP status>-<reason>] · <app|safari|tab> · sa:<nav|standalone|minimal-ui|no> · b<build>

| Step | Meaning |
| --- | --- |
| `CN-READ`, `CN-PH` | Phantom's connect answer couldn't be read, or Phantom reported an error |
| `SG-READ`, `SG-PH` | The same for signing |
| `EXP`, `MIS`, `STATE` | Expired; wallet or nonce mismatch; saved state or return link unusable |
| `CXL`, `PH-UNK` | Cancelled in Phantom; unknown error |
| `W3-…` | Supabase refused the sign-in |
| `RF-…` | The app couldn't use the handed-back token |
| `HO-PUT`, `HO-PASS`, `HB-READ`, `UNK` | Safari couldn't write the relay; couldn't pass an answer on; the app couldn't open the box; unexpected |

Reasons: `CHAIN`, `URI`, `DOMAIN`, `EXPIRED`, `SIG`, `RATE`, `NET`, `SRV`, `DISABLED`, `OTHER`. A code never contains keys,
ids, addresses, tokens or server text.

## Stale bundle guard

An iOS home-screen app can resume old JavaScript from memory. The build writes `build-id.txt`. While the sign-in button is
on screen from the title (never in a mission or a room, never with a sign-in under way), a differing id reloads the page once
and reopens the profile. Network trouble is ignored. `npm run dev` never reloads.

## Phone test steps (iPhone, home-screen app)

Nothing here has been run against the real Phantom app. After applying the relay migration and deploying:

1. Home-screen app: PROFILE, **Sign in with Phantom**. Phantom opens; the app shows the waiting text and a check code.
2. Approve. Safari shows **Sign in Phantom** and the **same code**, with no `bvs_` parameters in the address bar.
3. Tap it and approve. Safari says to go back to the home-screen app.
4. Switch back by hand: signed in within a few seconds.
5. Repeat, force-quitting the app between steps 1 and 4; and once tapping Cancel in Phantom.

## Game records and the admin page

`supabase/migrations/20261205_bvs_p2e_games.sql` (**run by hand, after `20261205_bvs_waves_cap.sql`**; run it again if an
older migration that creates `bvs_record_game` is ever re-run) adds a server session per mission (`bvs_start_game`), a record
of every finished game with anti-cheat flags, and a weekly summary. The thresholds and their derivation are in the file.
Flags never reject a game, and a verified game is still only the browser's word.

`admin.html` is a read-only page for the owner. Sign in there, copy the user id it shows, and add it by hand:
`insert into public.bvs_admins (user_id) values ('…');`. `npm run dev` serves made-up data at `admin.html?mock=out`,
`?mock=nonadmin` and `?mock=admin`; production builds don't contain it.

## What "signed in" means without the backend

In a build without the two variables, the signature is checked in the player's own browser with WebCrypto Ed25519 and `{address, signedAt, verified}` is saved in
`localStorage` (`bvs.profile.wallet`). Where a browser has no Ed25519, it is saved as `unverified`. A wrong signature is
refused. This proves ownership **to this device only**. Anyone can edit their own storage, and in co-op the wallet badge is
the other player's unproven claim (only a yes/no flag is sent, never the address). Never give anything of value for it.

Names are unique only with the backend. Without it, two players can pick the same name.

## The backend

- **Applied:** the two profile migrations. **Still to apply:** `20261204_bvs_phantom_relay.sql`. Migrations are run by hand,
  not by the build. Without the relay, home-screen sign-in cannot finish.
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
- **Waves cleared** are numbered waves (1-10) completed while the player was in the game, downed or not. The core fight is not
  a wave in the game's model (clearing wave 10 starts it), so a victory is 10. Best wave shows `CORE` if it was reached.

With the backend on, each finished game of a signed-in player is also sent to `bvs_record_game(mode, kills, waves)` and the
profile shows the account totals. Caps: 500 kills and 6 waves a game, one record per 10 seconds, 200 a day. Games that can't
be sent (page closing, offline, rate limit) wait in `bvs.profile.outbox` for the next load or game. A record refused as
`stats:invalid` is dropped, except a game of more than 6 waves (the server's cap predates the ten-wave game): that one is
offered up to three times, a day apart, and then dropped, so account totals miss it unless the cap is raised first. Nothing
about this is shown to the player.

**These stats are not cheat-proof.** The browser reports them (and a co-op guest relays what the host's browser says). The
caps only stop nonsense. Trustworthy stats or leaderboards would need a server that runs or verifies the match.

## Checks

`node tools/test_username.mjs` covers the name rules, that the SQL word lists match `nameFilterData.json`, the NaCl port and
the signature check. `node tools/test_phantom_home.mjs` covers the phone sign-in (no network), and
`tools/test_phantom_relay.mjs` runs the relay SQL in PGlite (not a dependency; see the top of the file). After editing the lists run `node tools/gen_name_filter_sql.mjs` (and re-apply the migration).
Word lists: obscenity (MIT), derived from cuss (MIT), via PokeJam.

Still untested: signing in with a real Phantom app or extension against the live project.
