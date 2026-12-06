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
  if (quality === 'high' && MAP === 'city') await draw('machine-blowing-apart');
  const flood = await page.evaluate(`(() => {
    const g = window.__game;
    for (let i = 0; i < 40; i++) g.explodeMachine('grunt', 5 + (i % 8));
    g.tick(1 / 60, 30);
    const full = g.wreckage;
    g.tick(0.05, ${MAP === 'beach' ? 260 : 140});
    return { full: full.pieces, later: g.wreckage.pieces, corpses: g.corpses.length };
  })()`);
  console.log(`flood on ${quality}`, JSON.stringify(flood));
  if (flood.later || flood.corpses) failures.push(`${quality}: wreckage never cleared ${JSON.stringify(flood)}`);
}
await page.evaluate("window.__game.pipeline.setQuality('high')");

if (MAP === 'beach') {
  // a match at its quickest (every machine dies the moment it stands up, no break cut short):
  // what the server's anti-cheat limits see of the beach (world/beach/data.js)
  const quickest = await page.evaluate(`(() => {
    const g = window.__game, G = g.raw;
    G.reset(); G.state = 'playing'; g.godMode(true);
    const running = [];
    let kills = 0, guard = 0, wave = 0;
    while (g.phase !== 'core' && guard++ < 20000) {
      G.decrypt = 12;
      g.tick(1 / 20, 1);
      for (const e of [...G.enemies]) { G.damageEnemy(e, 1e9, { point: e.center(), dir: g.player.forward(), source: g.player }); kills++; }
      if (g.wave !== wave && wave) running.push(kills);
      wave = g.wave;
    }
    const atCore = G.time, from = G.reinforce;
    for (let i = 0; i < 1200; i++) { G.decrypt = 12; g.tick(1 / 20, 1); for (const e of [...G.enemies]) G.damageEnemy(e, 1e9, { point: e.center(), dir: g.player.forward(), source: g.player }); }
    return { seconds: Math.round(atCore), running, tally: g.player.tally.waves, coreMinute: G.reinforce - from, coreHp: G.core.maxHp };
  })()`);
  console.log('quickest run', JSON.stringify(quickest));
  const server = [6, 15, 26, 39, 53, 69, 87, 106, 124];
  if (quickest.running.length !== 9 || quickest.running.some((k, i) => k > server[i])) failures.push(`beach kill totals pass the server's: ${quickest.running}`);
  if (quickest.seconds < 170) failures.push(`the beach core can be reached in ${quickest.seconds}s, too near the server's floor`);
  if (quickest.coreMinute > 60 / 3.2 + 3) failures.push(`core reinforcements too fast: ${quickest.coreMinute} in a minute`);

  // the fire that is real: a nest hurts someone in the open and not someone behind cover; a shell is announced
  const fire = await page.evaluate(`(() => {
    const g = window.__game, G = g.raw;
    const stage = (x, z) => {
      G.reset(); G.state = 'playing'; G.wave = 2; G.phase = 'wave'; G.queue = ['grunt']; G.spawnT = 1e9; g.godMode(false);
      for (const t of G.teammates) { t.hp = 0; t.downT = 1e9; }
      g.player.pos.set(x, 0, z); g.tick(1 / 60, 1);
      G.world.assault.mgT = G.world.assault.shellT = 1e9;
    };
    // the seawall gun west of the middle, over open sand and then over a sandbag wall
    const nest = G.world.nests.findIndex((n) => Math.abs(n.x + 14.8) < 2 && n.z > -46);
    const sweep = (x, z, crouch) => {
      stage(x, z);
      g.player.crouched = crouch; g.player.eye = crouch ? 1 : 1.5;
      const A = G.world.assault, v = g.player.pos.clone();
      A.sweep(G, nest, v.clone().setX(x - 7), v.clone().setX(x + 7));
      for (let i = 0; i < 260; i++) { g.player.pos.set(x, 0, z); g.player.sinceHit = 0; g.tick(1 / 60, 1); }
      return Math.round(100 - g.player.hp);
    };
    const open = sweep(-15, -20, false), covered = sweep(-20, -40.35, true);
    stage(0, 10);
    G.world.assault.shell(G, 0.5, 10, 1.7);
    g.tick(1 / 60, 90);
    const before = g.player.hp;
    g.tick(1 / 60, 30);
    const shell = Math.round(before - g.player.hp);
    // the opening seconds of a match: nothing real comes
    G.reset(); G.state = 'playing';
    let early = 0;
    for (let i = 0; i < 600; i++) { g.tick(1 / 60, 1); if (G.world.assault.busy) early++; }
    g.godMode(true);
    return { nest, open, covered, shell, early, kills: g.kills };
  })()`);
  console.log('real fire', JSON.stringify(fire));
  if (!(fire.open > 0 && fire.open <= 36)) failures.push(`a sweep over open sand did ${fire.open} damage`);
  if (fire.covered) failures.push(`cover did not stop a sweep (${fire.covered} damage)`);
  if (!(fire.shell > 20 && fire.shell < 100)) failures.push(`a direct shell did ${fire.shell} damage`);
  if (fire.early) failures.push('real fire in the opening seconds');

  /** A wave held still (nothing more spawning, no fire of its own) to stage the beach's. */
  const battle = async (x, z, yaw, pitch, machines = []) => {
    await pose(x, z, yaw, pitch, false);
    await page.evaluate(`(() => {
      const g = window.__game, G = g.raw;
      G.phase = 'wave'; G.wave = 5; G.queue = ['grunt']; G.spawnT = 1e9;
      for (const [type, x, z] of ${JSON.stringify(machines)}) { const e = G.spawnEnemy(type, G.player.pos.clone().set(x, 0, z)); e.spawnT = 0; e.sync(0); }
      g.tick(1 / 60, 1);
      G.world.assault.mgT = G.world.assault.shellT = 1e9;
    })()`);
  };
  const still = (x, z, yaw, pitch) => page.evaluate(`(() => { const g = window.__game; g.player.pos.set(${x}, 0, ${z}); g.player.yaw = ${yaw}; g.player.pitch = ${pitch}; g.player.quake = 0; g.player.shake = 0; g.tick(1 / 600, 1); })()`);

  await battle(0, 25, 0.04, -0.03, [['grunt+', -6, 3], ['grunt', 8, -2]]);
  await page.evaluate("(() => { const g = window.__game, A = g.raw.world.assault; A.shell(g.raw, -4, 12, 1.7); A.shell(g.raw, 6.5, 14.5, 1.95); A.shell(g.raw, 1, -1, 2.2); g.tick(1 / 60, 84); })()");
  await still(0, 25, 0.04, -0.03);
  await draw('barrage-incoming');
  await page.evaluate('window.__game.tick(1 / 60, 40)');
  await still(0, 25, 0.04, -0.03);
  await draw('barrage');

  // the army's dress, up close: a helmeted machine with its armband, the Warden's moustache, the banners
  const shown = (on) => page.evaluate(`window.__game.raw.viewmodel.scene.visible = ${on}`);
  const face = (yaws) => page.evaluate(`(() => { const g = window.__game; g.raw.enemies.forEach((e, i) => { e.yaw = ${JSON.stringify(yaws)}[i] ?? 0; e.spawnT = 0; e.sync(0); }); })()`);
  await shown(false);
  await battle(0, 25, 0, 0.1, [['grunt', 0.5, 22.4], ['grunt+', -1.1, 21.2]]);
  await face([0.8, -0.7]);
  await still(0, 25, 0, 0.1);
  await draw('helmeted-machine');
  await battle(0, 25, 0, 0.62, [['elite', 0, 21.8]]);
  await face([0]);
  await still(0, 25, 0, 0.62);
  await draw('mustache-boss');
  await pose(0, -236, 0, 0.5, false);
  await draw('bunker-banners');
  await shown(true);

  await battle(1, 24, 0, -0.12);
  await page.evaluate("(() => { const g = window.__game; g.explodeMachine('sentinel+', 7.5); g.tick(1 / 60, 42); g.explodeMachine('grunt', 6); g.explodeMachine('phase', 10); g.tick(1 / 60, 16); })()");
  await still(1, 24, 0, -0.12);
  await draw('machine-blowing-apart');
  await page.evaluate('window.__game.tick(1 / 60, 150)');
  await still(1, 24, 0, -0.14);
  await draw('burning-wrecks');

  // the nests on the western bluffs and the seawall, laid on the sand in front of us
  const bunkers = async (x, z, yaw, pitch, name) => {
    await battle(x, z, yaw, pitch);
    await page.evaluate(`(() => {
      const g = window.__game, G = g.raw, A = G.world.assault, v = (x, z) => G.player.pos.clone().set(x, 0, z);
      const near = G.world.nests.map((n, i) => ({ n, i, d: Math.hypot(n.x - ${x} + 25, n.z - ${z} + 22) })).sort((a, b) => a.d - b.d).slice(0, 3);
      near.forEach(({ i }, k) => A.sweep(G, i, v(${x} - 11 + k * 3, ${z} - 9 - k * 5), v(${x} + 3 + k * 3, ${z} - 12 - k * 4)));
      g.tick(1 / 60, 118);
    })()`);
    await still(x, z, yaw, pitch);
    await draw(name);
  };
  await bunkers(4, 24, 0.62, 0.06, 'bluff-bunkers');
  await bunkers(0, 8, 0, 0.07, 'seawall-guns');
  await page.evaluate("window.__game.godMode(true)");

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

  // close-ups of the dressings, without our own rifle in front of them
  const viewmodel = (on) => page.evaluate(`window.__game.raw.viewmodel.scene.visible = ${on}`);
  await viewmodel(false);
  await pose(7.5, 25.9, 0.13, -0.38, false);
  await draw('wounded-missing-arm');
  await pose(-9.9, 21.1, -0.27, -0.38, false);
  await draw('wounded-missing-leg');
  await pose(11.4, 29.6, 0.08, -0.62, false);
  await draw('wounded-on-back');
  await pose(-0.6, 32.6, 0.72, -0.33, false);
  await draw('wounded-dragged');
  await pose(2.5, 35.5, 0.12, -0.2, false);
  await draw('wounded-group');
  await pose(7.8, -41.4, 0.1, -0.3, false);
  await draw('wounded-at-seawall');
  // every pose of wounded, close and from the front and three quarters: a stump belongs on the side of the coin, never on its face
  // (by pose: lie = on the back, sit = propped or slumped against cover, drag = hauled out by a mate)
  const around = async (name, [x, z], angle, dist = 3.4, keep = false) => {
    // the nearest angle to the one asked for with nothing standing between the camera and the casualty
    await page.evaluate(`(() => {
      const g = window.__game, G = g.raw, p = g.player, tx = ${x}, tz = ${z}, boxes = G.world.collision.boxes;
      const blocked = (px, pz) => {
        for (let k = 0; k <= 14; k++) {
          const sx = tx + (px - tx) * k / 14, sz = tz + (pz - tz) * k / 14, pad = k > 11 ? 0.9 : 0.2;
          if (k > 1 && boxes.some((b) => b.kind !== 'void' && b.kind !== 'cliff' && b.maxy > 0.45 && b.miny < 1.4 && sx > b.minx - pad && sx < b.maxx + pad && sz > b.minz - pad && sz < b.maxz + pad)) return true;
        }
        return false;
      };
      let px = 0, pz = 0;
      for (const off of [0, 25, -25, 50, -50, 80, -80, 115, -115, 150, -150, 180]) {
        const a = (${angle} + off) * Math.PI / 180;
        px = tx + Math.sin(a) * ${dist}; pz = tz + Math.cos(a) * ${dist};
        if (!blocked(px, pz)) break;
      }
      G.reset(); G.state = 'playing'; G.wave = 1; G.phase = 'intermission'; G.timer = 9999; g.godMode(true);
      G.teammates.forEach((t, i) => t.pos.set(300 + i, 0, 300));
      const aim = () => { p.pos.set(px, 0, pz); const dx = tx - px, dz = tz - pz; p.yaw = Math.atan2(-dx, -dz); p.pitch = -Math.atan2(1.2, Math.hypot(dx, dz)); };
      aim(); G.marker.update(null); g.tick(1 / 30, 8); aim(); g.tick(1 / 60, 1); aim();
      G.teammates.forEach((t, i) => { t.model.root.visible = ${keep} && i === 1; });
    })()`);
    if (name) await draw(name);
  };
  const W = await page.evaluate('window.__game.wounded');
  const want = [['crawl-lie-armR', 16, 'lie'], ['on-back-legR', 17, 'lie'], ['slumped-legR-wall', 23, 'sit'], ['sitting-legL-hedgehog', 2, 'sit'], ['sitting-armL-bags', 1, 'sit'], ['dragged', 15, 'drag']];
  for (const [label, k, kind] of want) {
    const [x, z, yaw, pk, missing] = W[k];
    if (pk !== kind) failures.push(`wounded #${k} is ${pk}, the close-up wants ${kind}`);
    const front = (yaw * 180) / Math.PI + (kind === 'lie' ? 180 : 0); // a hauled casualty is seen from the feet, clear of the one pulling
    await around(`wounded-${label}-front`, [x, z], front);
    await around(`wounded-${label}-3q`, [x, z], front + (kind === 'drag' ? 80 : 50), kind === 'drag' ? 4.4 : 3.4);
    if (kind === 'drag') await around(`wounded-${label}-pair`, [x - Math.sin(yaw) * 1.4, z - Math.cos(yaw) * 1.4], front + 90, 5.4);
  }
  // downed AI squad mates with a lost limb, from the front, the side and three quarters
  for (const loss of ['armL', 'legR', 'legL']) {
    for (const [view, angle] of [['front', 0], ['side', 90], ['3q', 45]]) {
      await around(null, [0, 4], angle, 3, true);
      await page.evaluate(`(() => { const g = window.__game, t = g.teammates[1]; t.model.forceLoss = ${JSON.stringify(loss)}; t.pos.set(0, 0, 4); t.yaw = 0.2; t.hp = 0; t.downT = 999; g.tick(1 / 30, 30); t.model.root.visible = true; })()`);
      await draw(`wounded-downed-${loss}-${view}`);
      await page.evaluate("(() => { const g = window.__game, t = g.teammates[1]; t.revive(g.raw); delete t.model.forceLoss; g.tick(1 / 30, 2); })()");
    }
  }
  // placement: no two casualties, limbs or hauled pairs share ground, and none lies inside cover
  const place = await page.evaluate(`(() => {
    const G = window.__game.raw, items = G.world.wounded.items, boxes = G.world.collision.boxes, W = 1.3, MIN = 1.6 * W, out = { n: items.length, close: [], inside: [], min: 1e9 };
    for (let i = 0; i < items.length; i++) for (let j = i + 1; j < items.length; j++) {
      const a = items[i], b = items[j], d = Math.hypot(a.x - b.x, a.z - b.z);
      if (a.group === b.group) { if (a.kind !== 'limb' && b.kind !== 'limb' && d < 0.8 * (a.r + b.r)) out.close.push(['pair', a.group, +d.toFixed(2)]); continue; }
      out.min = Math.min(out.min, d);
      if (d < MIN || d < a.r + b.r) out.close.push([a.group, a.kind, b.group, b.kind, +d.toFixed(2)]);
    }
    for (const a of items) for (const b of boxes) {
      if (b.kind === 'cliff' || b.miny > 0.9) continue;
      const pad = a.kind === 'limb' ? 0.2 : Math.min(a.r * 0.6, 0.5);
      if (a.x > b.minx - pad && a.x < b.maxx + pad && a.z > b.minz - pad && a.z < b.maxz + pad) out.inside.push([a.group, a.kind, b.kind, +a.x.toFixed(1), +a.z.toFixed(1)]);
    }
    // a squad mate going down on top of a casualty slides clear
    const t = G.teammates[0], at = items[0];
    t.pos.set(at.x + 0.2, 0, at.z + 0.1); G.world.settleDowned(t.pos, []);
    out.settled = Math.hypot(t.pos.x - at.x, t.pos.z - at.z);
    return out;
  })()`);
  console.log(`wounded placement: ${place.n} footprints, closest ${place.min.toFixed(2)} m apart (>= ${(1.6 * 1.3).toFixed(2)}), ${place.close.length} too close, ${place.inside.length} inside cover, a squad mate going down on a casualty slides to ${place.settled.toFixed(2)} m`);
  if (place.close.length) failures.push(`wounded too close: ${JSON.stringify(place.close)}`);
  if (place.inside.length) failures.push(`wounded inside cover: ${JSON.stringify(place.inside)}`);
  if (!(place.settled >= 2)) failures.push(`a downed squad mate stays on a casualty (${place.settled})`);
  // the top-down view that shows the placement
  await page.evaluate('window.__game.overview(true)');
  await draw('wounded-topdown');
  await page.evaluate('window.__game.overview(false)');
  await viewmodel(true);
  const limbs = await page.evaluate('window.__game.wounded.filter((w) => w[4]).length');
  console.log('wounded missing a limb:', limbs);

  // a downed AI squadmate is short a limb, and whole again once revived
  await pose(0, 30, 0, -0.2);
  await page.evaluate("(() => { const g = window.__game, t = g.teammates[1]; t.model.forceLoss = 'armL'; t.pos.set(0.6, 0, 27.4); t.yaw = 0.2; t.hp = 0; t.downT = 18; g.player.pitch = -0.45; g.tick(1 / 30, 30); })()");
  await draw('downed-teammate');
  const mended = await page.evaluate("(() => { const g = window.__game, t = g.teammates[1]; const lost = !!t.model.variant && !t.model.body.visible; t.revive(g.raw); delete t.model.forceLoss; g.tick(1 / 30, 3); return { lost, whole: t.model.body.visible && !t.model.variant }; })()");
  if (!mended.lost || !mended.whole) failures.push(`a downed squad mate's limb: ${JSON.stringify(mended)}`);

  await bunkers(2, -90, 0.72, 0.13, 'upper-bluffs');
  await pose(0, 45, 0, 0.04);
  await page.evaluate('window.__game.tick(1 / 30, 60)');
  await draw('view-from-the-boat');
}

