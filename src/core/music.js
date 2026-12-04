/**
 * Procedural battle score: a bar-synchronised, layered sequencer in D minor.
 *
 *   level  0 title · 1-5 waves · 6 core (the climax)
 *
 * Layers fade between levels over about a bar, always from a bar line. The same class runs
 * live (lookahead scheduler) and on an OfflineAudioContext (renderOffline, used by
 * tools/render-music.html), so the previews are exactly what the game plays.
 */
import { createBank, unpackBank, hallImpulse, hz } from './musicBank.js';
import { clamp, seeded } from './utils.js';

export const MUSIC_GAIN = 0.25; // music bus, relative to the SFX master
const TICK_MS = 25, LOOKAHEAD = 0.12;
const VOICE_SLOTS = 640; // bookkeeping: includes notes scheduled but not yet sounding
const BPM = [80, 96, 96, 100, 104, 108, 120];

/** Chords: bass root (MIDI) and the intervals of the triad above it. */
const CHORDS = {
  Dm: { root: 38, tri: [0, 3, 7] },
  Bb: { root: 34, tri: [0, 4, 7] },
  Gm: { root: 31, tri: [0, 3, 7] },
  A: { root: 33, tri: [0, 4, 7] },
  Asus: { root: 33, tri: [0, 5, 7] },
  F: { root: 41, tri: [0, 4, 7] },
  C: { root: 36, tri: [0, 4, 7] },
};
const bars = (s) => s.split(' ');
const PROGRESSION = bars('Dm Dm Bb Bb Gm Gm A A');
const TITLE_PROGRESSION = bars('Dm Dm Bb Bb Gm Gm Dm A');
// the climax answers itself with a second eight bars that lift into the relative major
const CORE_PROGRESSION = [...PROGRESSION, ...bars('Bb Bb F F Gm Bb Asus A')];

/** The heroic theme, one entry per bar: [MIDI note, beats] pairs. */
const THEME = [
  [[62, 1.5], [69, 2.5]],
  [[67, 1], [65, 1], [64, 0.5], [65, 0.5], [62, 1]],
  [[65, 1.5], [70, 2.5]],
  [[69, 1], [67, 1], [65, 1], [67, 1]],
  [[67, 1.5], [74, 2.5]],
  [[72, 1], [70, 1], [69, 1], [70, 1]],
  [[69, 2], [76, 2]],
  [[73, 3], [69, 1]],
];
const THEME_LIFT = [
  [[74, 2], [77, 2]],
  [[74, 1.5], [72, 0.5], [70, 2]],
  [[72, 2], [77, 2]],
  [[81, 3], [79, 1]],
  [[79, 2], [74, 1], [79, 1]],
  [[77, 2], [74, 2]],
  [[76, 2], [74, 2]],
  [[76, 2], [73, 2]],
];
const CORE_THEME = [...THEME, ...THEME_LIFT];

/* Sixteenth-note patterns: one character per step, digits are loudness. */
const OSTINATO = [0, 0, 2, 0, 1, 0, 2, 0, 0, 0, 3, 2, 1, 0, 2, 1]; // chord tone, 3 = octave
const ACCENT = '9449449494494494';
const DRUMS = {
  1: { taiko: '9...6...8...6...', hi: '..............4.' },
  2: { taiko: '9.....6.8...6...', low: '9...............', hi: '...3..3....3..45' },
  3: { taiko: '9..5..6.8.65....', low: '9.......7.......', hi: '..3...3...3..346', snare: '....8.......8...' },
  4: { taiko: '9..6..7.8.76..6.', low: '9.......8.....6.', hi: '.34..43..34..456', snare: '....9.......9...', anvil: '............7...' },
  5: { taiko: '9..7..7.9..7..78', low: '9.....7.9.....7.', hi: '4344434443444567', snare: '....9.......9..6', anvil: '....5.......8...' },
  6: { taiko: '9..7..8.9..7..8.', low: '9..6....9..6..78', hi: '5354535453545678', snare: '....9.......9...', anvil: '....7.......8.6.' },
};

/** Layer gains per level. */
const MIX = [
  { drums: 0.5, hats: 0, sub: 0.28, osti: 0, pad: 0.75, high: 0.45, brass: 0.45, choir: 0.5, shimmer: 0 },
  { drums: 0.56, hats: 0, sub: 0.31, osti: 1.3, pad: 0.6, high: 0, brass: 0.55, choir: 0, shimmer: 0 },
  { drums: 0.66, hats: 0.7, sub: 0.36, osti: 0.98, pad: 0.62, high: 0.3, brass: 0.75, choir: 0, shimmer: 0 },
  { drums: 0.7, hats: 0.75, sub: 0.38, osti: 0.95, pad: 0.66, high: 0.4, brass: 0.9, choir: 0.7, shimmer: 0.32 },
  { drums: 0.76, hats: 0.8, sub: 0.4, osti: 0.98, pad: 0.72, high: 0.7, brass: 1.02, choir: 0.9, shimmer: 0.32 },
  { drums: 0.84, hats: 0.95, sub: 0.42, osti: 1.08, pad: 0.76, high: 0.85, brass: 1.1, choir: 1.05, shimmer: 0.38 },
  { drums: 0.94, hats: 1, sub: 0.46, osti: 1.12, pad: 0.88, high: 0.95, brass: 1.4, choir: 1.5, shimmer: 0.32 },
];
const CALM = { drums: 0.5, hats: 0, sub: 0.7, osti: 0.75, brass: 0.6, shimmer: 0.7 };
const OSTI_CUTOFF = [1200, 2300, 3200, 4200, 5600, 7200, 9000];
/** Overall trim per level: the shape of the build. */
const LEVEL_TRIM = [0.62, 0.58, 0.66, 0.74, 0.82, 0.9, 1];

/** layer name → reverb send */
const SENDS = { drums: 0.3, hats: 0.12, sub: 0, osti: 0.24, pad: 0.5, high: 0.55, brass: 0.42, choir: 0.85, shimmer: 0.6, fx: 0.5, sting: 0.55 };

const softClip = (knee) => {
  const curve = new Float32Array(2048);
  for (let i = 0; i < curve.length; i++) {
    const x = (i / (curve.length - 1)) * 2 - 1, a = Math.abs(x);
    curve[i] = Math.sign(x) * (a < knee ? a : knee + (1 - knee) * Math.tanh((a - knee) / (1 - knee)));
  }
  return curve;
};

