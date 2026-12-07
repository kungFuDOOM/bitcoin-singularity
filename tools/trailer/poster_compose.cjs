/*
 * Lays the poster text over an in-engine still: node tools/trailer/poster_compose.cjs <still> <out.png> [width height]
 * The still comes from poster.cjs; it is scaled to cover the poster, so a 2:3 still also fills a 4:5 crop.
 */
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');
const [still, out, w = '1440', h = '2160'] = process.argv.slice(2);
(async () => {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ viewport: { width: +w, height: +h }, deviceScaleFactor: 1 });
    await page.goto('file://' + path.join(__dirname, 'poster.html'));
    await page.evaluate(() => document.fonts.ready);
    const data = 'data:image/png;base64,' + fs.readFileSync(still).toString('base64');
    await page.evaluate((d) => window.poster(d), data);
    await page.waitForTimeout(300);
    await page.screenshot({ path: out });
  } finally { await browser.close(); }
})();