await page.open(`?shot=core&map=${MAP}`);
await page.evaluate('window.__game.tick(0.05, 4)');
if (MAP === 'beach') {
  // the brutal one: a Warden and veterans on us, shells marked and a nest sweeping
  await page.evaluate(`(() => {
    const g = window.__game, G = g.raw, A = G.world.assault, p = g.player, at = p.pos.clone(), yaw = p.yaw, pitch = p.pitch;
    g.godMode(true);
    const v = (x, z) => at.clone().set(at.x + x, 0, at.z + z);
    for (const [type, x, z] of [['elite', -4.5, -8], ['grunt+', 4, -7], ['sentinel+', 7, -11]]) { const e = G.spawnEnemy(type, v(x, z)); e.spawnT = 0; e.sync(0); }
    A.mgT = A.shellT = 1e9;
    g.tick(1 / 30, 20);
    A.shell(G, at.x - 6.5, at.z - 6, 0.6); A.shell(G, at.x + 3.5, at.z - 4.5, 1.7);
    g.tick(1 / 60, 52);
    p.pos.copy(at); p.yaw = yaw; p.pitch = 0.1; p.quake = 0; p.shake = 0; g.tick(1 / 600, 1);
  })()`);
}
await draw('core-fight');
for (const [w, h, suffix] of SIZES) {
  await page.size(w, h);
  await page.open(`?shot=overview&map=${MAP}`); // reopened: the labels are laid out for the window size
  await page.evaluate('window.__game.pipeline.render(1, false)');
  await page.screenshot(join(OUT, `overview-${suffix}.png`));
}