export class Music {
  /**
   * @param {BaseAudioContext} [ctx] may be attached later, once a user gesture allows audio
   * @param {AudioNode} [destination]
   * @param {{busGain?: number, maxVoices?: number}} [options] maxVoices caps notes sounding at once
   */
  constructor(ctx = null, destination = null, { busGain = MUSIC_GAIN, maxVoices = 112 } = {}) {
    this.busGain = busGain;
    this.maxVoices = maxVoices;
    this.level = 0; // what is playing
    this.target = 0; // what was last asked for
    this.calm = false;
    this.muted = false;
    this.paused = false;
    this.sting = null; // 'win' | 'death' | 'cracked'
    this.ctx = null;
    this.ready = false;
    this.pending = null; // change waiting for a bar line
    this.riser = null;
    this.timer = 0;
    this.offlineTime = null;
    this.solo = null; // Set of layer names, for rendering stems
    this.stats = { steps: 0, notes: 0, dropped: 0, lost: 0, peakVoices: 0, ducks: 0, drops: 0, risers: 0 };
    this.voiceStart = new Float64Array(VOICE_SLOTS);
    this.voiceEnd = new Float64Array(VOICE_SLOTS);
    this.voiceSrc = new Array(VOICE_SLOTS).fill(null);
    this.voiceGain = new Array(VOICE_SLOTS).fill(null);
    if (ctx) this.attach(ctx, destination || ctx.destination);
  }

  get now() { return this.offlineTime ?? this.ctx.currentTime; }
  get ctxState() { return this.ctx?.state ?? 'none'; }
  get barSeconds() { return 240 / BPM[this.level]; }

  /** Builds the mix graph. Instrument buffers follow, a few at a time. */
  attach(ctx, destination, { sync = false } = {}) {
    if (this.ctx) return;
    this.ctx = ctx;
    this.rng = seeded(21000000);
    const gain = (v, to) => { const g = ctx.createGain(); g.gain.value = v; if (to) g.connect(to); return g; };
    const filter = (type, f, q = 0.707, db = 0) => { const n = ctx.createBiquadFilter(); n.type = type; n.frequency.value = f; n.Q.value = q; n.gain.value = db; return n; };
    const chain = (...nodes) => { for (let i = 0; i < nodes.length - 1; i++) nodes[i].connect(nodes[i + 1]); return nodes[0]; };
    this.filterNode = filter;

    // output: mute ← music bus ← duck ← pause level ← pause muffle ← limiter ← glue ← mix
    this.muteGain = gain(this.muted ? 0 : 1, destination);
    this.bus = gain(this.busGain, this.muteGain);
    this.duckGain = gain(1, this.bus);
    this.pauseGain = gain(this.paused ? 0.25 : 1, this.duckGain);
    this.pauseFilter = filter('lowpass', this.paused ? 480 : 20000, 0.5);
    this.pauseFilter.connect(this.pauseGain);
    const limiter = ctx.createWaveShaper();
    limiter.curve = softClip(0.62);
    const ceiling = gain(0.9, this.pauseFilter);
    limiter.connect(ceiling);
    const glue = ctx.createDynamicsCompressor();
    glue.threshold.value = -17; glue.knee.value = 8; glue.ratio.value = 2.6; glue.attack.value = 0.018; glue.release.value = 0.22;
    const makeup = gain(0.82, limiter);
    glue.connect(makeup);
    this.trim = gain(LEVEL_TRIM[this.level]);
    this.mix = gain(0.9);
    chain(this.mix, filter('highpass', 36), filter('highpass', 32), filter('lowshelf', 90, 0.7, -5), filter('peaking', 330, 0.8, -1), filter('peaking', 1500, 0.6, 4), filter('highshelf', 4800, 0.7, 6.5), this.trim, glue);

    this.reverb = ctx.createConvolver();
    this.reverb.buffer = hallImpulse(ctx);
    const wet = gain(0.95, this.mix);
    this.reverb.connect(wet);
    const reverbIn = gain(1);
    chain(reverbIn, filter('highpass', 130), this.reverb);

    this.layers = {};
    for (const name of Object.keys(SENDS)) {
      const input = gain(name === 'fx' || name === 'sting' ? 1 : 0);
      let out = input;
      if (name === 'osti') { this.ostiFilter = filter('lowpass', OSTI_CUTOFF[this.level], 0.8); input.connect(this.ostiFilter); out = this.ostiFilter; }
      if (name === 'pad') { const f = filter('lowpass', 4200, 0.5); input.connect(f); out = f; }
      // stings bypass the level trim so a win or loss is equally big from any wave
      out.connect(name === 'sting' ? glue : this.mix);
      if (SENDS[name]) out.connect(gain(SENDS[name], reverbIn));
      this.layers[name] = input;
    }

    // dotted echo for the quantum shimmer
    this.echo = ctx.createDelay(1);
    this.echo.delayTime.value = 0.42;
    const feedback = gain(0.38, this.echo);
    this.echo.connect(filter('highpass', 1500)).connect(feedback);
    this.echo.connect(this.layers.shimmer);

    const finish = (bank) => {
      for (const name of ['strings', 'brass', 'ah', 'oh', 'spic']) bank[name].sort((a, b) => a.midi - b.midi);
      this.bank = bank;
      this.ready = true;
      this.restartGrid();
      if (!sync) { this.timer = setInterval(() => this.pump(), TICK_MS); this.pump(); }
    };
    /** Without a worker: build here, a few instruments per macrotask. */
    const build = () => {
      const { bank, jobs } = createBank(ctx);
      if (sync) { for (const j of jobs) j(); finish(bank); return; }
      let i = 0;
      const step = () => {
        const until = performance.now() + 12;
        do jobs[i++](); while (i < jobs.length && performance.now() < until);
        if (i < jobs.length) setTimeout(step, 4); else finish(bank);
      };
      setTimeout(step, 0);
    };
    if (sync) build();
    else this.prepare().then((data) => (data ? finish(unpackBank(ctx, data)) : build()));
  }

  /** Starts synthesising the instruments in a worker; safe to call before any user gesture. */
  prepare() {
    return (this.prepared ||= new Promise((resolve) => {
      try {
        const worker = new Worker(new URL('./musicWorker.js', import.meta.url), { type: 'module' });
        const done = (data) => { worker.terminate(); resolve(data); };
        worker.onmessage = (e) => done(e.data);
        worker.onerror = (e) => { e.preventDefault(); done(null); };
      } catch { resolve(null); }
    }));
  }

  /* ───────────── public controls ───────────── */

