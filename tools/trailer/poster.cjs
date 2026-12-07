/*
 * Renders tall in-engine stills for posters: node tools/trailer/poster.cjs <shot> <map> <out dir> [width height]
 * Writes a few candidate frames (one every 0.3 s of game time) as <shot>-<n>.png.
 */
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const net = require('net');
const path = require('path');
const ROOT = path.resolve(__dirname, '../..');
const [shotName, map, out, w = '1440', h = '2160'] = process.argv.slice(2);
const freePort = () => new Promise((res) => { const s = net.createServer(); s.listen(0, '127.0.0.1', () => { const p = s.address().port; s.close(() => res(p)); }); });
(async () => {
  const port = await freePort();
  const server = spawn(process.execPath, [path.join(ROOT, 'node_modules/vite/bin/vite.js'), '--port', String(port), '--strictPort', '--host', '127.0.0.1'], { cwd: ROOT, stdio: 'ignore' });
  await new Promise((r) => setTimeout(r, 4000));
  const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  try {
    const page = await browser.newPage({ viewport: { width: +w, height: +h }, deviceScaleFactor: 1 });
    page.on('pageerror', (e) => console.log('page error:', e.message));
    await page.addInitScript(() => {
      let cb = null, stamp = 0;
      window.requestAnimationFrame = (f) => { cb = f; return 1; };
      window.cancelAnimationFrame = () => { cb = null; };
      window.__step = (ms) => { stamp += ms; const f = cb; cb = null; if (f) f(stamp); return !!f; };
    });
    await page.goto(`http://127.0.0.1:${port}/?shot=trailer&map=${map}`, { timeout: 180000 });
    for (let i = 0; i < 2000; i++) {
      if (await page.evaluate(() => { window.__step(16); return !!(window.__game && window.__game.state === 'playing'); })) break;
      await page.waitForTimeout(50);
    }
    for (let i = 0; i < 3; i++) await page.evaluate(() => window.__step(16));
    await page.addScriptTag({ path: path.join(__dirname, 'director.js') });
    const frames = 60;
    await page.evaluate(([n, c]) => window.__trailer.setup(n, c, { start: 0, cues: {} }), [shotName, frames]);
    if (process.env.PROBE) console.log("probe:", await page.evaluate(process.env.PROBE));
    for (let i = 0; i < frames; i += 9) {
      await page.evaluate((i) => window.__trailer.frame(i, false), i);
      await page.screenshot({ path: path.join(out, `${shotName}-${i}.png`) });
      console.log('frame', i);
    }
  } finally { await browser.close(); server.kill(); }
})();
