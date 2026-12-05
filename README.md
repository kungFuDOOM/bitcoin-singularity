# BITCOIN vs THE SINGULARITY

Single-player browser FPS (Three.js + Vite). You are a Bitcoin coin mascot. With your squad
(SATOSHI, HODL and LASER EYES) you hold a ruined city against five waves of Singularity
machines, then destroy the Singularity Core in the central plaza. The Singularity is running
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

## How to play

- Survive waves 1–5. Sentinels (heavy robots) appear from wave 3.
- The core's shield drops after wave 5. Shoot the core until it dies.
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
| Wave 1 | 96 BPM: taiko on the beat, low string ostinato in 8ths, sub pulse |
| Wave 2 | 96 BPM: 16th ostinato, tom fills, shaker, low brass stabs |
| Wave 3 | 100 BPM: horn theme, choir, snare on 2 and 4, quantum blips |
| Wave 4 | 104 BPM: high strings and runs, brass harmony, anvil, bigger drums and choir |
| Wave 5 | 108 BPM: double-time ostinato, rising tension sweeps |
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

The tools need Python with playwright and numpy, plus ffmpeg and Chrome.

## Trailer

`trailer/bitcoin-vs-the-singularity-trailer.mp4` is a 64-second 1080p30 trailer made entirely
in-engine: real gameplay footage, the game's own score and sound effects, and titles in the
game's type. The cuts land on the score's drops into waves 1, 3 and 5 and the core, and the
end card hits on the victory fanfare.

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
```

The cuts (score, shot list, end card) are `CUTS` in `make_trailer.cjs`.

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
| `?autostart=1` | Skip the title; no pointer lock needed |
| `?touch=1` | Force the touch controls on |
| `?shot=title` | Title screen |
| `?shot=combat` | Posed wave 3 firefight (god mode) |
| `?shot=core` | Final core assault (god mode) |
| `?shot=quantum` | Phase Drone mid-jump, Overcharge pickup and active Overcharge (god mode) |
| `?shot=squad` | Teammates posed facing the camera |
| `?shot=robot` | Grunt and Sentinel close-up |

`window.__game` exposes `state`, `phase`, `player`, `teammates`, `enemies`, `core`, `wave`
(6 = core phase), `kills`, `score`, `snapshot()`, `skipToWave(n)`, `setView(yawDeg, pitchDeg)`
`godMode(bool)`, `corpses`, `input` (`state`, `move`, `look`, `fire`, `scheme`, `lastDevice`,
`gamepad`), `music` (`level`, `muted`, `paused`, `sting`, `ctx.state`, gains), `overcharge(on)`, `decryption`, `setDecryption(pct)`, `pickups`, `ghosts`
and `tick(dt, n)`, which steps the simulation without rendering.

## Layout

```
src/core/       input (keyboard, mouse, touch, gamepad), settings, procedural audio and music, helpers
src/world/      map, sky, collision, pathfinding
src/entities/   actor base, player, teammate and enemy AI, core, character models
src/render/     procedural textures, geometry merging, effects, viewmodel, post-processing
src/game/       waves, combat, pickups, debug hooks
src/ui/         HUD, button prompts and styles
tools/          prepare_assets.py (rebuilds public/assets from art-source; needs Pillow), music tools,
                trailer/ (in-engine trailer renderer)
```

For later co-op: combatants extend `Actor` (id + `serialize()`), the player is driven by a plain
command object (`Input.command()`), and damage goes through `Game` methods. Nothing is
networked yet, and `Game` still assumes a single local player.
