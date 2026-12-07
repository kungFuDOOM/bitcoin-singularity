# BITCOIN vs THE SINGULARITY

Browser FPS (Three.js + Vite), solo or four-player online co-op. You are a Bitcoin coin mascot. With your squad
(SATOSHI, HODL and LASER EYES) you push north through a ruined city against ten waves of
Singularity machines, then destroy the Singularity Core at the far end. The Singularity is running
quantum: the core is a giant quantum computer trying to crack Bitcoin. Stop it.
(Pure game fiction; nothing here is a claim about real quantum computers.)

## Run

```sh
npm install
npm run dev       # http://localhost:5199
npm run build     # production build in dist/
npm run preview   # serves dist/ on port 5199
```

If port 5199 is busy, Vite picks the next free port and prints it.

## Controls

| Keyboard / mouse | Xbox controller | Touch | Action |
| --- | --- | --- | --- |
| `W A S D` / arrows | Left stick | Left half: floating joystick | Move |
| Mouse | Right stick | Drag on the right side (also while holding FIRE) | Look |
| Left mouse | RT | FIRE | Fire (automatic) |
| Right mouse (hold) | LT (hold) | AIM (toggle) | Aim down sights |
| `Shift` (hold) | Y or L3 (toggle) | Push stick fully forward, or Y (toggle) | Sprint |
| `Space` | A | A | Jump |
| `C` (hold) | B (toggle) | B (toggle) | Crouch; slide if pressed while sprinting |
| `R` | X | X | Reload |
| `Esc` / `P` | Menu | II | Pause / resume |
| `M` | View | ♪ | Mute |
| `Enter` / click | A | Tap | Deploy, resume, restart |

Look sensitivity is a slider in the pause menu (D-pad left/right on a controller) and is saved in
the browser. Touch controls appear automatically on touch devices.

## Play online

Up to four players, on PCs or phones: you and up to three friends, who take over the AI
coins.

1. **Host:** on the title screen, tap or click **PLAY ONLINE (CO-OP)** (press **O**, or **Y** on a
   controller), then **Host a game**. You get an 8-letter room code like `ABCD EFGH`. The room
   card (top left, on the menus) lists who is in and lets you **Kick** a player, **Lock** the
   room, get a **New code** or **Leave**. Deploy as usual once your friends are in.
2. **Friends:** open the same site, press the same button, type the code and press **Join**, then
   wait for the host to deploy. Joining a match already in progress works too.

The first friend plays SATOSHI, the second HODL, the third LASER EYES; the AI keeps driving
any empty slot and takes a slot back if its player leaves.

