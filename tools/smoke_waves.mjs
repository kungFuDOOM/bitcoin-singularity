// Skips through every wave of a map into the core phase, checks that spawns and ammo crates
// are open ground, that machines can path to each district and do move, that the route runs
// from the start to the core, and takes screenshots.
//   npm run build && node tools/smoke_waves.mjs [output dir] [--map=city|beach]
import { mkdir } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { launch } from './headless.mjs';

const args = process.argv.slice(2);
const MAP = args.find((a) => a.startsWith('--map='))?.slice(6) || 'city';
if (!['city', 'beach'].includes(MAP)) throw new Error(`unknown map "${MAP}"`);
const OUT = resolve(args.find((a) => !a.startsWith('--')) || `../bitcoin-singularity-shots/${MAP === 'city' ? 'waves10' : MAP}`);
const SIZES = [[1280, 720, '1280'], [844, 390, '844']];
const SHOT_WAVES = MAP === 'city'
  ? { 5: 'hash-alley', 7: 'halving-bridge', 8: 'cold-storage', 9: 'orphan-blocks', 10: 'wave10-hud' }
  : { 2: 'tank-trap-flats', 3: 'seawall', 4: 'mempool-dunes', 5: 'bluff-node', 6: 'trench-ledger', 7: 'pillbox-ridge', 8: 'halving-hill', 9: 'core-bunker' };

await mkdir(OUT, { recursive: true });
const page = await launch();
const failures = [];

const render = 'window.__game.pipeline.render(1, window.__game.state === "playing" && !window.__game.pipeline.override)';
const draw = async (name) => {
  for (const [w, h, suffix] of SIZES) {
    await page.size(w, h);
    await page.evaluate('new Promise((ok) => { dispatchEvent(new Event("resize")); setTimeout(ok, 300); })');
    await page.evaluate(render);
    await page.screenshot(join(OUT, `${name}-${suffix}.png`));
  }
  await page.size(1280, 720);
};
/** A quiet moment at a chosen spot: no wave on the way, the squad ahead and to the sides. */
const pose = (x, z, yaw, pitch, squad = true) => page.evaluate(`(() => {
  const g = window.__game, G = g.raw;
  G.reset(); G.state = 'playing'; G.wave = 1; G.phase = 'intermission'; G.timer = 9999; g.godMode(true);
  g.player.pos.set(${x}, 0, ${z}); g.player.yaw = ${yaw}; g.player.pitch = ${pitch};
  G.teammates.forEach((t, i) => t.pos.set(${squad ? `${x} + [-5, 5.5, 7][i], 0, ${z} - [3, 4, 0][i]` : `${x} + i - 1, 0, ${z} + 12`}));
  G.marker.update(null);
  g.tick(1 / 30, 45);
  g.player.pos.set(${x}, 0, ${z}); g.player.yaw = ${yaw}; g.player.pitch = ${pitch};
  g.tick(1 / 60, 1);
})()`);

await page.open(`?autostart=1&map=${MAP}`);
await page.evaluate('window.__game.godMode(true); window.__game.tick(0.05, 4)');
const loaded = await page.evaluate('window.__game.map');
if (loaded !== MAP) failures.push(`loaded map ${loaded}, wanted ${MAP}`);
await draw('start');

// every spawn point on the map, whether or not a wave's area picks it
const buried = await page.evaluate('window.__game.spawnPoints.filter(([x, z]) => !window.__game.raw.nav.isFree(x, z))');
if (buried.length) failures.push(`blocked spawn points ${JSON.stringify(buried)}`);

// the walk: from where the match starts, through every district in order, to the core
const route = await page.evaluate(`(() => {
  const g = window.__game, G = g.raw;
  G.reset();
  const stops = [['start', g.player.pos.x, g.player.pos.z], ...g.districts.map((d) => [d.name, ...d.at]), ['core', G.core.pos.x, G.core.pos.z + 14]];
  const broken = [];
  for (let i = 0; i < stops.length; i++) {
    const [name, x, z] = stops[i];
    if (!G.nav.isFree(x, z)) broken.push(['blocked', name, x, z]);
    if (i && !G.nav.path({ x: stops[i - 1][1], z: stops[i - 1][2] }, { x, z })?.length) broken.push(['no path', stops[i - 1][0], name]);
  }
  // nobody may start inside something solid
  const squad = [g.player, ...G.teammates].filter((t) => {
    const at = t.pos.clone();
    G.world.collision.resolve(at, 0.3);
    return Math.hypot(at.x - t.pos.x, at.z - t.pos.z) > 0.05;
  }).map((t) => [t.name, t.pos.x, t.pos.z]);
  return { broken, squad };
})()`);
if (route.broken.length) failures.push(`route: ${JSON.stringify(route.broken)}`);
if (route.squad.length) failures.push(`squad starts on blocked ground ${JSON.stringify(route.squad)}`);

