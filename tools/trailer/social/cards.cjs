// Renders the title band for each clip, and the end slate, in both formats (see build.py).
const { chromium } = require('playwright');
const path = require('path');
const clips = require('./clips.json');
const OUT = process.argv[2];
(async () => {
  const b = await chromium.launch();
  for (const [fmt, w, h] of [['vertical', 1080, 1920], ['square', 1080, 1080]]) {
    const p = await b.newPage({ viewport: { width: w, height: h } });
    await p.goto('file://' + path.join(__dirname, 'cards.html'));
    await p.waitForFunction('window.ready');
    await p.evaluate(() => document.fonts.ready);
    for (const c of clips) {
      await p.evaluate((c) => window.card(c), c);
      await p.screenshot({ path: path.join(OUT, `${fmt}-${c.id}.png`), omitBackground: true });
    }
    await p.evaluate(() => window.card({ slate: true }));
    await p.waitForTimeout(300);
    await p.screenshot({ path: path.join(OUT, `${fmt}-slate.png`) });
    await p.close();
  }
  await b.close();
})();
