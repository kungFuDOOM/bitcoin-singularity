#!/usr/bin/env node
/*
 * Renders the game trailer: in-engine footage, the game's own score and sound effects, titles.
 *
 *   node tools/trailer/make_trailer.cjs [--cut trailer|gameplay] [--preview] [--shots a,b] [--workers 2] [--skip-capture]
 *                                       [--work DIR] [--out FILE]
 *
 * 1. Renders the score with the game's music engine (music.html) and reads back when each
 *    drop lands; the edit is cut to those times.
 * 2. Captures every shot in headless Chromium at 1920x1080, 30 fps, frame by frame
 *    (director.js), logging the sound effects each shot plays.
 * 3. Replays those effects offline through the game's effects engine.
 * 4. Draws titles and the end card (overlay.html) as transparent frames.
 * 5. Muxes it all with ffmpeg.
 *
 * Needs ffmpeg, Playwright and Chromium. Software WebGL takes about 3.5 s a frame per worker, so a full
 * render is roughly 50 minutes with 2 workers. --preview draws three small stills per shot.
 */
const { chromium } = require('playwright');
const { spawn, execFileSync } = require('child_process');
const fs = require('fs');
const net = require('net');
const path = require('path');

const ROOT = path.resolve(__dirname, '../..');
const FPS = 30;
const arg = (name, fallback) => { const i = process.argv.indexOf(`--${name}`); return i > 0 ? process.argv[i + 1] : fallback; };
const flag = (name) => process.argv.includes(`--${name}`);
const PREVIEW = flag('preview');
const CORE_BAR = 2; // 120 BPM

/**
 * The cuts. Each has a score (drops into wave levels, then the victory sting WIN_BARS bars of
 * the climax later), a shot list as [name, end time] (each shot starts where the last ended,
 * times come from when the drops land: I1, I3, I5, I6 and W for the sting) and an end card.
 */