  /** Moves to a level from the next bar line (the next beat when leaving the title). */
  setIntensity(level, { calm = false } = {}) {
    level = clamp(level | 0, 0, 6);
    const fresh = this.sting !== null;
    this.target = level;
    this.cancelRiser();
    if (!this.ready || fresh) {
      this.level = level; this.calm = calm; this.pending = null;
      if (fresh) { this.sting = null; if (this.ready) { this.fade(this.layers.sting, 0, this.now, 0.12); this.flush(this.now, 0.3); this.restartGrid(); } }
      return;
    }
    if (level === this.level && calm === this.calm && !this.pending) return;
    this.pending = { level, calm, beat: this.level === 0 && level > 0, after: 0, impact: false };
  }

  /** Between waves: hold the level but thin the percussion. */
  intermission() { this.setIntensity(this.target, { calm: true }); }

  /** Call every frame of a countdown; starts the build into wave `n` when it is close enough. */
  countdown(n, seconds) {
    if (!this.live() || this.riser || this.sting || this.paused) return;
    const span = (2 * 240) / BPM[clamp(n, 1, 6)];
    if (seconds > span || seconds < 0.8) return;
    this.startRiser(this.now + 0.03, this.now + seconds, n);
  }

  waveStart(n) { this.drop(clamp(n, 1, 5)); }
  core() { if (this.target !== 6 || this.sting) this.drop(6); }

  win() { this.playSting('win'); }
  lose(kind = 'death') { this.playSting(kind === 'cracked' ? 'cracked' : 'death'); }

  pause(on) {
    on = !!on;
    if (on === this.paused) return;
    this.paused = on;
    if (!this.ctx) return;
    // the countdown stops with the game, so the build is restarted on return
    if (on) this.cancelRiser();
    const t = this.ctx.currentTime;
    this.fade(this.pauseGain, on ? 0.25 : 1, t, 0.09);
    this.fade(this.pauseFilter.frequency, on ? 480 : 20000, t, on ? 0.09 : 0.14);
  }

  setMuted(on) {
    on = !!on;
    if (on === this.muted) return;
    this.muted = on;
    if (!this.ctx) return;
    const g = this.muteGain.gain, t = this.ctx.currentTime;
    g.cancelScheduledValues(t);
    g.setValueAtTime(g.value, t);
    g.linearRampToValueAtTime(on ? 0 : 1, t + 0.06);
    if (!on && this.ready && !this.sting) { this.flush(t, 0.05); this.restartGrid(); this.pump(); }
  }

  /** Sidechain-style dip under a loud effect. amount is 0..1. */
  duck(amount) {
    if (!this.live() || this.sting || amount < 0.04) return;
    const t = this.ctx.currentTime;
    if (t < (this.duckUntil || 0) && amount <= this.duckAmount) return;
    this.duckUntil = t + 0.12; this.duckAmount = amount;
    this.stats.ducks++;
    const g = this.duckGain.gain;
    g.cancelScheduledValues(t);
    g.setTargetAtTime(1 - 0.55 * Math.min(1, amount), t, 0.012);
    g.setTargetAtTime(1, t + 0.14, 0.22);
  }

  /** A tiny stutter of crushed blips, for a Phase Drone jumping. */
  glitch() {
    if (!this.live() || this.sting || this.level < 3 || this.now < (this.glitchAt || 0)) return;
    this.glitchAt = this.now + 0.6;
    this.duck(0.2);
    for (let i = 0; i < 5; i++) this.shot('blip', 'fx', this.now + 0.02 + i * 0.038, 0.09, 0.6 + this.rng() * 1.3, this.rng() * 1.4 - 0.7);
  }

  /* ───────────── scheduler ───────────── */

  live() { return this.ready && !this.muted && (this.offlineTime !== null || this.ctx.state === 'running'); }

  restartGrid() {
    this.next = this.now + 0.08;
    this.step = 0;
    this.bar = 0;
    // a change asked for while idle (muted, suspended) takes effect now rather than being lost
    if (this.pending) { this.level = this.pending.level; this.calm = this.pending.calm; this.pending = null; }
    this.applyMix(this.next, 0.25);
  }

  pump() {
    if (!this.live() || this.sting) return;
    const now = this.now;
    // after a stall, rejoin the grid instead of firing every missed step at once
    if (this.next < now - 0.01) {
      const sixteenth = 15 / BPM[this.level], missed = Math.ceil((now + 0.02 - this.next) / sixteenth);
      this.next += missed * sixteenth;
      this.step += missed;
      this.bar += Math.floor(this.step / 16);
      this.step %= 16;
    }
    while (this.next < now + LOOKAHEAD) {
      const p = this.pending;
      if (p && this.next >= p.after - 0.001 && (this.step === 0 || (p.beat && this.step % 4 === 0))) this.apply(p, this.next);
      this.playStep(this.next);
      this.next += 15 / BPM[this.level];
      this.stats.steps++;
      if (++this.step === 16) { this.step = 0; this.bar++; }
    }
  }

  apply(p, t) {
    this.pending = null;
    const moved = p.level !== this.level;
    this.level = p.level; this.calm = p.calm;
    this.step = 0;
    if (moved || p.impact) {
      this.bar = 0;
      this.flush(t, p.impact ? 0.14 : 0.5);
    }
    this.applyMix(t, p.impact ? 0.12 : this.barSeconds / 3);
    if (p.impact) { this.cancelRiser(t); this.impact(t); }
  }

  applyMix(t, tc) {
    for (const [name, v] of Object.entries(MIX[this.level])) this.fade(this.layers[name].gain, this.solo && !this.solo.has(name) ? 0 : v * (this.calm ? CALM[name] ?? 1 : 1), t, tc);
    if (this.solo) this.layers.fx.gain.value = this.solo.has('fx') ? 1 : 0;
    this.fade(this.trim.gain, LEVEL_TRIM[this.level], t, tc);
    this.fade(this.ostiFilter.frequency, OSTI_CUTOFF[this.level] * (this.calm ? 0.6 : 1), t, tc);
    this.fade(this.echo.delayTime, 45 / BPM[this.level], t, 0.05);
  }

  fade(param, value, t, tc) {
    const p = param.gain || param;
    p.cancelScheduledValues(t);
    p.setTargetAtTime(value, t, tc);
  }

  /** Wave start: build to the next downbeat, hit it, and be in the new level from there. */
  drop(level) {
    const wasSting = this.sting !== null;
    this.target = level;
    if (!this.ready || wasSting) { this.setIntensity(level); return; }
    const built = this.riser !== null;
    // land on the next beat if the countdown already built up, otherwise build for about a bar first
    const after = this.now + (built ? 0 : 1.6);
    const sixteenth = 15 / BPM[this.level];
    let at = this.next, s = this.step;
    while (s % 4 || at < after - 0.001) { at += sixteenth; s++; }
    if (!built && this.live()) this.startRiser(this.now + 0.03, at, level);
    this.pending = { level, calm: false, beat: true, after: at - 0.002, impact: true };
  }