const waves = await page.evaluate('window.__game.waveCount');
for (let wave = 1; wave <= waves + 1; wave++) {
  const r = await page.evaluate(`(() => {
    const g = window.__game, G = g.raw;
    g.skipToWave(${wave});
    g.godMode(true);
    const area = g.districts[${wave} - 1];
    const goal = area ? area.at : [G.core.pos.x, G.core.pos.z + 14];
    const blocked = [], unreachable = [];
    if (area) {
      for (const [x, z] of area.ammo) {
        if (!G.nav.isFree(x, z)) blocked.push(['ammo', x, z]);
        else if (!G.nav.path({ x: goal[0], z: goal[1] }, { x, z })?.length) unreachable.push(['ammo', x, z]);
      }
      for (const [x, z] of area.spawns) {
        if (!G.nav.isFree(x, z)) blocked.push(['spawn', x, z]);
        else if (!G.nav.path({ x, z }, { x: goal[0], z: goal[1] })?.length) unreachable.push([x, z]);
      }
    }
    g.tick(0.05, 100);
    const seen = G.enemies.map((e) => ({ e, x: e.pos.x, z: e.pos.z }));
    g.tick(0.05, 100);
    const alive = seen.filter(({ e }) => G.enemies.includes(e));
    const still = alive.filter(({ e, x, z }) => Math.hypot(e.pos.x - x, e.pos.z - z) < 0.25);
    // a machine standing still is only stuck if it can neither see anyone nor get anywhere
    const stuck = still.filter(({ e }) => {
      const eye = e.center();
      return ![g.player, ...g.teammates].some((a) => G.world.collision.visible(eye, a.center()));
    });
    return {
      name: area?.name || 'SINGULARITY CORE', wave: g.wave, phase: g.phase, enemies: G.enemies.length, moving: alive.length - still.length,
      still: still.map(({ e }) => [e.kind, +e.pos.x.toFixed(1), +e.pos.z.toFixed(1)]),
      stuck: stuck.map(({ e }) => [e.kind, +e.pos.x.toFixed(1), +e.pos.z.toFixed(1)]),
      blocked, unreachable, player: [+g.player.pos.x.toFixed(1), +g.player.pos.z.toFixed(1)],
    };
  })()`);
  console.log(wave, JSON.stringify(r));
  if (r.wave !== wave) failures.push(`wave ${wave}: game reports wave ${r.wave}`);
  if (!r.enemies) failures.push(`wave ${wave}: nothing spawned`);
  if (r.blocked.length) failures.push(`wave ${wave}: blocked points ${JSON.stringify(r.blocked)}`);
  if (r.unreachable.length) failures.push(`wave ${wave}: no path from ${JSON.stringify(r.unreachable)}`);
  if (r.stuck.length > 2) failures.push(`wave ${wave}: machines stuck out of sight ${JSON.stringify(r.stuck)}`);
  if (SHOT_WAVES[wave]) await draw(SHOT_WAVES[wave]);
}

// a whole match fought out by the debug hooks: the kill total the server's checks see
const total = await page.evaluate(`(() => {
  const g = window.__game, G = g.raw;
  G.reset(); G.state = 'playing'; g.godMode(true);
  let kills = 0, guard = 0;
  while (g.phase !== 'core' && guard++ < 6000) {
    G.timer = Math.min(G.timer, 0.1); G.decrypt = 12;
    g.tick(0.1, 3);
    for (const e of [...G.enemies]) if (e.spawnT <= 0) { G.damageEnemy(e, 1e9, { point: e.center(), dir: g.player.forward(), source: g.player }); kills++; }
  }
  return { kills, wave: g.wave, waves: g.waveCount, phase: g.phase };
})()`);
console.log('full run', JSON.stringify(total));
if (total.phase !== 'core') failures.push(`a full run did not reach the core: ${JSON.stringify(total)}`);