How it works: the host's browser runs the whole match and sends the guests a snapshot about
20 times a second; guests send back their commands about 30 times a second. A guest's own
movement, look and rifle are predicted locally, everyone else is drawn about 0.1 s in the past
and interpolated, and the host rewinds the machines (up to 0.35 s) when testing a guest's shot.
Players connect directly (WebRTC), using the free public [PeerJS](https://peerjs.com) server
only to find each other. `public/vendor/peerjs.min.js` (MIT) and the rest of the online code
are loaded only when online play is opened.

Good to know:

- Co-op rules: friends have the same health, rifle and regeneration as you. A downed player
  comes back beside a squadmate after 18 seconds or when the wave is cleared; the mission is
  lost only when every human is down at once (or Bitcoin is cracked). Kills and score are
  shared by the squad. Waves are the same size as solo.
- The menu doesn't stop an online fight, for host or guest. If the host leaves, the game ends
  for everyone. A host who switches tabs keeps the match running, but should stay on the game.
- Names come from your profile (below). Without a picked one you get `PLAYER` plus four random
  characters. A host replaces a guest's name that breaks the rules with `PLAYER`.
- Some strict networks (school, office, some mobile carriers or browser policies) block direct
  connections. If joining fails, try another network or a phone hotspot.
- Everyone needs the same version: after an update, refresh the page.
- Players connect directly, so people in your room can see your IP address. Only share codes
  with people you know. The host's browser is trusted to run the match, so it could cheat.
- To use your own matchmaking server, set `PEER_SERVER` in `src/net/net.js`. On a local copy,
  `?peer=127.0.0.1:9000` points at a local [PeerJS server](https://github.com/peers/peerjs-server).

## Profile and Phantom sign-in

**PROFILE** on the title screen (`P`, or **X** on a controller; **CHANGE NAME** in the online
panel) shows who you are playing as, lets you pick a name, sign in with Phantom, and see your
stats for **Solo** and **Co-op** (games, kills, waves cleared, best wave).

- Names are 3-16 letters, digits or `_` with at least one letter; reserved names (including the
  squad's), staff-like and profane ones are refused. The name is saved in this browser.
- **Sign in with Phantom** only signs a login message: no transaction, no payment. It works with
  the browser extension, inside Phantom's browser, and from iPhone Safari or Android Chrome
  through the Phantom app. The iPhone home-screen app can't do it.
- The production build has a Supabase backend on (shared project `ksvfgxodbwfntqnahukn`, `bvs_*`
  tables only): signed-in players get a unique name and account stats. Guests stay on their device.
  The wallet badge in the online lobby is cosmetic and unverified. Dev builds have no backend.
- The migration and its hardening file are applied. One manual step remains: add
  `https://playbvs.xyz` and `https://playbvs.xyz/**` under
  [Auth > URL Configuration > Redirect URLs](https://supabase.com/dashboard/project/ksvfgxodbwfntqnahukn/auth/url-configuration),
  keeping existing entries and the Site URL. Details: [`docs/phantom-signin.md`](docs/phantom-signin.md).

```sh
node tools/test_username.mjs   # name rules, word lists, sign-in crypto
```

## How to play

- Survive waves 1–10, each in a district further along the route: Genesis Row, Ledger West,
  East Block, North Node, Hash Alley, Mempool Yards, Halving Bridge, Cold Storage, Orphan Blocks
  and Core Gate. There are 18 seconds between waves to move up.
- Sentinels (heavy robots) appear from wave 3. A Warden (an oversized gold Sentinel) leads waves
  5 and 9.
- The core's shield drops after wave 10. Shoot the core until it dies.
- Headshots do over double damage.
- Health regenerates after a few seconds without being hit. Clearing a wave restores health
  and tops up reserve ammo. Robots sometimes drop orange ammo boxes.
- Downed teammates return after 18 seconds, or when the wave ends.
- **Quantum decryption** climbs all match, faster with more machines alive. Kills, cleared waves
  and core damage push it back. At 100% you lose: BITCOIN CRACKED. Tuning is in `DECRYPT`
  (`src/game/game.js`).
- **Quantum Overcharge:** about 12% of kills drop a qubit, and one is guaranteed at wave 3. Only
  you can pick it up: 10 seconds of extra damage and fire rate. Tuning is in `OVERCHARGE`
  (`src/entities/quantum.js`).
- **Phase Drones** (from wave 3) teleport 3–6 m and fire decryption beams.

## Music

A procedural cinematic score in D minor, synthesised with Web Audio (no audio files). It starts
on the first click, key, tap or controller button (browsers require one).

| When | What plays |
| --- | --- |
| Title | 80 BPM: drone, low strings, a distant drum heartbeat, a hint of choir |
| Waves 1–2 | 96 BPM: taiko on the beat, low string ostinato in 8ths, sub pulse |
| Waves 3–4 | 96 BPM: 16th ostinato, tom fills, shaker, low brass stabs |
| Waves 5–6 | 100 BPM: horn theme, choir, snare on 2 and 4, quantum blips |
| Waves 7–8 | 104 BPM: high strings and runs, brass harmony, anvil, bigger drums and choir |
| Waves 9–10 | 108 BPM: double-time ostinato, rising tension sweeps |
| Core | 120 BPM: full climax, theme in octaves with choir, 16-bar loop lifting to F major |
| Victory | D major fanfare, timpani roll and cymbal swell |
| Death / Bitcoin cracked | Sinking drone, sub boom, string cluster; cracked adds corrupted data |

- Countdowns build with a riser and drum roll, and each wave lands with a boom on the beat.
  Between waves the percussion thins out.
- Pause muffles the music to 25%. Mute (`M`, View, ♪) silences it with the sound effects (like
  them, it is not remembered after a reload). A hidden tab suspends audio.
- Explosions briefly duck the music. On a first visit, clicking the title deploys at once, so
  the title theme is heard after a non-deploy key or button, or after abandoning a mission.

Code: `src/core/music.js` (sequencer and arrangement; `MIX`, `BPM`, `MUSIC_GAIN`),
`src/core/musicBank.js` (instrument synthesis, run in `musicWorker.js`).

```sh
python3 tools/render_music.py    # previews to ../bitcoin-singularity-shots/music/
python3 tools/analyse_music.py   # loudness, peaks, spectrum, clicks, spectrograms
npm run build && python3 tools/test_music.py   # behaviour checks in headless Chrome
```

`npm run build && node tools/perf_views.mjs` prints renderer counters at four points on the route
(Node 22+ and Chrome, no packages).

The tools need Python with playwright and numpy, plus ffmpeg and Chrome.

## Trailer

`trailer/bitcoin-vs-the-singularity-trailer.mp4` is a 64-second 1080p30 trailer made entirely
in-engine: real gameplay footage, the game's own score and sound effects, and titles in the
game's type. The cuts land on the score's drops into waves 1, 3 and 5 and the core, and the
end card hits on the victory fanfare.

`trailer/bitcoin-vs-the-singularity-ten-waves-trailer.mp4` (about 50 seconds) shows off the
10-wave map: a crane shot up the whole route to the core, then the push north through Genesis
Row, Hash Alley, Mempool Yards, the Halving Bridge, Cold Storage and Orphan Blocks, with each
district's name and wave number on screen. A Warden walks out in front of the Core Gate, then
WAVE 10, the shield coming down and CORE DESTROYED. The end card points to playbvs.xyz and
mentions 4-player online co-op.

`trailer/bitcoin-vs-the-singularity-hash-beach-trailer.mp4` (about 55 seconds) is the HASH BEACH
map, "Operation Genesis Block": the landing craft running in, the ramp dropping on WAVE 1, then
the push up the beach through every sector under machine-gun lanes and barrages, a Warden on
Halving Hill, the Core Bunker and the core fight.

`trailer/bitcoin-vs-the-singularity-gameplay-trailer.mp4` is a 30-second cut that is nearly all
first-person play: it opens on a sprint into a Quantum Overcharge cell as WAVE 3 drops, then
East Block, a Sentinel, WAVE 5, Phase Drones, the shield coming down and CORE DESTROYED, with a
short end card. `trailer/bitcoin-vs-the-singularity-survival-trailer.mp4` is a 30-second
first-person cut played like a person plays: the aim reacts late, overshoots and settles, the
trigger works in bursts, and the player sprints, hops, slides, strafes and reloads on the move.
WAVE 5 downs the squad and buries the player in machines down to single-digit health; they
break away down the cross street, grab an Overcharge cell round the corner and turn the
fight around. `trailer/bitcoin-vs-the-singularity-teaser.mp4` is a 30-second re-cut of the
long trailer's footage.

```sh
node tools/trailer/make_trailer.cjs --preview                  # 3 small stills per shot, a few minutes
node tools/trailer/make_trailer.cjs                            # full render, about 50 minutes with 2 workers
node tools/trailer/make_trailer.cjs --cut gameplay --workers 3 # the 30-second gameplay cut, about 25 minutes
node tools/trailer/make_trailer.cjs --cut survival --workers 3 # the 30-second survival cut, about 25 minutes
node tools/trailer/make_trailer.cjs --cut push --workers 4     # the ten-waves cut, about an hour
node tools/trailer/make_trailer.cjs --cut beach --workers 4    # the HASH BEACH cut, about an hour
```

The cuts (score, shot list, district cards, kicker lines, end card) are `CUTS` in `make_trailer.cjs`.

`trailer/social/` holds clips for social media, cut from the trailers' clean footage: five
10–18 second clips (the ten districts, the Warden, destroying the core, the 8 HP escape,
Quantum Overcharge), each as vertical 9:16 for TikTok, Reels and Shorts, and square 1:1 for X
and Instagram. Each has a title band, an end slate with playbvs.xyz, and audio at about
-14 LUFS. `trailer/social/stills/` has 14 clean 1080p screenshots. Rebuild with
`python3 tools/trailer/social/build.py` after full renders of the cuts it uses (clip list in
`tools/trailer/social/clips.json`).

| File | Role |
| --- | --- |
| `tools/trailer/make_trailer.cjs` | Runs everything: score, capture, effects, titles, ffmpeg edit. `--shots a,b` re-captures some shots, `--skip-capture` re-edits, `--work`/`--out` set paths |
| `tools/trailer/director.js` | The shots: staging, cinematic cameras, first-person aim (a precise bot, and a human-like one with reaction time, overshoot, tremor and bursts), real damage down to a health floor, sound-effect log. Puts timers and CSS animations on a virtual clock so the HUD plays at true speed |
| `tools/trailer/music.html` | Renders the trailer's score with `Music.renderOffline`, reports when each drop lands, and replays the logged effects through `Audio` |
| `tools/trailer/overlay.html` | Captions, kicker titles, flashes and the end card, drawn per frame |

It needs Node with Playwright, Chromium and ffmpeg. Frames are captured one at a time
through software WebGL, so render time does not affect the footage.

## Debug hooks

| URL | Effect |
| --- | --- |
| `?host=1` | Open an online room at once |
| `?join=ABCDEFGH` | Join that room at once |
| `?name=Foo` | Display name for this tab |
| `?autostart=1` | Skip the title; no pointer lock needed |
| `?touch=1` | Force the touch controls on |
| `?shot=title` | Title screen |
| `?shot=combat` | Posed wave 3 firefight (god mode) |
| `?shot=core` | Final core assault (god mode) |
| `?shot=quantum` | Phase Drone mid-jump, Overcharge pickup and active Overcharge (god mode) |
| `?shot=squad` | Teammates posed facing the camera |
| `?shot=robot` | Grunt and Sentinel close-up |
| `?shot=overview` | Labelled top-down view of the whole map |

`window.__game` exposes `state`, `phase`, `player`, `teammates`, `enemies`, `core`, `wave`
(11 = core phase), `kills`, `score`, `snapshot()`, `skipToWave(n)` (1–10, or 11 for the core),
`districts`, `teleport(wave or name)`, `overview(bool)`, `perf()`, `setView(yawDeg, pitchDeg)`
`godMode(bool)`, `corpses`, `input` (`state`, `move`, `look`, `fire`, `scheme`, `lastDevice`,
`gamepad`), `music` (`level`, `muted`, `paused`, `sting`, `ctx.state`, gains), `overcharge(on)`, `decryption`, `setDecryption(pct)`, `pickups`, `ghosts`
`net` (`role`, `code`, `peers`, `lastSnapshotAge`)
and `tick(dt, n)`, which steps the simulation without rendering.

## Layout

```
src/core/       input (keyboard, mouse, touch, gamepad), settings, procedural audio and music, helpers
src/world/      map, sky, collision, pathfinding
src/entities/   actor base, player, teammate and enemy AI, core, character models
src/render/     procedural textures, geometry merging, effects, viewmodel, post-processing
src/game/       waves, combat, pickups, debug hooks
src/ui/         HUD, button prompts and styles
src/profile/    name rules, profile screen, Phantom sign-in, player stats (see docs/phantom-signin.md)
supabase/       optional database for names and stats (not applied automatically)
src/net/        online co-op: connection, snapshots, lobby, host and guest sides (loaded on demand)
tools/          prepare_assets.py (rebuilds public/assets from art-source; needs Pillow), music tools,
                trailer/ (in-engine trailer renderer)
```

Co-op: combatants extend `Actor` (id + `serialize()`), players are driven by a plain command
object (`Input.command()`), and damage goes through `Game` methods. `game.player` is always this
screen's player; `game.humans()` adds online guests, who on the host are `RemotePlayer`s sitting
in teammate slots. `game.net` is set only while hosting (`emit()` reports events to guests) and
`game.mirror` only on a guest, whose `Game` is never simulated: `src/net/mirror.js` fills it from
snapshots. A new effect or sound that guests should see or hear needs an event (see
`netstate.js`); bump `PROTOCOL` in `net.js` when the messages or the map change. Still to do:
reconnecting after a drop, host migration and difficulty scaling for more humans.

### Posters

`trailer/posters/` holds the HASH BEACH poster (2:3, 1440×2160; a wide shot over the surf at sunset, a poster-only sky and sea set up in the `poster_epic` shot), a 4:5 social cut and the clean in-engine still behind them. To remake one, render a tall still from a director shot, then lay the text over it:

```
node tools/trailer/poster.cjs poster_epic beach <out dir>           # candidate stills, <shot>-<frame>.png
node tools/trailer/poster_compose.cjs <still.png> poster.png 1440 2160
node tools/trailer/poster_compose.cjs <still.png> poster-4x5.png 1080 1350
```