  /* ───────────── voices ───────────── */

  /**
   * Claims a voice slot for a note starting at t, or -1 when too many would be sounding.
   * Ornaments give way first, and brass, impacts and stings get headroom above the cap,
   * so a busy phone never loses the theme or a downbeat.
   */
  slot(t, ornament = false, layer = '') {
    const share = ornament ? 0.72 : layer === 'brass' || layer === 'fx' || layer === 'sting' ? 1.3 : 1;
    let free = -1, busy = 0;
    const now = this.now;
    for (let i = 0; i < VOICE_SLOTS; i++) {
      if (this.voiceEnd[i] <= now) { this.voiceSrc[i] = this.voiceGain[i] = null; if (free < 0) free = i; }
      else if (this.voiceEnd[i] > t && this.voiceStart[i] <= t) busy++;
    }
    if (free < 0 || busy >= this.maxVoices * share) {
      this.stats.dropped++;
      if (!ornament) this.stats.lost++;
      return -1;
    }
    if (busy + 1 > this.stats.peakVoices) this.stats.peakVoices = busy + 1;
    return free;
  }

  hold(i, src, gain, start, end) { this.voiceSrc[i] = src; this.voiceGain[i] = gain; this.voiceStart[i] = start; this.voiceEnd[i] = end; this.stats.notes++; }

  /** Releases every held note at time t (sections cut off at a drop or a sting). */
  flush(t, release) {
    for (let i = 0; i < VOICE_SLOTS; i++) {
      const g = this.voiceGain[i];
      if (!g || this.voiceEnd[i] <= t + release) continue;
      // notes still in the future are cancelled outright; sounding ones fade on their cut gain
      const future = this.voiceStart[i] >= t, stop = future ? t : t + release * 1.5;
      if (!future) g.gain.setTargetAtTime(0, t, release / 4);
      try { this.voiceSrc[i].stop(stop); } catch { /* already stopped */ }
      this.voiceEnd[i] = stop;
    }
  }

  panned(node, pan, to) {
    if (!pan) { node.connect(to); return; }
    const p = this.ctx.createStereoPanner();
    p.pan.value = pan;
    node.connect(p).connect(to);
  }

  /** Plays a one-shot from the bank. */
  shot(name, layer, t, vel, rate = 1, pan = 0, to = this.layers[layer], ornament = name === 'shaker' || name === 'blip' && layer === 'shimmer') {
    const buffer = this.bank[name];
    const i = this.slot(t, ornament, name === 'boom' ? 'fx' : layer);
    if (i < 0) return;
    const s = this.ctx.createBufferSource(), g = this.ctx.createGain();
    s.buffer = buffer; s.playbackRate.value = rate; g.gain.value = vel;
    s.connect(g); this.panned(g, pan, to);
    s.start(t);
    this.hold(i, s, g, t, t + buffer.duration / rate);
  }

  nearest(section, midi) {
    const list = this.bank[section];
    let best = list[0];
    for (let i = 1; i < list.length; i++) if (Math.abs(list[i].midi - midi) < Math.abs(best.midi - midi)) best = list[i];
    return best;
  }

  /** A spiccato stroke. */
  bow(layer, t, midi, vel, pan = 0, ornament = false) {
    const i = this.slot(t, ornament);
    if (i < 0) return;
    const smp = this.nearest('spic', midi), s = this.ctx.createBufferSource(), g = this.ctx.createGain();
    s.buffer = smp.buffer; s.playbackRate.value = 2 ** ((midi - smp.midi) / 12); g.gain.value = vel;
    s.connect(g); this.panned(g, pan, this.layers[layer]);
    s.start(t + this.rng() * 0.006);
    this.hold(i, s, g, t, t + 0.45);
  }

  /** A held note from a looped section. `open` adds a brass-style filter swell. */
  sustain(section, layer, t, midi, dur, vel, { attack = 0.4, release = 0.6, pan = 0, open = 0, bite = 0.12, bend = 0, to = this.layers[layer] } = {}) {
    const i = this.slot(t, false, layer);
    if (i < 0) return;
    const c = this.ctx, smp = this.nearest(section, midi), s = c.createBufferSource(), g = c.createGain();
    const rate = 2 ** ((midi - smp.midi) / 12);
    s.buffer = smp.buffer; s.loop = true; s.playbackRate.value = rate;
    if (bend) { s.playbackRate.setValueAtTime(rate, t); s.playbackRate.exponentialRampToValueAtTime(rate * 2 ** (bend / 12), t + dur + release); }
    const peak = t + Math.min(attack, dur * 0.9), off = t + dur;
    g.gain.value = 0; // or a start between sample frames can leak one sample at full level
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(vel, peak);
    g.gain.setValueAtTime(vel, off);
    g.gain.linearRampToValueAtTime(0, off + release);
    const cut = c.createGain();
    if (open) {
      const f = this.filterNode('lowpass', 260, 1.1);
      f.frequency.setValueAtTime(260, t);
      f.frequency.exponentialRampToValueAtTime(open, t + bite);
      f.frequency.setTargetAtTime(open * 0.55, t + bite, 0.35);
      f.frequency.setTargetAtTime(300, off, release / 3);
      s.connect(f).connect(g);
    } else s.connect(g);
    g.connect(cut);
    this.panned(cut, pan, to);
    s.start(t, this.rng() * smp.buffer.duration);
    s.stop(off + release + 0.05);
    this.hold(i, s, cut, t, off + release + 0.05);
  }

  horn(t, midi, dur, vel, open = 2400, pan = 0, layer = 'brass') {
    this.sustain('brass', layer, t, midi, Math.max(0.1, dur - 0.07), vel, { attack: 0.06, release: 0.22, open: open * 1.45, bite: Math.min(0.2, dur * 0.4), pan });
  }