const CUTS = {
  /** 64 s: cold open, montage, core fight, end card. */
  trailer: {
    file: 'bitcoin-vs-the-singularity-trailer.mp4',
    score: { seconds: 65, drops: [[1, 12], [3, 22], [5, 32], [6, 40.5]] },
    winBars: 7, endCard: 9.25, captions: true,
    edit: (c) => [
      ['opening', 4.5], ['core', 9.0], ['squad', c.I1],
      ['wave1', c.I1 + 2.5], ['sentinel', c.I1 + 5.0], ['squadfire', c.I1 + 7.5], ['kill', c.I3],
      ['phase', c.I3 + 2.4], ['overcharge', c.I3 + 4.8], ['orbit', c.I3 + 7.2], ['decrypt', c.I5],
      ['sentkill', c.I5 + (c.I6 - c.I5) * 0.27], ['charge', c.I5 + (c.I6 - c.I5) * 0.54],
      ['slide', c.I5 + (c.I6 - c.I5) * 0.77], ['shield', c.I6],
      ['corefps', c.I6 + 2 * CORE_BAR], ['coreorbit', c.I6 + 4 * CORE_BAR], ['corelow', c.I6 + 5 * CORE_BAR], ['coredeath', c.W],
    ],
  },
  /** About 50 s on HASH BEACH: the landing, the push up the sand and over the bluffs, the core bunker. */
  beach: {
    file: 'bitcoin-vs-the-singularity-hash-beach-trailer.mp4',
    map: 'beach',
    score: { seconds: 56, drops: [[1, 8.0], [3, 18.6], [5, 29.2], [6, 38.8]] },
    winBars: 5, endCard: 5.5, captions: false, cardPace: 0.7, waves: 9,
    url: 'playbvs.xyz', how: 'SOLO OR 4-PLAYER ONLINE CO-OP · PC · CONTROLLER · PHONE',
    tagQ: 'NEW MAP · HASH BEACH', tagS: 'Operation Genesis Block. Brutal: bring a squad.',
    edit: (c) => [
      ['b_sea', 3.9],
      ['b_craft', c.I1 + 3.0, { label: [1, 'COLD WALLET SHORE', c.I1 + 0.9 - 3.9] }],
      ['b_flats', c.I1 + 5.9, { label: [2, 'TANK TRAP FLATS'] }],
      ['b_seawall', c.I1 + 8.2, { label: [3, 'SEED PHRASE SEAWALL'] }],
      ['b_dunes', c.I3, { label: [4, 'MEMPOOL DUNES'] }],
      ['b_bluff', c.I3 + 3.6, { label: [5, 'BLUFF NODE'] }],
      ['b_trench', c.I3 + 6.8, { label: [6, 'TRENCH LEDGER'] }],
      ['b_pillbox', c.I5, { label: [7, 'PILLBOX RIDGE'] }],
      ['b_hill', c.I5 + 5.0, { label: [8, 'HALVING HILL'] }],
      ['b_bunker', c.I6, { label: [9, 'CORE BUNKER'] }],
      ['b_shield', c.I6 + 1.5 * CORE_BAR], ['b_corefps', c.I6 + 3.5 * CORE_BAR], ['b_orbit', c.W - 1.4], ['b_kill', c.W],
    ],
    kickers: (c) => [
      [0.5, 3.75, 'Operation<br /><em>Genesis Block</em>', ''],
      [c.s.b_pillbox[0] + 2.55, c.s.b_pillbox[1] + 0.15, 'Brutal.<br />Bring a <em>squad</em>', 'red'], // after the district card
    ],
  },
  /** 50 s: the push north through all ten districts, a Warden, the core. Labels name each district. */
  push: {
    file: 'bitcoin-vs-the-singularity-ten-waves-trailer.mp4',
    score: { seconds: 52, drops: [[1, 4.2], [3, 14.6], [5, 25.4], [6, 35.4]] },
    winBars: 5, endCard: 5.5, captions: false, cardPace: 0.7,
    url: 'playbvs.xyz', how: 'SOLO OR 4-PLAYER ONLINE CO-OP · PC · CONTROLLER · PHONE',
    edit: (c) => [
      ['p_open', c.I1],
      ['p_genesis', c.I1 + 3.4, { label: [1, 'GENESIS ROW'] }],
      ['p_hash', c.I1 + 7.0, { label: [5, 'HASH ALLEY'] }],
      ['p_mempool', c.I3, { label: [6, 'MEMPOOL YARDS'] }],
      ['p_bridge', c.I3 + 4.0, { label: [7, 'HALVING BRIDGE'] }],
      ['p_cold', c.I3 + 7.4, { label: [8, 'COLD STORAGE'] }],
      ['p_warden', c.I5],
      ['p_wardenfight', c.I5 + 5.0, { label: [9, 'ORPHAN BLOCKS'] }],
      ['p_gate', c.I6, { label: [10, 'CORE GATE'] }],
      ['p_shield', c.I6 + 1.5 * CORE_BAR], ['p_corefps', c.I6 + 3.5 * CORE_BAR], ['p_orbit', c.W - 1.4], ['p_kill', c.W],
    ],
    kickers: (c) => [
      [0.7, 1.95, 'Ten <em>waves</em>', ''],
      [2.05, 3.3, 'Ten <em>districts</em>', 'cyan'],
      [3.4, c.I1 - 0.06, 'One <em>core</em>', 'red'],
      [c.s.p_warden[0] + 0.15, c.s.p_warden[1] - 0.05, 'Face the<br /><em>Warden</em>', 'red'],
    ],
  },
  /** 30 s of first-person play with real movement: fights on the move, overwhelmed, the escape, the comeback. */
  survival: {
    file: 'bitcoin-vs-the-singularity-survival-trailer.mp4',
    score: { seconds: 32, drops: [[4, 0.35], [5, 10.4], [6, 18.2]] },
    winBars: 4, endCard: 3.8, captions: false, cardPace: 0.55,
    edit: (c) => [
      ['m_run', c.I4 + 3.0], ['m_strafe', c.I4 + 5.8], ['m_reload', c.I5],
      ['m_swarm', c.I5 + 4.2], ['m_escape', c.I6],
      ['m_turn', c.I6 + 2 * CORE_BAR], ['m_wipe', c.W],
    ],
  },
  /** 30 s, nearly all first-person play: straight in on WAVE 3, then wave 5, the core, a short end card. */
  gameplay: {
    file: 'bitcoin-vs-the-singularity-gameplay-trailer.mp4',
    score: { seconds: 32, drops: [[3, 0.35], [5, 10.4], [6, 18.2]] },
    winBars: 4, endCard: 3.8, captions: false, cardPace: 0.55,
    edit: (c) => [
      ['g_qubit', c.I3 + 3.3], ['g_east', c.I3 + 6.5], ['g_sentinel', c.I5],
      ['g_wave5', c.I5 + (c.I6 - c.I5) * 0.52], ['g_phase', c.I6],
      ['g_core', c.I6 + 2 * CORE_BAR], ['g_kill', c.W],
    ],
  },
};
const CUT = CUTS[arg('cut', 'trailer')];
const WORK = path.resolve(arg('work', path.join(ROOT, '..', `bitcoin-singularity-${arg('cut', 'trailer')}`)));
const OUT = path.resolve(arg('out', path.join(ROOT, 'trailer', CUT.file)));
const WORKERS = +arg('workers', 2);
const ONLY = arg('shots', '') ? arg('shots').split(',') : null;
const [W, H] = PREVIEW ? [960, 540] : [1920, 1080];
const SCORE = CUT.score;
/** Cinematic (third-person) shots, whose effects sit further back in the mix. */
const CINE = new Set(['b_sea', 'b_dunes', 'b_pillbox', 'b_shield', 'b_orbit', 'p_open', 'p_mempool', 'p_warden', 'p_shield', 'p_orbit', 'opening', 'core', 'squad', 'sentinel', 'squadfire', 'phase', 'orbit', 'charge', 'shield', 'coreorbit', 'corelow']);

