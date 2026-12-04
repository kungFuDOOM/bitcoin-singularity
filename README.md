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
`gamepad`), `overcharge(on)`, `decryption`, `setDecryption(pct)`, `pickups`, `ghosts`
and `tick(dt, n)`, which steps the simulation without rendering.

## Layout

```
src/core/       input (keyboard, mouse, touch, gamepad), settings, procedural audio, math helpers
src/world/      map, sky, collision, pathfinding
src/entities/   actor base, player, teammate and enemy AI, core, character models
src/render/     procedural textures, geometry merging, effects, viewmodel, post-processing
src/game/       waves, combat, pickups, debug hooks
src/ui/         HUD, button prompts and styles
tools/          prepare_assets.py (rebuilds public/assets from art-source; needs Pillow)
```

For later co-op: combatants extend `Actor` (id + `serialize()`), the player is driven by a plain
command object (`Input.command()`), and damage goes through `Game` methods. Nothing is
networked yet, and `Game` still assumes a single local player.
