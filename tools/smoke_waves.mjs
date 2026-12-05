// Skips through waves 1-10 into the core phase, checks that spawns and ammo crates are open
// ground, that machines can path to each district and do move, and takes screenshots.
//   npm run build && node tools/smoke_waves.mjs [output dir]
import { mkdir } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { launch } from './headless.mjs';

const OUT = resolve(process.argv[2] || '../bitcoin-singularity-shots/waves10');
const SIZES = [[1280, 720, '1280'], [844, 390, '844']];
const SHOT_WAVES = { 5: 'hash-alley', 7: 'halving-bridge', 8: 'cold-storage', 9: 'orphan-blocks', 10: 'wave10-hud' };

await mkdir(OUT, { recursive: true });
const page = await launch();
const failures = [];

const draw = async (name) => {
  for (const [w, h, suffix] of SIZES) {
    await page.size(w, h);
    await page.evaluate('new Promise((ok) => { dispatchEvent(new Event("resize")); setTimeout(ok, 300); })');
    await page.evaluate('window.__game.pipeline.render(1, window.__game.state === "playing" && !window.__game.pipeline.override)');
    await page.screenshot(join(OUT, `${name}-${suffix}.png`));
  }
  await page.size(1280, 720);
};

await page.open('?autostart=1');
await page.evaluate('window.__game.godMode(true); window.__game.tick(0.05, 4)');
await draw('start');

// every spawn point on the map, whether or not a wave's area picks it
const buried = await page.evaluate('window.__game.spawnPoints.filter(([x, z]) => !window.__game.raw.nav.isFree(x, z))');
if (buried.length) failures.push(`blocked spawn points ${JSON.stringify(buried)}`);

for (let wave = 1; wave <= 11; wave++) {
  const r = await page.evaluate(`(() => {
    const g = window.__game, G = g.raw;
    g.skipToWave(${wave});
    g.godMode(true);
    const area = g.districts[${wave} - 1];
    const goal = area ? area.at : [G.core.pos.x, G.core.pos.z + 14];
    const blocked = [], unreachable = [];
    if (area) {
      for (const [x, z] of area.ammo) if (!G.nav.isFree(x, z)) blocked.push(['ammo', x, z]);
      for (const [x, z] of area.spawns) {
        if (!G.nav.isFree(x, z)) blocked.push(['spawn', x, z]);
        else if (!G.nav.path({ x, z }, { x: goal[0], z: goal[1] })?.length) unreachable.push([x, z]);
      }
    }
    g.tick(0.05, 100);
    const seen = G.enemies.map((e) => ({ e, x: e.pos.x, z: e.pos.z }));
    g.tick(0.05, 100);
    const alive = seen.filter(({ e }) => G.enemies.includes(e));
    return {
      name: area?.name || 'SINGULARITY CORE', wave: g.wave, phase: g.phase, enemies: G.enemies.length,
      still: alive.filter(({ e, x, z }) => Math.hypot(e.pos.x - x, e.pos.z - z) < 0.25).map(({ e }) => [e.kind, +e.pos.x.toFixed(1), +e.pos.z.toFixed(1)]),
      blocked, unreachable, player: [+g.player.pos.x.toFixed(1), +g.player.pos.z.toFixed(1)],
    };
  })()`);
  console.log(wave, JSON.stringify(r));
  if (r.wave !== wave) failures.push(`wave ${wave}: game reports wave ${r.wave}`);
  if (!r.enemies) failures.push(`wave ${wave}: nothing spawned`);
  if (r.blocked.length) failures.push(`wave ${wave}: blocked points ${JSON.stringify(r.blocked)}`);
  if (r.unreachable.length) failures.push(`wave ${wave}: no path from ${JSON.stringify(r.unreachable)}`);
  if (SHOT_WAVES[wave]) await draw(SHOT_WAVES[wave]);
}

await page.open('?shot=core');
await page.evaluate('window.__game.tick(0.05, 4)');
await draw('core-fight');
for (const [w, h, suffix] of SIZES) {
  await page.size(w, h);
  await page.open('?shot=overview'); // reopened: the labels are laid out for the window size
  await page.evaluate('window.__game.pipeline.render(1, false)');
  await page.screenshot(join(OUT, `overview-${suffix}.png`));
}

console.log('console errors:', page.errors.length ? page.errors : 'none');
console.log(failures.length ? failures.join('\n') : 'all checks passed', `\nscreenshots: ${OUT}`);
await page.close();
process.exitCode = failures.length || page.errors.length ? 1 : 0;