// health: nothing goes NaN, the pools empty after a wave, restarts do not grow the renderer's memory
await page.size(1280, 720);
await page.open(`?autostart=1&map=${MAP}`);
const health = await page.evaluate(`(() => {
  const g = window.__game, G = g.raw, fin = Number.isFinite;
  const scan = () => {
    const bad = [];
    for (const a of [G.player, ...G.teammates, ...G.enemies]) if (![a.pos.x, a.pos.y, a.pos.z, a.hp].every(fin)) bad.push(['actor', a.name || a.kind]);
    G.scene.traverse((o) => {
      if (!o.isMesh && !o.isPoints) return;
      if (!o.matrixWorld.elements.every(fin)) bad.push(['matrix', o.type]);
      const bs = o.geometry?.boundingSphere;
      if (bs && !(fin(bs.radius) && fin(bs.center.x) && fin(bs.center.y) && fin(bs.center.z))) bad.push(['bounding sphere', o.type]);
      if (o.isInstancedMesh && o.visible) { const a = o.instanceMatrix.array; for (let i = 0; i < o.count * 16; i++) if (!fin(a[i])) { bad.push(['instance', o.type, i >> 4]); break; } }
    });
    return bad;
  };
  const nan = [];
  for (const w of [1, 4, 9, G.waveCount + 1]) { g.skipToWave(w); g.godMode(true); g.tick(1 / 30, 150); g.pipeline.render(1, true); nan.push(...scan().map((b) => [w, ...b])); }
  // a wave fought and won, then a quiet spell: every pooled thing has to come home
  g.skipToWave(6); g.godMode(true); g.tick(1 / 30, 200);
  for (const e of [...G.enemies]) G.damageEnemy(e, 1e9, { point: e.center(), dir: g.player.forward(), source: g.player });
  G.queue = []; G.spawnT = 1e9; G.phase = 'intermission'; G.timer = 9999;
  g.tick(1 / 20, 400);
  const A = G.world.assault;
  const left = {
    enemies: G.enemies.length, corpses: G.corpses.length, bolts: G.bolts.length, wreckage: g.wreckage.pieces,
    tracers: G.fx.tracers.filter((t) => t.life > 0).length, chunks: G.fx.chunks.filter((c) => c.m.visible).length,
    lanes: A ? A.lanes.filter((l) => l.on).length : 0, shells: A ? A.shells.filter((q) => q.on).length : 0, queued: A ? A.queued.length : 0,
  };
  // restarts with squad mates going down (each limb variant built once, so one round to warm up)
  const mem = () => { g.pipeline.render(1, true); const m = g.perf().memory; return [m.geometries, m.textures]; };
  // every kind of machine is on show and shot to pieces in each round, so none is first built (or first uploaded) in the later ones
  const kinds = ['grunt', 'grunt+', 'sentinel', 'sentinel+', 'elite', 'phase'];
  const round = () => {
    G.reset(); G.state = 'playing'; g.godMode(true); g.skipToWave(7);
    for (const k of kinds) { const e = G.spawnEnemy(k, G.player.pos.clone().set(G.player.pos.x + 2, 0, G.player.pos.z - 8)); e.spawnT = 0; e.sync(0); }
    g.tick(1 / 30, 60); g.pipeline.render(1, true);
    for (const t of G.teammates) { t.model.forceLoss = 'armL'; t.hp = 0; t.downT = 40; }
    for (const e of [...G.enemies]) G.damageEnemy(e, 1e9, { point: e.center(), dir: g.player.forward(), source: g.player });
    g.tick(1 / 30, 60); g.pipeline.render(1, true);
    G.reset();
  };
  // limb variants and squad kits are built on first use and which come up is chance, so the count climbs in steps and then
  // stays flat: warm up well, then a leak (growing every round) shows over many more rounds as far more than one step
  for (let i = 0; i < 4; i++) round();
  const before = mem();
  for (let i = 0; i < 8; i++) round();
  return { nan, left, before, after: mem() };
})()`);
console.log('health', JSON.stringify(health));
if (health.nan.length) failures.push(`NaN in the scene: ${JSON.stringify(health.nan.slice(0, 6))}`);
if (Object.values(health.left).some((v) => v)) failures.push(`pools not drained after a wave: ${JSON.stringify(health.left)}`);
if (health.after[0] - health.before[0] > 45 || health.after[1] - health.before[1] > 2) failures.push(`restarts grow renderer memory: ${health.before} -> ${health.after}`);