const log = (...a) => console.log(new Date().toISOString().slice(11, 19), ...a);
const freePort = () => new Promise((res) => { const s = net.createServer(); s.listen(0, '127.0.0.1', () => { const p = s.address().port; s.close(() => res(p)); }); });
const ffmpeg = (args, input) => execFileSync('ffmpeg', ['-y', '-v', 'error', ...args], { input, maxBuffer: 1 << 30, stdio: [input ? 'pipe' : 'ignore', 'inherit', 'inherit'] });
const writePcm = (b64, rate, file) => ffmpeg(['-f', 'f32le', '-ar', String(rate), '-ac', '2', '-i', 'pipe:0', '-c:a', 'pcm_f32le', file], Buffer.from(b64, 'base64'));

async function main() {
  fs.mkdirSync(WORK, { recursive: true });
  const port = await freePort();
  const server = spawn(process.execPath, [path.join(ROOT, 'node_modules/vite/bin/vite.js'), '--port', String(port), '--strictPort', '--host', '127.0.0.1'], { cwd: ROOT, stdio: 'ignore' });
  const base = `http://127.0.0.1:${port}`;
  for (let i = 0; i < 100; i++) {
    const up = await new Promise((res) => { const s = net.connect(port, '127.0.0.1', () => { s.end(); res(true); }); s.on('error', () => res(false)); });
    if (up) break;
    await new Promise((r) => setTimeout(r, 200));
  }
  const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'] });
  const errors = [];
  const watch = (page, tag) => {
    page.on('pageerror', (e) => errors.push(`${tag}: ${e.message}`));
    page.on('console', (m) => { if (m.type() === 'error') errors.push(`${tag}: ${m.text()}`); });
  };
  try {
    /* 1. score */
    const audioPage = await browser.newPage();
    watch(audioPage, 'audio');
    await audioPage.goto(`${base}/tools/trailer/music.html`);
    await audioPage.waitForFunction('window.ready');
    let cues = { drops: SCORE.drops };
    const probe = await audioPage.evaluate((plan) => window.render(plan), { ...SCORE, win: 0 });
    cues = {};
    for (const m of probe.marks) if (m.kind === 'impact') cues[`I${m.level}`] = m.t;
    const Wt = cues.I6 + CUT.winBars * CORE_BAR;
    Object.assign(cues, { W: Wt, end: Wt + CUT.endCard, captions: CUT.captions, cardPace: CUT.cardPace || 1 });
    const score = await audioPage.evaluate((plan) => window.render(plan), { ...SCORE, win: Wt });
    log('score cues', JSON.stringify(score.marks.map((m) => [m.kind, +m.t.toFixed(3)])));
    if (!PREVIEW) writePcm(score.pcm, score.rate, path.join(WORK, 'score.wav'));

    /* 2. footage */
    const shots = [];
    let from = 0;
    for (const [name, end, extra = {}] of CUT.edit(cues)) {
      const f0 = Math.round(from * FPS), f1 = Math.round(end * FPS);
      shots.push({ name, start: from, end, f0, frames: f1 - f0, extra });
      from = end;
    }
    cues.s = Object.fromEntries(shots.map((s) => [s.name, [s.start, s.end]]));
    cues.labels = shots.filter((s) => s.extra.label).map((s) => { const [n, name, delay = 0] = s.extra.label; return [s.start + delay, s.end, n, name]; });
    cues.kickers = CUT.kickers ? CUT.kickers(cues) : [];
    if (CUT.url) cues.url = CUT.url;
    if (CUT.how) cues.how = CUT.how;
    for (const k of ['tagQ', 'tagS', 'waves']) if (CUT[k]) cues[k] = CUT[k];
    fs.writeFileSync(path.join(WORK, 'cues.json'), JSON.stringify(cues, null, 1));
    const director = path.join(__dirname, 'director.js');

    const capture = async (shot) => {
      const dir = path.join(WORK, PREVIEW ? 'preview' : 'frames', PREVIEW ? '' : shot.name);
      fs.mkdirSync(dir, { recursive: true });
      const ctx = await browser.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
      const page = await ctx.newPage();
      watch(page, shot.name);
      await page.addInitScript(() => {
        let cb = null, stamp = 0;
        window.requestAnimationFrame = (f) => { cb = f; return 1; };
        window.cancelAnimationFrame = () => { cb = null; };
        window.__step = (ms) => { stamp += ms; const f = cb; cb = null; if (f) f(stamp); return !!f; };
      });
      // the dev server can be slow to answer while the other workers render: be patient, and try again
      for (let tries = 0; ; tries++) {
        try { await page.goto(`${base}/?shot=trailer${CUT.map ? `&map=${CUT.map}` : ''}`, { timeout: 180000 }); break; } catch (e) { if (tries >= 2) throw e; log(`${shot.name}: page load retry`); }
      }
      for (let i = 0; i < 2000; i++) {
        const up = await page.evaluate(() => { window.__step(16); return !!(window.__game && window.__game.state === 'playing'); });
        if (up) break;
        await page.waitForTimeout(50);
      }
      // let the first frames settle (shader compiles, shadow maps)
      for (let i = 0; i < 3; i++) await page.evaluate(() => window.__step(16));
      await page.addScriptTag({ path: director });
      await page.evaluate(([n, c, at]) => window.__trailer.setup(n, c, at), [shot.name, shot.frames, { start: shot.start, cues }]);
      const wanted = PREVIEW ? [0, Math.floor(shot.frames / 2), shot.frames - 1] : [...Array(shot.frames).keys()];
      let sfx = [];
      const t0 = Date.now();
      for (const [j, i] of wanted.entries()) {
        const last = j === wanted.length - 1;
        const got = await page.evaluate(([f, l]) => window.__trailer.frame(f, l), [i, last]);
        if (got) sfx = got;
        const file = PREVIEW ? path.join(dir, `${shot.name}-${i}.jpg`) : path.join(dir, `${String(i).padStart(4, '0')}.jpg`);
        await page.screenshot({ path: file, type: 'jpeg', quality: PREVIEW ? 80 : 94 });
      }
      await ctx.close();
      log(`${shot.name}: ${wanted.length} frames in ${((Date.now() - t0) / 1000).toFixed(0)} s`);
      return sfx.map(([t, ...rest]) => [shot.start + t, ...rest, shot.name]);
    };

    const todo = shots.filter((s) => !ONLY || ONLY.includes(s.name));
    const sfxFile = path.join(WORK, 'sfx.json');
    const sfxByShot = fs.existsSync(sfxFile) ? JSON.parse(fs.readFileSync(sfxFile, 'utf8')) : {};
    if (!flag('skip-capture')) {
      const queue = [...todo];
      await Promise.all(Array.from({ length: WORKERS }, async () => {
        while (queue.length) {
          const shot = queue.shift();
          const events = await capture(shot);
          if (!PREVIEW) { sfxByShot[shot.name] = events; fs.writeFileSync(sfxFile, JSON.stringify(sfxByShot)); }
        }
      }));
    }
    if (PREVIEW) { log(`previews in ${path.join(WORK, 'preview')}`); return; }

    /* 3. sound effects */
    const cine = CINE;
    const events = shots.flatMap((s) => (sfxByShot[s.name] || [])
      .filter(([t]) => t < s.end)
      .map(([t, name, vol, pan]) => [t, name, vol * (cine.has(s.name) ? 0.55 : 1), pan]));
    log(`${events.length} sound effects`);
    const fx = await audioPage.evaluate(([e, s]) => window.renderSfx(e, s), [events, cues.end + 1]);
    writePcm(fx.pcm, fx.rate, path.join(WORK, 'sfx.wav'));

    /* 4. titles */
    const ovDir = path.join(WORK, 'overlay');
    fs.rmSync(ovDir, { recursive: true, force: true });
    fs.mkdirSync(ovDir, { recursive: true });
    const ov = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
    watch(ov, 'overlay');
    await ov.goto(`${base}/tools/trailer/overlay.html`);
    await ov.waitForFunction('window.ready');
    await ov.evaluate(() => document.fonts.ready);
    log('overlay font:', await ov.evaluate(() => (document.fonts.check('900 40px "Barlow Condensed"') ? 'Barlow Condensed' : 'fallback')));
    await ov.evaluate((c) => window.setup(c), cues);
    const total = Math.round(cues.end * FPS);
    const blank = path.join(ovDir, 'blank.png');
    await ov.evaluate(() => { document.body.style.visibility = 'hidden'; });
    await ov.screenshot({ path: blank, omitBackground: true });
    await ov.evaluate(() => { document.body.style.visibility = 'visible'; });
    for (let i = 0; i < total; i++) {
      const file = path.join(ovDir, `${String(i).padStart(5, '0')}.png`);
      const visible = await ov.evaluate((t) => window.draw(t), i / FPS);
      if (visible) await ov.screenshot({ path: file, omitBackground: true });
      else fs.symlinkSync(blank, file);
    }
    log(`${total} overlay frames`);

    /* 5. edit */
    const seq = path.join(WORK, 'sequence');
    fs.rmSync(seq, { recursive: true, force: true });
    fs.mkdirSync(seq);
    const black = path.join(WORK, 'black.jpg');
    ffmpeg(['-f', 'lavfi', '-i', 'color=c=black:s=1920x1080', '-frames:v', '1', black]);
    for (let i = 0; i < total; i++) {
      const s = shots.find((x) => i >= x.f0 && i < x.f0 + x.frames);
      let src = black;
      if (s) {
        const f = path.join(WORK, 'frames', s.name, `${String(i - s.f0).padStart(4, '0')}.jpg`);
        if (fs.existsSync(f)) src = f;
      }
      fs.symlinkSync(src, path.join(seq, `${String(i).padStart(5, '0')}.jpg`));
    }
    fs.mkdirSync(path.dirname(OUT), { recursive: true });
    const end = cues.end.toFixed(3);
    ffmpeg([
      '-framerate', String(FPS), '-i', path.join(seq, '%05d.jpg'),
      '-framerate', String(FPS), '-i', path.join(ovDir, '%05d.png'),
      '-i', path.join(WORK, 'score.wav'), '-i', path.join(WORK, 'sfx.wav'),
      '-filter_complex',
      // a touch of denoise: the game's film grain otherwise eats most of the bitrate
      `[0:v]hqdn3d=1.2:1.2:2.5:2.5[g];[g][1:v]overlay=format=auto,format=yuv420p[v];` +
      `[2:a]volume=0.9[m];[3:a]volume=${arg('sfx', '0.7')}[s];` +
      `[m][s]amix=inputs=2:normalize=0,afade=t=out:st=${(cues.end - 1.2).toFixed(3)}:d=1.2,volume=0.85,alimiter=limit=0.8:level=false[a]`,
      '-map', '[v]', '-map', '[a]', '-t', end,
      '-c:v', 'libx264', '-preset', 'slow', '-crf', '19', '-maxrate', '6M', '-bufsize', '12M', '-pix_fmt', 'yuv420p', '-profile:v', 'high',
      '-c:a', 'aac', '-b:a', '256k', '-ar', '48000', '-movflags', '+faststart', OUT,
    ]);
    log(`wrote ${OUT}`);
  } finally {
    if (errors.length) console.log('page errors:\n ', [...new Set(errors)].slice(0, 30).join('\n  '));
    await browser.close();
    server.kill();
  }
}

main().catch((e) => { console.error(e); process.exit(1); });