  /** The low cinematic blare on a drop. */
  braam(t, midi, dur, vel, layer = 'fx') {
    const c = this.ctx;
    const drive = c.createWaveShaper(), out = c.createGain();
    drive.curve = this.braamCurve ||= Float32Array.from({ length: 1024 }, (_, i) => Math.tanh(((i / 1023) * 2 - 1) * 4));
    out.gain.value = vel;
    const tone = this.filterNode('lowpass', 200, 3);
    tone.frequency.setValueAtTime(160, t);
    tone.frequency.exponentialRampToValueAtTime(2100, t + 0.13);
    tone.frequency.setTargetAtTime(240, t + 0.2, dur * 0.35);
    drive.connect(tone).connect(out).connect(this.layers[layer]);
    for (const [interval, v, pan] of [[-12, 0.55, 0], [0, 0.5, -0.5], [0.12, 0.45, 0.5], [7, 0.22, 0]]) {
      this.sustain('brass', layer, t, midi + interval, dur, v, { attack: 0.05, release: 0.8, pan, to: drive, bend: -0.25 });
    }
  }

  /** Noise sweep, climbing tones and a reverse cymbal that all peak at `end`. */
  startRiser(t, end, level) {
    const c = this.ctx, dur = end - t;
    if (dur < 0.3) return;
    const out = c.createGain();
    out.connect(this.layers.fx);
    const size = 0.55 + level * 0.075;
    out.gain.setValueAtTime(size, t);
    const sources = [];
    const rise = (node, gain, from, to) => {
      const g = c.createGain();
      g.gain.value = 0;
      g.gain.setValueAtTime(0.0008, t);
      g.gain.exponentialRampToValueAtTime(gain, end);
      g.gain.linearRampToValueAtTime(0, end + 0.05);
      if (from) { node.frequency.setValueAtTime(from, t); node.frequency.exponentialRampToValueAtTime(to, end); }
      return g;
    };
    const noise = c.createBufferSource();
    noise.buffer = this.bank.noise; noise.loop = true;
    const band = this.filterNode('bandpass', 260, 1.6);
    const ng = rise(band, 0.42, 220, 6800);
    noise.connect(band).connect(ng).connect(out);
    sources.push(noise);
    const lp = this.filterNode('lowpass', 300, 2);
    const tg = rise(lp, 0.07, 280, 4200);
    lp.connect(tg).connect(out);
    for (const [midi, climb] of [[50, 12], [57, 12], [62.15, 19]]) {
      const o = c.createOscillator();
      o.type = 'sawtooth';
      o.frequency.setValueAtTime(hz(midi), t);
      o.frequency.exponentialRampToValueAtTime(hz(midi + climb), end);
      o.connect(lp);
      sources.push(o);
    }
    for (const s of sources) { s.start(t); s.stop(end + 0.1); }
    const length = this.bank.swell.duration, lead = Math.min(length, dur);
    const swell = c.createBufferSource(), sg = c.createGain();
    swell.buffer = this.bank.swell; sg.gain.value = 0.5;
    swell.connect(sg).connect(out);
    swell.start(end - lead, length - lead);
    sources.push(swell);
    // accelerating drum roll into the downbeat
    const roll = c.createGain();
    roll.connect(out);
    for (let at = end - Math.min(dur, 1.6), gap = 0.2; at < end - 0.04; at += gap, gap = Math.max(0.065, gap * 0.87)) {
      const k = 1 - (end - at) / 1.7;
      this.shot('taikoHi', 'fx', at, 0.06 + 0.26 * k * k, 0.85 + 0.2 * k, (this.rng() - 0.5) * 0.6, roll);
    }
    this.riser = { out, sources, end, size };
    this.stats.risers++;
  }

  cancelRiser(at) {
    const r = this.riser;
    if (!r) return;
    this.riser = null;
    const t = at ?? this.now;
    r.out.gain.cancelScheduledValues(t);
    r.out.gain.setTargetAtTime(0, t, 0.03);
    for (const s of r.sources) { try { s.stop(t + 0.2); } catch { /* not started or already stopped */ } }
  }

  /** The downbeat of a new level. */
  impact(t) {
    const level = this.level, size = 0.62 + level * 0.063;
    this.stats.drops++;
    this.shot('boom', 'fx', t, 0.62 * size);
    this.shot('taikoLow', 'fx', t, 0.55 * size, 0.92, -0.25);
    this.shot('taiko', 'fx', t + 0.008, 0.45 * size, 0.97, 0.3);
    this.shot('crash', 'fx', t, 0.18 + level * 0.035);
    this.braam(t, 38, level === 6 ? 2.6 : 1.5, 0.16 + level * 0.025);
  }

  /* ───────────── the arrangement ───────────── */

  playStep(t) {
    const L = this.level, step = this.step;
    const progression = L === 0 ? TITLE_PROGRESSION : L === 6 ? CORE_PROGRESSION : PROGRESSION;
    const index = this.bar % progression.length;
    const chord = CHORDS[progression[index]];
    const sixteenth = 15 / BPM[L], bar = sixteenth * 16;
    if (step === 0) {
      const fresh = index === 0 || progression[index - 1] !== progression[index] || this.bar === 0;
      if (fresh) {
        let span = 1;
        while (index + span < progression.length && progression[index + span] === progression[index]) span++;
        this.playChord(t, chord, bar * span, index);
      }
      this.playBar(t, chord, index, bar);
    }
    if (L === 0) return;
    this.playDrums(t, step, index);
    this.playOstinato(t, step, chord, sixteenth);
  }