// the heads-up display holds together at both sizes with everything on at once
for (const [w, h] of [[1280, 720], [844, 390]]) {
  await page.size(w, h);
  await page.open(`?autostart=1&map=${MAP}${w < 1000 ? '&touch=1' : ''}`);
  await page.size(w, h);
  const hud = await page.evaluate(`(() => {
    const g = window.__game, G = g.raw, hud = G.hud;
    g.godMode(true); g.skipToWave(3); g.tick(1 / 30, 20);
    hud.objective('HOLD SEED PHRASE SEAWALL — 12 machines remaining');
    hud.banner('WAVE 3', 'SEED PHRASE SEAWALL');
    hud.danger('mg');
    hud.kill('You', 'Warden'); hud.kill('You', 'Sentinel'); hud.kill('LASER EYES', 'Grunt');
    hud.toast('LASER EYES', 'Contact!'); hud.toast('OTTO', 'Taking fire!');
    const text = (e) => { const r = document.createRange(); r.selectNodeContents(e); return r.getBoundingClientRect(); };
    const pick = { minimap: document.getElementById('minimap'), mission: document.getElementById('mission'), compass: document.getElementById('compass'), decrypt: document.getElementById('decrypt'),
      tally: document.getElementById('tally'), feed: document.getElementById('feed'), danger: document.getElementById('danger'), health: document.getElementById('health'), ammo: document.getElementById('ammo'), toasts: document.getElementById('toasts') };
    const box = {};
    for (const [k, e] of Object.entries(pick)) { const r = e.getBoundingClientRect(); if (r.width && r.height && getComputedStyle(e).display !== 'none') box[k] = [r.left, r.top, r.right, r.bottom]; }
    for (const [k, sel] of [['banner-title', '#banner h2'], ['banner-sub', '#banner p']]) { const r = text(document.querySelector(sel)); if (r.width) box[k] = [r.left, r.top, r.right, r.bottom]; }
    return box;
  })()`);
  const names = Object.keys(hud), clash = [];
  const hit = (a, b) => Math.min(a[2], b[2]) - Math.max(a[0], b[0]) > 1 && Math.min(a[3], b[3]) - Math.max(a[1], b[1]) > 1;
  names.forEach((n, i) => {
    const a = hud[n];
    if (a[0] < -1 || a[1] < -1 || a[2] > w + 1 || a[3] > h + 1) clash.push(['outside', n]);
    for (const m of names.slice(i + 1)) if (hit(a, hud[m]) && !(n === 'banner-title' && m === 'banner-sub')) clash.push([n, m]);
  });
  console.log(`hud ${w}x${h}`, clash.length ? JSON.stringify(clash) : 'clear');
  // the banner and the toasts may share a corner on a phone: they come and go; the warning must never sit on the banner or the crosshair
  const serious = clash.filter(([a, b]) => ['outside', 'danger'].includes(a) || b === 'danger' || (a.startsWith('banner') && ['mission', 'minimap', 'compass', 'decrypt', 'tally'].includes(b)));
  if (serious.length) failures.push(`hud ${w}x${h}: ${JSON.stringify(serious)}`);
}
// waves 3+ of the beach keep the brutal numbers, the city has no ease at all, and machine counts are as designed
const numbers = await page.evaluate(`(() => {
  const g = window.__game, G = g.raw, hard = G.map.hard;
  const out = { hard: !!hard, counts: G.map.waves.map((w) => w.grunt + (w.phase || 0) + w.sentinel + (w.elite || 0)) };
  if (hard) {
    G.reset(); G.state = 'playing';
    for (const wave of [1, 2, 3, 9]) { G.wave = wave; G.phase = 'wave'; out['ease' + wave] = !!G.ease; }
    G.wave = 10; G.phase = 'core'; out.easeCore = !!G.ease;
    out.machine = hard.machine; out.mg = [hard.mg.damage, hard.mg.width]; out.barrage = [hard.barrage.first, hard.barrage.shells.join(), hard.barrage.every.join()];
  }
  return out;
})()`);
console.log('numbers', JSON.stringify(numbers));
if (MAP === 'beach') {
  const want = { ease1: true, ease2: true, ease3: false, ease9: false, easeCore: false };
  for (const [k, v] of Object.entries(want)) if (numbers[k] !== v) failures.push(`ease ${k} is ${numbers[k]}, want ${v}`);
  if (JSON.stringify(numbers.counts) !== JSON.stringify([6, 8, 10, 12, 14, 16, 17, 18, 20])) failures.push(`beach machine counts changed: ${numbers.counts}`);
  const m = numbers.machine;
  if (m.hp !== 1.6 || m.damage !== 1.35 || m.speed !== 1.2 || m.spread !== 0.65 || numbers.mg[0] !== 9) failures.push(`beach base (wave 3+) numbers changed: ${JSON.stringify(numbers)}`);
} else if (numbers.hard) failures.push('the city must have no hard table');
await page.size(1280, 720);

// the map choice: remembered between visits, and a ?map= link only overrides it for that visit
const persisted = await page.evaluate("localStorage.setItem('bvs_map', 'beach'), true");
await page.open('?shot=title');
const remembered = await page.evaluate('window.__game.map');
await page.open('?shot=title&map=city');
const overridden = await page.evaluate('[window.__game.map, localStorage.getItem("bvs_map")]');
await page.evaluate("localStorage.removeItem('bvs_map')");
if (!persisted || remembered !== 'beach' || overridden[0] !== 'city' || overridden[1] !== 'beach') failures.push(`map persistence: remembered ${remembered}, override ${JSON.stringify(overridden)}`);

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
const warned = page.warnings.filter((w) => !/KHR_parallel_shader_compile/.test(w));
if (warned.length) console.log('console warnings:', warned);
console.log(failures.length ? failures.join('\n') : 'all checks passed', `\nscreenshots: ${OUT}`);
await page.close();
process.exitCode = failures.length || page.errors.length ? 1 : 0;