// a machine blowing apart, and the pool behaving on each quality
for (const quality of ['high', 'low']) {
  await pose(0, MAP === 'city' ? 30 : 26, 0, -0.06, false);
  const pieces = await page.evaluate(`(() => {
    const g = window.__game;
    g.pipeline.setQuality('${quality}'); g.raw.fx.clear();
    g.explodeMachine('sentinel', 6.5);
    g.tick(1 / 60, 44);
    return g.wreckage;
  })()`);
  console.log(`wreckage on ${quality}`, JSON.stringify(pieces));
  if (!pieces.pieces) failures.push(`${quality}: a destroyed machine left no wreckage`);
  if (quality === 'high') await draw('machine-blowing-apart');
  const flood = await page.evaluate(`(() => {
    const g = window.__game;
    for (let i = 0; i < 40; i++) g.explodeMachine('grunt', 5 + (i % 8));
    g.tick(1 / 60, 30);
    const full = g.wreckage;
    g.tick(0.05, 140);
    return { full: full.pieces, later: g.wreckage.pieces, corpses: g.corpses.length };
  })()`);
  console.log(`flood on ${quality}`, JSON.stringify(flood));
  if (flood.later || flood.corpses) failures.push(`${quality}: wreckage never cleared ${JSON.stringify(flood)}`);
}
await page.evaluate("window.__game.pipeline.setQuality('high')");

if (MAP === 'beach') {
  // the ramps: up while waiting, falling as the first wave starts
  await page.evaluate("(() => { const g = window.__game, G = g.raw; G.reset(); G.state = 'playing'; g.godMode(true); g.tick(0.05, 20); })()");
  await draw('landing-ramps-up');
  await page.evaluate("(() => { const g = window.__game; let n = 0; while (g.wave < 1 && n++ < 400) g.tick(1 / 60, 1); g.tick(1 / 60, 27); })()");
  await draw('landing-craft-ramp-drop');
  await page.evaluate('window.__game.tick(1 / 60, 100)');
  await draw('landing-ramps-down');
  const ramp = await page.evaluate('window.__game.raw.world.ramp.angle');
  if (!(ramp > 1.4)) failures.push(`ramps did not drop (angle ${ramp})`);
  // can the player actually walk out of the boat?
  const walked = await page.evaluate(`(() => {
    const g = window.__game, G = g.raw;
    G.reset(); G.state = 'playing'; g.godMode(true);
    const p = g.player, from = p.pos.z;
    for (let i = 0; i < 150; i++) { p.pos.z -= 0.06; G.world.collision.resolve(p.pos, p.radius); }
    return { from, to: p.pos.z };
  })()`);
  if (!(walked.to < walked.from - 7)) failures.push(`the player is held in the boat ${JSON.stringify(walked)}`);

  await pose(2.5, 36.5, 0.06, 0.02);
  await page.evaluate(`(() => {
    const g = window.__game, G = g.raw;
    for (const [type, x, z] of [['grunt', -5, 17], ['grunt', 3, 13], ['sentinel', 0, 7], ['grunt', 9, 20]]) { const e = G.spawnEnemy(type, G.player.pos.clone().set(x, 0, z)); e.spawnT = 0; e.sync(0); }
    g.tick(1 / 30, 20);
    G.world.battle.blast(-8, 24, G.fx, G.audio, 1.3); G.world.battle.blast(11, 14, G.fx, G.audio, 1.1);
    g.tick(1 / 60, 14);
    g.player.pos.set(2.5, 0, 36.5); g.player.yaw = 0.06; g.player.pitch = 0.02; g.tick(1 / 60, 1);
  })()`);
  await draw('beach-under-fire');

  await pose(8.9, 26.2, 0.5, -0.34, false);
  await draw('wounded-missing-arm');
  await pose(-8.1, 21.5, 0.38, -0.32, false);
  await draw('wounded-missing-leg');
  await pose(7.8, -41.4, 0.1, -0.3, false);
  await draw('wounded-at-seawall');
  const limbs = await page.evaluate('window.__game.wounded.filter((w) => w[4]).length');
  console.log('wounded missing a limb:', limbs);

  // a downed AI squadmate is short a limb, and whole again once revived
  await pose(0, 30, 0, -0.2);
  await page.evaluate("(() => { const g = window.__game, t = g.teammates[1]; t.pos.set(0.6, 0, 26.6); t.hp = 0; t.downT = 9999; g.tick(1 / 30, 30); })()");
  await draw('downed-teammate');

  await pose(2, -88, 0.72, 0.13);
  await page.evaluate('window.__game.tick(1 / 30, 40)');
  await draw('bluff-bunkers');
}