  /** Sustained sections, struck when the harmony changes. */
  playChord(t, chord, dur, index) {
    const L = this.level, { root, tri } = chord;
    const low = root < 36 ? root + 12 : root; // keep the cellos out of the mud
    const mid = root + 12 < 48 ? root + 24 : root + 12;
    const slow = L === 0 ? 1.6 : L < 3 ? 0.7 : 0.3;
    const held = { attack: slow, release: L === 0 ? 1.6 : 0.7 };
    // low strings and bed
    this.sustain('strings', 'sub', t, root, dur, 0.42, held);
    this.sustain('strings', 'pad', t, low, dur, 0.34, { ...held, pan: 0.2 });
    this.sustain('strings', 'pad', t, mid + tri[2], dur, 0.26, { ...held, pan: -0.35 });
    this.sustain('strings', 'pad', t, mid + 12, dur, 0.2, { ...held, pan: 0.35 });
    this.sustain('strings', 'pad', t, mid + 12 + tri[1], dur, 0.22, held);
    if (L === 0) {
      // distant choir hint and a far horn on the phrase
      if (index >= 2) this.sustain('oh', 'choir', t + 0.4, mid + tri[2], dur - 0.4, 0.26, { attack: 2.2, release: 2 });
      if (index >= 4) this.sustain('oh', 'choir', t + 0.8, mid + 12, dur - 0.8, 0.2, { attack: 2.4, release: 2 });
      if (index === 4 || index === 7) this.sustain('brass', 'brass', t + 0.2, mid, dur - 0.6, 0.2, { attack: 1.8, release: 1.6, open: 700, bite: 2 });
    }
    if (L >= 1 && L <= 2) this.sustain('brass', 'brass', t, root + 12, dur, 0.1 + L * 0.02, { attack: dur * 0.8, release: 0.5, open: 520, bite: dur });
    if (L >= 3) {
      const vowel = L >= 5 ? 'ah' : 'oh';
      const swell = { attack: L === 6 ? 0.22 : 0.9, release: 0.9 };
      this.sustain(vowel, 'choir', t, mid, dur, 0.34, { ...swell, pan: -0.25 });
      this.sustain(vowel, 'choir', t, mid + tri[2], dur, 0.3, { ...swell, pan: 0.25 });
      if (L >= 4) this.sustain('ah', 'choir', t, mid + 12, dur, 0.28, swell);
      if (L >= 5) this.sustain('ah', 'choir', t, mid + 12 + tri[1], dur, 0.24, { ...swell, pan: 0.4 });
      if (L === 6) {
        this.sustain('ah', 'choir', t, mid + 12 + tri[2], dur, 0.26, { ...swell, pan: -0.4 });
        this.sustain('oh', 'choir', t, low, dur, 0.28, swell);
      }
    }
    // high strings
    if (L === 2 || L === 3) this.sustain('strings', 'high', t, mid + 24 + tri[2] - 12, dur, 0.18, { attack: dur * 0.6, release: 0.8 });
    if (L >= 4) {
      this.sustain('strings', 'high', t, mid + 24, dur, 0.2, { attack: 0.5, release: 0.6, pan: -0.45 });
      this.sustain('strings', 'high', t, mid + 24 + tri[L === 6 ? 2 : 1], dur, 0.17, { attack: 0.5, release: 0.6, pan: 0.45 });
    }
    // brass weight under the theme
    if (L >= 4) {
      this.horn(t, low, dur * 0.96, 0.17, L === 6 ? 1700 : 1100, -0.2);
      this.horn(t, low + 7, dur * 0.96, 0.12, L === 6 ? 1700 : 1100, 0.25);
    }
  }

  /** Once per bar: pulses, stabs, the theme, runs, cymbals and ornaments. */
  playBar(t, chord, index, bar) {
    const L = this.level, beat = bar / 4, { root, tri } = chord;
    if (L === 0) {
      if (this.bar % 2 === 0) {
        // heartbeat, far away
        this.shot('taikoLow', 'drums', t, 0.5, 0.86);
        this.shot('taikoLow', 'drums', t + beat * 0.75, 0.28, 0.9, 0.15);
      }
      if (index === 0) this.shot('boom', 'drums', t, 0.4, 0.9);
      if (index === 7) this.shot('swell', 'fx', t + bar - this.bank.swell.duration, 0.14);
      return;
    }
    const phraseStart = index % 8 === 0;
    if (phraseStart && this.bar > 0) {
      this.shot('boom', 'sub', t, L === 6 ? 0.7 : 0.45);
      if (L >= 3) this.shot('crash', 'fx', t, L === 6 ? 0.34 : 0.16);
      if (L >= 4) this.braam(t, 38 + (root < 36 ? 0 : root - 38), L === 6 ? 2 : 1.3, L === 6 ? 0.28 : 0.2);
    }
    if (L === 6 && index % 4 === 0 && !phraseStart) this.shot('crash', 'fx', t, 0.24, 1.08, 0.3);
    // phrase turnaround
    if (index % 8 === 7 && L >= 2) this.shot('swell', 'fx', t + bar - Math.min(bar, this.bank.swell.duration), 0.16 + L * 0.02);

    // low brass stabs: power fifths and octaves
    if (L >= 2 && !this.calm && (index % 2 === 0 || L >= 5)) {
      const stab = (at, len, v) => {
        this.horn(at, root + 12, len, v, 1900, -0.3);
        this.horn(at, root + 19, len, v * 0.75, 1900, 0.3);
        if (L >= 4) this.horn(at, root, len, v * 0.9, 1100);
      };
      stab(t, beat * 0.7, L >= 5 ? 0.26 : 0.34);
      if (L === 2 || L >= 4) stab(t + beat * 2.5, beat * 0.4, 0.2);
      if (L >= 5) stab(t + beat * 3.5, beat * 0.4, 0.18);
    }

    if (L >= 3) {
      const theme = L === 6 ? CORE_THEME : THEME;
      let at = t;
      for (const [note, beats] of theme[index % theme.length]) {
        const len = beats * beat;
        if (L === 3) { this.horn(at, note - 12, len, 0.34, 1500, -0.15); this.horn(at, note - 12, len, 0.18, 1200, 0.3); }
        if (L === 4) { this.horn(at, note - 12, len, 0.36, 2100, -0.2); this.horn(at, this.below(note, chord) - 12, len, 0.24, 1700, 0.35); }
        if (L === 5) { this.horn(at, note - 12, len, 0.34, 2400, -0.3); this.horn(at, note, len, 0.26, 2800, 0.15); this.horn(at, this.below(note, chord) - 12, len, 0.22, 1900, 0.4); }
        if (L === 6) {
          this.horn(at, note - 12, len, 0.38, 2600, -0.35);
          this.horn(at, note, len, 0.36, 3800, 0.2);
          this.horn(at, this.below(note, chord) - 12, len, 0.22, 2200, 0.45);
          this.sustain('ah', 'choir', at, note, len - 0.05, 0.3, { attack: 0.09, release: 0.25 });
          this.sustain('strings', 'high', at, note + 12, len - 0.05, 0.24, { attack: 0.07, release: 0.2 });
          if (beats >= 1.5) this.shot('timpani', 'drums', at, 0.22, 2 ** ((((root - 38 + 18) % 12) - 6) / 12));
        }
        at += len;
      }
    }

    // high string runs sweeping into every other bar line
    if (L >= 4 && !this.calm && index % 2 === 1) {
      const scale = [0, 2, 3, 5, 7, 8, 10]; // D natural minor
      const count = L >= 5 ? 16 : 8, len = (L >= 5 ? 2 : 1) * beat;
      for (let i = 0; i < count; i++) {
        const d = i + (index % 4 === 3 ? 2 : 0);
        const note = 62 + scale[d % 7] + 12 * Math.floor(d / 7);
        this.bow('high', t + bar - len + (i * len) / count, note, 0.16 + 0.2 * (i / count), -0.55 + (i / count) * 1.1);
      }
    }

    // wave five never lets the tension down
    if (L === 5 && !this.calm && index % 4 === 2) this.tension(t, bar * 2);

    // quantum shimmer: sparse, high, echoing
    if (L >= 3 && index % 2 === 0) {
      const notes = [0, tri[2], 12, tri[1] + 12, tri[2] + 12, 12, tri[1], 24];
      const base = ((root - 38 + 18) % 12) - 6;
      for (let i = 0; i < 8; i++) {
        if (this.rng() < 0.3) continue;
        this.shot('blip', 'shimmer', t + beat * 2 + (i * beat) / 4, 0.16 + this.rng() * 0.12, 2 ** ((base + notes[(i * 3) % 8]) / 12), i % 2 ? 0.7 : -0.7, this.echo);
      }
    }
  }

