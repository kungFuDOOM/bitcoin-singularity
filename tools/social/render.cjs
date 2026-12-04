// Renders the social images into social/. Run: node tools/social/render.cjs  (needs Playwright with Chromium)
const { chromium } = require('playwright');
const path = require('node:path');
const fs = require('node:fs');

(async () => {
const here = __dirname;
const out = path.resolve(here, '../../social');
fs.mkdirSync(out, { recursive: true });
const jobs = [
  ['pfp.html', '', 1000, 1000, 'pfp.png'],
  ['pfp.html', '?laser=1', 1000, 1000, 'pfp-laser-eyes.png'],
  ['banner.html', '', 1500, 500, 'banner.png'],
];
const browser = await chromium.launch({ args: ['--allow-file-access-from-files'] });
for (const [file, q, w, h, name] of jobs) {
  const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
  page.on('pageerror', e => console.error(name, e.message));
  await page.goto('file://' + path.join(here, file) + q);
  await page.waitForSelector('body[data-ready="1"]', { timeout: 15000 });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: path.join(out, name) });
  console.log('wrote social/' + name);
  await page.close();
}
await browser.close();
})();