await page.open(`?shot=core&map=${MAP}`);
await page.evaluate('window.__game.tick(0.05, 4)');
await draw('core-fight');
for (const [w, h, suffix] of SIZES) {
  await page.size(w, h);
  await page.open(`?shot=overview&map=${MAP}`); // reopened: the labels are laid out for the window size
  await page.evaluate('window.__game.pipeline.render(1, false)');
  await page.screenshot(join(OUT, `overview-${suffix}.png`));
}

// the title screen's map picker, on a desktop and a phone held sideways
for (const [w, h, suffix, extra] of [[1280, 720, '1280', ''], [844, 390, '844', '&touch=1']]) {
  await page.size(w, h);
  await page.open(`?shot=title&map=${MAP}${extra}`);
  await page.evaluate('new Promise((ok) => setTimeout(ok, 500))');
  const layout = await page.evaluate(`(() => {
    const boxes = [...document.querySelectorAll('#title .logo, #map-pick button, #deploy, #online, #profile-btn, #title .controls, #title .legal')]
      .map((e) => ({ name: e.id || e.dataset.map || e.className, r: e.getBoundingClientRect() })).filter((b) => b.r.width && b.r.height);
    const hit = (a, b) => Math.min(a.right, b.right) - Math.max(a.left, b.left) > 1 && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 1;
    const overlaps = [], outside = [];
    boxes.forEach((a, i) => {
      if (a.r.left < -1 || a.r.top < -1 || a.r.right > innerWidth + 1 || a.r.bottom > innerHeight + 1) outside.push(a.name);
      for (const b of boxes.slice(i + 1)) if (hit(a.r, b.r)) overlaps.push([a.name, b.name]);
    });
    return { overlaps, outside, pressed: document.querySelector('#map-pick [aria-pressed="true"]')?.dataset.map };
  })()`);
  console.log(`title ${suffix}`, JSON.stringify(layout));
  if (layout.overlaps.length || layout.outside.length) failures.push(`title ${suffix}: ${JSON.stringify(layout)}`);
  if (layout.pressed !== MAP) failures.push(`title ${suffix}: picker shows ${layout.pressed}`);
  await page.screenshot(join(OUT, `title-map-select-${suffix}.png`));
}

// picking maps on the title screen: it must not deploy, must be remembered, and must not leak
await page.size(1280, 720);
await page.open('?shot=title');
const swaps = await page.evaluate(`(async () => {
  const g = window.__game, rows = [];
  for (let i = 0; i < 6; i++) {
    const id = i % 2 ? 'city' : 'beach';
    document.querySelector('#map-pick [data-map="' + id + '"]').click();
    await new Promise((ok) => setTimeout(ok, 1500));
    g.pipeline.render(1, false);
    const m = g.perf().memory;
    rows.push({ map: g.map, state: g.state, saved: localStorage.getItem('bvs_map'), geometries: m.geometries, textures: m.textures });
  }
  localStorage.removeItem('bvs_map');
  return rows;
})()`);
console.table(swaps);
swaps.forEach((r, i) => {
  const want = i % 2 ? 'city' : 'beach';
  if (r.map !== want || r.saved !== want || r.state !== 'title') failures.push(`map pick ${i}: ${JSON.stringify(r)}`);
});
for (const [a, b] of [[2, 4], [3, 5]]) {
  for (const k of ['geometries', 'textures']) if (swaps[b][k] > swaps[a][k] + 2) failures.push(`switching maps leaks ${k}: ${swaps[a][k]} -> ${swaps[b][k]} on ${swaps[b].map}`);
}

console.log('console errors:', page.errors.length ? page.errors : 'none');
console.log(failures.length ? failures.join('\n') : 'all checks passed', `\nscreenshots: ${OUT}`);
await page.close();
process.exitCode = failures.length || page.errors.length ? 1 : 0;