  /** The nearest chord tone a third or more under a melody note. */
  below(note, { root, tri }) {
    for (let n = note - 3; n > note - 10; n--) if (tri.includes((((n - root) % 12) + 12) % 12)) return n;
    return note - 5;
  }

  tension(t, dur) {
    const c = this.ctx, noise = c.createBufferSource(), g = c.createGain();
    const band = this.filterNode('bandpass', 400, 3);
    noise.buffer = this.bank.noise; noise.loop = true;
    g.gain.value = 0;
    band.frequency.setValueAtTime(400, t); band.frequency.exponentialRampToValueAtTime(5200, t + dur);
    g.gain.setValueAtTime(0.0008, t); g.gain.exponentialRampToValueAtTime(0.16, t + dur - 0.05); g.gain.linearRampToValueAtTime(0, t + dur);
    noise.connect(band).connect(g).connect(this.layers.fx);
    noise.start(t); noise.stop(t + dur + 0.02);
    this.sustain('strings', 'high', t, 69, dur - 0.2, 0.2, { attack: dur * 0.9, release: 0.15, bend: 7 });
  }

  playDrums(t, step, index) {
    const L = this.level, p = DRUMS[L], calm = this.calm;
    const v = (lane) => { const ch = p[lane]?.[step]; return ch && ch !== '.' ? (ch - '0') / 9 : 0; };
    const human = () => this.rng() * 0.007;
    const fill = !calm && L >= 2 && index % 4 === 3 && step >= 12;
    let a = v('taiko');
    if (a && !(calm && step % 8)) {
      this.shot('taiko', 'drums', t + human(), 0.62 * a, 0.97 + this.rng() * 0.05, -0.18);
      if (L >= 4) this.shot('taiko', 'drums', t + 0.012 + human(), 0.3 * a, 1.12, 0.5, this.layers.drums, true);
      if (L === 6) this.shot('taiko', 'drums', t + 0.019 + human(), 0.26 * a, 0.86, -0.55, this.layers.drums, true);
    }
    a = v('low');
    if (a && !calm) this.shot('taikoLow', 'drums', t, 0.55 * a, 1, 0.12);
    if (!calm) {
      a = v('hi');
      if (a) this.shot('taikoHi', 'drums', t + human(), 0.34 * a, 0.96 + this.rng() * 0.09, step % 4 < 2 ? 0.45 : -0.45);
      if (fill) this.shot('tom', 'drums', t + human(), 0.2 + (step - 12) * 0.09, 1.35 - (step - 12) * 0.17, -0.5 + (step - 12) * 0.33);
      a = v('snare');
      if (a) this.shot('snare', 'drums', t, 0.34 * a);
      a = v('anvil');
      if (a) this.shot('anvil', 'drums', t, 0.15 * a, 1, 0.35);
      if (L >= 2) this.shot('shaker', 'hats', t + human(), (step % 4 === 2 ? 0.34 : step % 2 ? 0.12 : 0.2) * (0.8 + this.rng() * 0.4), 0.94 + this.rng() * 0.12, step % 2 ? 0.4 : -0.25);
    }
    // sub pulse, on the chord's D-relative pitch
    const pulse = L === 1 ? step % 4 === 0 : L < 5 ? step % 8 === 0 || step === 6 : step % 2 === 0;
    if (pulse) {
      const chord = (L === 6 ? CORE_PROGRESSION : PROGRESSION)[index];
      let shift = CHORDS[chord].root - 38;
      if (shift < -5) shift += 12;
      this.shot('sub', 'sub', t, (step % 4 === 0 ? 0.34 : 0.2) * (L >= 5 && step % 4 ? 0.7 : 1), 2 ** (shift / 12));
    }
  }

  playOstinato(t, step, { root, tri }, sixteenth) {
    const L = this.level;
    if ((L === 1 || this.calm) && step % 2) return;
    const tones = [0, tri[1], tri[2], 12];
    const base = root < 36 ? root + 12 : root;
    const note = base + tones[L === 1 ? (step % 8 === 6 ? 2 : 0) : OSTINATO[step]];
    const a = (ACCENT[step] - '0') / 9;
    this.bow('osti', t, note, 0.5 * a, -0.28);
    if (L >= 2) this.bow('osti', t, note + 12, 0.3 * a, 0.32);
    if (L >= 4) this.bow('osti', t, base + 24 + tones[OSTINATO[(step + 4) % 16]], 0.16 * a, 0.6, true);
    if (L >= 5 && !this.calm) {
      // double time: a second desk answers between the strokes, doubling the speed into beat four
      const high = base + 24 + tones[OSTINATO[(step + 2) % 16]];
      this.bow('osti', t + sixteenth / 2, high - 12, 0.17 * a, -0.6, true);
      if (step >= 12) this.bow('osti', t + sixteenth / 2, high, 0.14, 0.15, true);
    }
  }

  /* ───────────── stings ───────────── */

  playSting(kind) {
    if (this.sting) return;
    this.sting = kind;
    this.pending = null;
    if (!this.ready) return;
    const t = this.now + 0.03;
    this.cancelRiser(t);
    this.flush(t, 0.25);
    for (const name of Object.keys(MIX[0])) this.fade(this.layers[name].gain, 0, t, 0.08);
    this.fade(this.duckGain.gain, 1, t, 0.05);
    const out = this.layers.sting.gain;
    out.cancelScheduledValues(t);
    out.setValueAtTime(1, t);
    if (this.muted) return;
    if (kind === 'win') this.victory(t); else this.defeat(t, kind === 'cracked');
  }

