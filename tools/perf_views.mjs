// Renderer counters (draw calls, triangles) at a few fixed views, for before/after comparisons.
//   npm run build && node tools/perf_views.mjs
import { launch } from './headless.mjs';

const VIEWS = [['start', 0, 40, 0], ['north-node', 0, -18, 0], ['orphan-blocks', -6, -166, 0], ['core-gate', 0, -200, 0]];

const page = await launch();
await page.open('?autostart=1');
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
      return { calls: p.render.calls, triangles: p.render.triangles, geometries: p.memory.geometries, inBounds: Math.abs(g.player.pos.z - (${z})) < 3 };
    })()`);
    out.push({ quality, view: name, ...r });
  }
}
console.table(out);
if (page.errors.length) console.log('console errors:', page.errors);
await page.close();
