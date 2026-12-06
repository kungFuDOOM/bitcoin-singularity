// Renderer counters (draw calls, triangles) and JS heap allocation at a few fixed views,
// for before/after comparisons.
//   npm run build && node tools/perf_views.mjs [--map=city|beach] [output dir for a picture of each view]
import { mkdir } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { launch } from './headless.mjs';

const args = process.argv.slice(2);
const MAP = args.find((a) => a.startsWith('--map='))?.slice(6) || 'city';
const OUT = args.find((a) => !a.startsWith('--'));
// [name, x, z, yaw]
const ALL = {
  city: [['start', 0, 40, 0], ['north-node', 0, -18, 0], ['orphan-blocks', -6, -166, 0], ['core-gate', 0, -200, 0]],
  beach: [['start', 0, 45, 0], ['tank-trap-flats', -2, 24, 0], ['seawall', 4, -30, 0], ['bluff-node', 4, -90, 0], ['halving-hill', -6, -166, 0], ['core-bunker', 0, -200, 0]],
};
const VIEWS = ALL[MAP];
if (!VIEWS) throw new Error(`unknown map "${MAP}"`);
const SAMPLES = 40;

// Defines `__heap(step)` in the page: the mean heap growth of one call, in bytes. Calls during
// which the collector ran (the heap shrank) are left out. Null without performance.memory.
const METER = `window.__heap = (step) => {
  if (!performance.memory) return null;
  window.gc?.();
  let total = 0, count = 0;
  for (let i = 0; i < ${SAMPLES}; i++) {
    const before = performance.memory.usedJSHeapSize;
    step(i);
    const grown = performance.memory.usedJSHeapSize - before;
    if (grown >= 0) { total += grown; count++; }
  }
  return count ? Math.round(total / count) : null;
}; true`;

const page = await launch();
await page.open(`?autostart=1&map=${MAP}`);
if (OUT) await mkdir(resolve(OUT), { recursive: true });
await page.evaluate(METER);
const out = [];
for (const quality of ['high', 'low']) {
  for (const [name, x, z, yaw] of VIEWS) {
    const r = await page.evaluate(`(() => {
      const g = window.__game;
      g.pipeline.setQuality('${quality}');
      g.raw.reset(); g.raw.state = 'playing'; g.raw.timer = 9999; g.godMode(true);
      g.player.pos.set(${x}, 0, ${z}); g.player.yaw = ${yaw}; g.player.pitch = 0.05;
      g.raw.teammates.forEach((t, i) => t.pos.set(${x} + (i - 1) * 2.5, 0, ${z} - 5));
      g.tick(1 / 60, 20);
      g.pipeline.render(1, true);
      const p = g.perf();
      const row = { calls: p.render.calls, triangles: p.render.triangles, geometries: p.memory.geometries, inBounds: Math.abs(g.player.pos.z - (${z})) < 3 };
      row.frameBytes = window.__heap((i) => g.pipeline.render(1 + i / 60, true));
      row.tickBytes = window.__heap(() => g.tick(1 / 60, 1));
      return row;
    })()`);
    out.push({ quality, view: name, ...r });
    if (OUT) await page.screenshot(join(resolve(OUT), `${MAP}-${name}-${quality}.png`));
  }
  // allocation in a fight, where the counts vary from run to run; frames are drawn between ticks
  const fight = await page.evaluate(`(() => {
    const g = window.__game;
    g.pipeline.setQuality('${quality}');
    g.raw.reset(); g.skipToWave(5); g.godMode(true);
    g.tick(1 / 60, 240);
    g.pipeline.render(1, true);
    const p = g.perf();
    const row = { calls: p.render.calls, triangles: p.render.triangles, geometries: p.memory.geometries, enemies: g.enemies.length };
    row.tickBytes = window.__heap(() => g.tick(1 / 60, 1));
    const both = window.__heap((i) => { g.tick(1 / 60, 1); g.pipeline.render(5 + i / 60, true); });
    row.frameBytes = both === null || row.tickBytes === null ? null : both - row.tickBytes;
    return row;
  })()`);
  out.push({ quality, view: 'wave-5-fight', ...fight });
}
console.log(`map: ${MAP}`);
console.table(out);
if (page.errors.length) console.log('console errors:', page.errors);
await page.close();