  /** ~6 s of D major: pickup fanfare over a timpani roll, then the big chord and a soft tail. */
  victory(t) {
    const S = 'sting', big = t + 1.25;
    this.shot('boom', S, t, 0.5);
    this.shot('taikoLow', S, t, 0.4);
    for (let at = t, k = 0; at < big - 0.05; at += 0.068, k++) this.shot('timpani', S, at, 0.06 + 0.016 * k, 1, k % 2 ? 0.2 : -0.2);
    this.shot('swell', S, big - 1.25, 0.001);
    const c = this.ctx, swell = c.createBufferSource(), sg = c.createGain();
    swell.buffer = this.bank.swell; sg.gain.value = 0.36;
    swell.connect(sg).connect(this.layers.sting);
    swell.start(big - 1.25, this.bank.swell.duration - 1.25);
    for (const [at, len, note] of [[0, 0.28, 69], [0.31, 0.13, 69], [0.46, 0.13, 69], [0.62, 0.62, 74]]) {
      this.horn(t + at, note - 12, len, 0.46, 2600, -0.3, S);
      this.horn(t + at, note, len, 0.4, 3200, 0.3, S);
    }
    this.shot('boom', S, big, 0.55);
    this.shot('taikoLow', S, big, 0.6, 0.95, -0.2);
    this.shot('taiko', S, big + 0.01, 0.45, 1, 0.3);
    this.shot('crash', S, big, 0.42);
    for (const [note, v, pan] of [[38, 0.3, 0], [45, 0.24, -0.3], [50, 0.28, 0.3], [54, 0.22, -0.45], [57, 0.24, 0.45], [66, 0.2, -0.15], [74, 0.24, 0.15]]) {
      this.sustain('brass', S, big, note, 3.8, v * (note > 50 ? 1.45 : 1), { attack: 0.07, release: 1.4, open: 3600, bite: 0.5, pan });
    }
    for (const [note, v, pan] of [[62, 0.34, -0.4], [66, 0.3, 0.4], [69, 0.28, -0.2], [74, 0.3, 0.2], [78, 0.18, 0]]) this.sustain('ah', S, big, note, 3.9, v * 1.3, { attack: 0.3, release: 2.2, pan });
    for (const [note, pan] of [[38, 0], [50, -0.3], [66, 0.3], [74, -0.5], [81, 0.5], [86, 0]]) this.sustain('strings', S, big, note, 4.2, 0.2, { attack: 0.25, release: 3.2, pan });
    this.horn(big + 1.7, 78, 0.45, 0.3, 3400, 0.1, S);
    this.horn(big + 2.15, 81, 1.8, 0.34, 3400, 0.1, S);
    for (let k = 0; k < 26; k++) this.shot('timpani', S, big + 1.6 + k * 0.075, 0.05 + 0.007 * k, 1, k % 2 ? 0.2 : -0.2);
    this.shot('boom', S, big + 3.6, 0.45);
    this.shot('timpani', S, big + 3.6, 0.5);
    this.shot('crash', S, big + 3.6, 0.26);
  }

  /** ~5 s of dark: sinking drone, sub boom, a sour cluster, and corrupted data if Bitcoin cracked. */
  defeat(t, cracked) {
    const S = 'sting';
    this.shot('boom', S, t, 0.64, 0.85);
    this.shot('taikoLow', S, t, 0.6, 0.72);
    this.braam(t, 38, 1.6, 0.24, S);
    for (const [note, v, pan] of [[26, 0.34, 0], [38.2, 0.34, -0.4], [37.8, 0.34, 0.4], [44, 0.15, 0]]) this.sustain('strings', S, t, note, 3.2, v * (note < 30 ? 0.8 : 1.15), { attack: 0.15, release: 1.8, pan, bend: -7 });
    for (const [note, pan] of [[62, -0.6], [63, 0.6], [68, -0.25], [69.3, 0.25], [75, 0]]) this.sustain('strings', S, t + 0.15, note, 2.4, 0.3, { attack: 0.5, release: 2.2, pan, bend: -1.2 });
    this.sustain('oh', S, t + 0.5, 50, 2.6, 0.4, { attack: 1, release: 1.8, bend: -2 });
    this.sustain('oh', S, t + 0.5, 51, 2.6, 0.3, { attack: 1.2, release: 1.8, bend: -2 });
    this.shot('boom', S, t + 2.5, 0.4, 0.68);
    if (!cracked) return;
    // the ledger breaking apart: stuttering crushed bursts that slow, sink and thin out
    let at = t + 0.5;
    for (let i = 0; i < 34 && at < t + 4.8; i++) {
      const rate = (0.28 + this.rng() * 1.5) * (1 - i / 60), repeats = this.rng() < 0.3 ? 4 : 1;
      for (let r = 0; r < repeats; r++) this.shot('blip', S, at + r * 0.032, 0.36 * (1 - i / 40), rate, this.rng() * 1.6 - 0.8);
      at += 0.04 + this.rng() * 0.07 + i * 0.0045;
    }
  }

  /* ───────────── offline rendering ───────────── */

  /**
   * Renders a plan with the live scheduling code.
   * @param {{seconds:number, level?:number, sampleRate?:number, events?:Array<[number,string,...any]>}} plan
   * @returns {Promise<{buffer:AudioBuffer, stats:object}>}
   */
  static async renderOffline(plan) {
    const sampleRate = plan.sampleRate || 44100, slice = 0.05;
    const ctx = new OfflineAudioContext(2, Math.ceil(plan.seconds * sampleRate), sampleRate);
    const music = new Music(null, null, { busGain: plan.busGain ?? 1, maxVoices: plan.maxVoices });
    music.level = music.target = plan.level ?? 0;
    music.offlineTime = 0;
    if (plan.solo) music.solo = new Set(plan.solo);
    music.attach(ctx, ctx.destination, { sync: true });
    const events = [...(plan.events || [])].sort((a, b) => a[0] - b[0]);
    let n = 0;
    const advance = (t) => {
      music.offlineTime = t;
      while (n < events.length && events[n][0] <= t + 1e-6) { const [, method, ...args] = events[n++]; music[method](...args); }
      // schedule up to the next suspension, as the live timer would
      for (let s = 0; s < slice - 1e-6; s += TICK_MS / 1000) { music.offlineTime = t + s; music.pump(); }
      music.offlineTime = t;
    };
    const quantum = 128 / sampleRate;
    const arm = (k) => {
      const at = Math.round((k * slice) / quantum) * quantum;
      if (at >= plan.seconds - quantum) return;
      ctx.suspend(at).then(() => { advance(at); arm(k + 1); ctx.resume(); });
    };
    advance(0);
    arm(1);
    return { buffer: await ctx.startRendering(), stats: music.stats };
  }
}
