/**
 * The orchestra: every instrument in the score is synthesised here, once, into AudioBuffers
 * (no files). Baking the detuned ensembles up front means a note in play costs one buffer
 * source, which is what lets a phone carry a full climax.
 *
 * The game runs this in musicWorker.js; offline rendering and the fallback call it directly.
 *
 * Sustained instruments are built to be exactly periodic (every partial and vibrato completes
 * whole cycles in the buffer), so they loop without a seam.
 */
import { seeded } from './rng.js'; // not utils.js: that would drag three.js into the worker

const TAU = Math.PI * 2;

const LOOP_SR = 32000; // sustained ensembles
const HIT_SR = 44100; // transients
export const hz = (midi) => 440 * 2 ** ((midi - 69) / 12);

/** RBJ biquad, processed sample by sample. */
class Biquad {
  constructor(type, f, q, sr, db = 0) { this.sr = sr; this.x1 = this.x2 = this.y1 = this.y2 = 0; this.set(type, f, q, db); }

  set(type, f, q = 0.707, db = 0) {
    const w = (TAU * Math.min(f, this.sr * 0.45)) / this.sr, c = Math.cos(w), a = Math.sin(w) / (2 * q);
    let b0, b1, b2, a0 = 1 + a, a1 = -2 * c, a2 = 1 - a;
    if (type === 'lp') { b1 = 1 - c; b0 = b2 = b1 / 2; }
    else if (type === 'hp') { b1 = -(1 + c); b0 = b2 = (1 + c) / 2; }
    else if (type === 'bp') { b0 = a; b1 = 0; b2 = -a; }
    else { const A = 10 ** (db / 40); b0 = 1 + a * A; b1 = -2 * c; b2 = 1 - a * A; a0 = 1 + a / A; a2 = 1 - a / A; }
    this.b0 = b0 / a0; this.b1 = b1 / a0; this.b2 = b2 / a0; this.a1 = a1 / a0; this.a2 = a2 / a0;
  }

  run(x) {
    const y = this.b0 * x + this.b1 * this.x1 + this.b2 * this.x2 - this.a1 * this.y1 - this.a2 * this.y2;
    this.x2 = this.x1; this.x1 = x; this.y2 = this.y1; this.y1 = y;
    return y;
  }
}

/** Runs filters over a periodic signal twice and keeps the second pass, so the loop stays seamless. */
function filterLoop(data, ...filters) {
  for (let pass = 0; pass < 2; pass++) {
    for (let i = 0; i < data.length; i++) {
      let v = data[i];
      for (const f of filters) v = f.run(v);
      if (pass) filtered[i] = v;
    }
  }
  data.set(filtered.subarray(0, data.length));
}
let filtered = new Float32Array(0);

const blep = (p, d) => {
  if (p < d) { const t = p / d; return t + t - t * t - 1; }
  if (p > 1 - d) { const t = (p - 1) / d; return t * t + t + t + 1; }
  return 0;
};

/** Adds one band-limited saw (or pulse) voice with whole-cycle vibrato into `out`. */
function addVoice(out, sr, freq, { gain = 1, vib = 0, vibRate = 5.3, phase = 0, vibPhase = 0, pulse = 0 }) {
  const n = out.length;
  const cycles = Math.max(1, Math.round((freq * n) / sr));
  const k = Math.max(1, Math.round((vibRate * n) / sr));
  const depth = (vib * cycles) / (TAU * k);
  let prev = phase + depth * Math.sin(vibPhase - (TAU * k) / n) - cycles / n;
  for (let i = 0; i < n; i++) {
    const total = phase + (cycles * i) / n + depth * Math.sin((TAU * k * i) / n + vibPhase);
    const d = Math.min(0.45, Math.abs(total - prev));
    prev = total;
    const p = total - Math.floor(total);
    let v = 2 * p - 1 - blep(p, d);
    if (pulse) { let p2 = p + pulse; p2 -= Math.floor(p2); v -= 2 * p2 - 1 - blep(p2, d); }
    out[i] += v * gain;
  }
}

function normalise(channels, rms, ceiling = 0.98) {
  let sum = 0, peak = 0, count = 0;
  for (const d of channels) for (let i = 0; i < d.length; i++) { sum += d[i] * d[i]; peak = Math.max(peak, Math.abs(d[i])); count++; }
  const k = Math.min(rms ? rms / Math.sqrt(sum / count || 1) : Infinity, ceiling / (peak || 1));
  for (const d of channels) for (let i = 0; i < d.length; i++) d[i] *= k;
}

function toBuffer(ctx, channels, sr) {
  const b = ctx.createBuffer(channels.length, channels[0].length, sr);
  channels.forEach((d, i) => b.getChannelData(i).set(d));
  return b;
}

/** Looped section: `voices` detuned players per side. */
function ensemble(ctx, midi, r, o) {
  const sr = LOOP_SR, n = Math.round(o.seconds * sr), f = hz(midi);
  if (filtered.length < n) filtered = new Float32Array(n);
  const channels = [0, 1].map(() => {
    const d = new Float32Array(n);
    for (let v = 0; v < o.voices; v++) {
      const spread = (v + r()) / o.voices - 0.5;
      addVoice(d, sr, f * 2 ** ((spread * 2 * o.detune) / 1200), {
        phase: r(), vib: o.vib * r.range(0.6, 1.3), vibRate: r.range(...o.vibRate), vibPhase: r() * TAU, pulse: v % 3 === 2 ? o.pulse : 0,
      });
    }
    if (o.air) {
      const noise = new Float32Array(n);
      for (let i = 0; i < n; i++) noise[i] = r() * 2 - 1;
      const band = new Biquad('bp', o.airFreq, 0.8, sr);
      filterLoop(noise, band);
      for (let i = 0; i < n; i++) d[i] += noise[i] * o.air * o.voices;
    }
    o.shape(d, f, sr);
    return d;
  });
  normalise(channels, o.rms);
  return { buffer: toBuffer(ctx, channels, sr), midi };
}

const strings = (ctx, midi, r) => ensemble(ctx, midi, r, {
  seconds: 3, voices: 8, detune: 15, vib: 0.0055, vibRate: [4.6, 6], pulse: 0, air: 0.05, airFreq: 3200, rms: 0.17,
  shape: (d, f, sr) => filterLoop(d, new Biquad('hp', f * 0.75, 0.7, sr), new Biquad('peak', 320, 1, sr, 4), new Biquad('peak', 2400, 1.2, sr, 3), new Biquad('lp', Math.min(7500, 1700 + f * 7), 0.6, sr)),
});

const brass = (ctx, midi, r) => ensemble(ctx, midi, r, {
  seconds: 2.5, voices: 5, detune: 9, vib: 0.0025, vibRate: [4.4, 5.4], pulse: 0.5, air: 0.025, airFreq: 1400, rms: 0.2,
  shape: (d, f, sr) => {
    for (let i = 0; i < d.length; i++) d[i] = Math.tanh(d[i] * 0.55);
    filterLoop(d, new Biquad('hp', f * 0.7, 0.7, sr), new Biquad('peak', 520, 1.1, sr, 5), new Biquad('peak', 1350, 1.4, sr, 5), new Biquad('lp', 6000, 0.7, sr));
  },
});

const VOWELS = { ah: [[730, 5, 1], [1120, 7, 0.65], [2600, 9, 0.3], [3400, 10, 0.16]], oh: [[460, 5, 1], [820, 7, 0.6], [2700, 10, 0.1], [3300, 10, 0.05]] };
const choir = (vowel) => (ctx, midi, r) => ensemble(ctx, midi, r, {
  seconds: 3.2, voices: 9, detune: 22, vib: 0.013, vibRate: [4.5, 6.2], pulse: 0.3, air: 0.2, airFreq: 1800, rms: 0.15,
  shape: (d, f, sr) => {
    filterLoop(d, new Biquad('lp', 3600, 0.5, sr));
    const mix = new Float32Array(d.length), part = new Float32Array(d.length);
    for (const [freq, q, gain] of VOWELS[vowel]) {
      part.set(d);
      filterLoop(part, new Biquad('bp', Math.max(freq, f * 1.02), q, sr));
      for (let i = 0; i < d.length; i++) mix[i] += part[i] * gain;
    }
    part.set(d);
    filterLoop(part, new Biquad('lp', Math.max(280, f * 1.3), 0.8, sr));
    for (let i = 0; i < d.length; i++) d[i] = mix[i] + part[i] * 0.12;
  },
});

/** Short bowed stroke: bright bite that closes quickly, with rosin noise on the attack. */
function spiccato(ctx, midi, r) {
  const sr = HIT_SR, seconds = 0.42, n = Math.round(seconds * sr), f = hz(midi);
  const channels = [0, 1].map(() => {
    const d = new Float32Array(n);
    for (let v = 0; v < 6; v++) {
      let p = r();
      const inc = (f * 2 ** (((v + r()) / 6 - 0.5) * 26 / 1200)) / sr;
      for (let i = 0; i < n; i++) { p += inc; if (p >= 1) p -= 1; d[i] += (2 * p - 1 - blep(p, inc)) / 6; }
    }
    const lp = new Biquad('lp', 5000, 0.9, sr), hp = new Biquad('hp', f * 0.7, 0.7, sr), body = new Biquad('peak', 380, 1, sr, 5), rosin = new Biquad('bp', 2300, 0.9, sr);
    for (let i = 0; i < n; i++) {
      const t = i / sr;
      if (!(i & 31)) lp.set('lp', 500 + f * 3 + 4200 * Math.exp(-t / 0.055), 0.9);
      const env = Math.min(1, t / 0.007) * (0.8 * Math.exp(-t / 0.075) + 0.2 * Math.exp(-t / 0.2)) * Math.min(1, (seconds - t) / 0.08);
      d[i] = body.run(hp.run(lp.run(d[i]))) * env + rosin.run(r() * 2 - 1) * 0.5 * Math.exp(-t / 0.022) * Math.min(1, t / 0.002);
    }
    return d;
  });
  normalise(channels, 0, 0.75);
  return { buffer: toBuffer(ctx, channels, sr), midi };
}

/** One-shot rendered by `fn(t, noise, side)`; stereo takes differ in noise and phase. */
function hit(ctx, r, seconds, stereo, peak, make) {
  const sr = HIT_SR, n = Math.round(seconds * sr);
  const channels = (stereo ? [0, 1] : [0]).map((side) => {
    const d = new Float32Array(n), fn = make(sr, side);
    for (let i = 0; i < n; i++) d[i] = fn(i / sr, r() * 2 - 1) * Math.min(1, (n - i) / (sr * 0.04));
    return d;
  });
  normalise(channels, 0, peak);
  return toBuffer(ctx, channels, sr);
}

/** Struck skin: a pitch-dropping fundamental, two inharmonic modes, stick crack and shell noise. */
const drum = (ctx, r, { f0, f1, decay, seconds, crack = 1, skin = 1, drive = 1.8 }) => hit(ctx, r, seconds, true, 0.95, (sr, side) => {
  let a = 0, b = 0, c = 0;
  const wide = 1 + (side ? 0.006 : -0.006);
  const stick = new Biquad('lp', 2600, 0.7, sr), shell = new Biquad('bp', f0 * 2.2, 1.4, sr), room = new Biquad('lp', f0 * 4, 0.7, sr);
  return (t, noise) => {
    const f = (f1 + (f0 - f1) * Math.exp(-t / 0.045)) * wide;
    a += (TAU * f) / sr; b += (TAU * f * 1.58) / sr; c += (TAU * f * 2.31) / sr;
    const tone = Math.sin(a) * Math.exp(-t / decay) + 0.42 * Math.sin(b) * Math.exp(-t / (decay * 0.42)) + 0.22 * Math.sin(c) * Math.exp(-t / (decay * 0.22));
    const body = tone + skin * 2.2 * shell.run(noise) * Math.exp(-t / (decay * 0.3)) + skin * 0.8 * room.run(noise) * Math.exp(-t / (decay * 0.55));
    return Math.tanh(body * drive * Math.min(1, t / 0.0025)) + crack * 0.8 * stick.run(noise) * Math.exp(-t / 0.011);
  };
});

const boom = (ctx, r) => hit(ctx, r, 3.6, true, 0.95, (sr, side) => {
  let p = 0;
  const low = new Biquad('lp', 140, 0.8, sr), mid = new Biquad('lp', 900, 0.7, sr);
  return (t, noise) => {
    p += (TAU * (36 + 62 * Math.exp(-t / 0.13) + (side ? 0.15 : 0))) / sr;
    return Math.tanh(2.4 * Math.sin(p) * Math.exp(-t / 1.05) * Math.min(1, t / 0.004) * Math.min(1, (3.6 - t) / 1.2)) * 0.8 + low.run(noise) * 3.2 * Math.exp(-t / 0.8) * Math.min(1, (3.6 - t) / 1.2) + mid.run(noise) * 1.1 * Math.exp(-t / 0.09) * Math.min(1, (3.6 - t) / 1.2);
  };
});

const subPulse = (ctx, r) => hit(ctx, r, 0.5, false, 0.9, (sr) => {
  let p = 0;
  const f = hz(26); // D1
  return (t) => { p += (TAU * f * (1 + 0.5 * Math.exp(-t / 0.025))) / sr; return Math.tanh(1.7 * (Math.sin(p) + 0.45 * Math.sin(2 * p) + 0.2 * Math.sin(3 * p))) * Math.min(1, t / 0.012) * Math.exp(-t / 0.16); };
});

const snare = (ctx, r) => hit(ctx, r, 0.7, true, 0.9, (sr) => {
  let p = 0;
  const crack = new Biquad('bp', 1900, 0.7, sr), air = new Biquad('hp', 5200, 0.7, sr), chest = new Biquad('bp', 420, 1.2, sr);
  return (t, noise) => {
    p += (TAU * (165 + 90 * Math.exp(-t / 0.018))) / sr;
    return Math.tanh(1.6 * (Math.sin(p) * Math.exp(-t / 0.075) + crack.run(noise) * 2.4 * Math.exp(-t / 0.13) + air.run(noise) * 0.55 * Math.exp(-t / 0.17) + chest.run(noise) * 1.6 * Math.exp(-t / 0.09))) * Math.min(1, t / 0.0015);
  };
});

const METAL = [[1, 1, 0.55], [1.483, 0.7, 0.42], [2.756, 0.8, 0.3], [3.91, 0.5, 0.22], [5.404, 0.45, 0.16], [8.933, 0.28, 0.08]];
const anvil = (ctx, r) => hit(ctx, r, 1.5, true, 0.8, (sr, side) => {
  const f = 538 * (side ? 1.004 : 0.996), clank = new Biquad('hp', 3000, 0.7, sr);
  return (t, noise) => {
    let v = 0;
    for (const [ratio, gain, decay] of METAL) v += gain * Math.sin(TAU * f * ratio * t) * Math.exp(-t / decay);
    return v * Math.min(1, t / 0.001) + clank.run(noise) * 2.5 * Math.exp(-t / 0.014);
  };
});

const shaker = (ctx, r) => hit(ctx, r, 0.12, true, 0.6, (sr) => {
  const band = new Biquad('bp', 7600, 1.1, sr);
  return (t, noise) => band.run(noise) * Math.min(1, t / 0.012) * Math.exp(-t / 0.028);
});

const crash = (ctx, r) => hit(ctx, r, 3.4, true, 0.8, (sr) => {
  const hp = new Biquad('hp', 3400, 0.7, sr), shine = new Biquad('peak', 8200, 1, sr, 5), wash = new Biquad('bp', 900, 0.6, sr);
  const partials = Array.from({ length: 14 }, () => [r.range(2400, 9800), r() * TAU]);
  return (t, noise) => {
    let m = 0;
    for (const [f, ph] of partials) m += Math.sin(TAU * f * t + ph + 2.5 * Math.sin(TAU * f * 0.4142 * t));
    return (shine.run(hp.run(noise * 0.9 + m * 0.11)) + wash.run(noise) * 0.35 * Math.exp(-t / 0.25)) * Math.min(1, t / 0.003) * (0.55 * Math.exp(-t / 0.28) + 0.45 * Math.exp(-t / 1.15)) * Math.min(1, (3.4 - t) / 1.3);
  };
});

/** The crash backwards, swelling into a downbeat. */
function reverseCrash(ctx, source) {
  const sr = source.sampleRate, n = Math.round(2.6 * sr);
  const channels = [0, 1].map((c) => {
    const s = source.getChannelData(c), d = new Float32Array(n);
    for (let i = 0; i < n; i++) { const k = i / n; d[i] = s[n - 1 - i] * k * k * Math.min(1, (n - i) / (sr * 0.012)) * Math.min(1, i / (sr * 0.05)); }
    return d;
  });
  normalise(channels, 0, 0.8);
  return toBuffer(ctx, channels, sr);
}

const timpani = (ctx, r) => hit(ctx, r, 1.8, true, 0.85, (sr, side) => {
  const f = hz(38) * (side ? 1.002 : 0.998), mallet = new Biquad('lp', 700, 0.7, sr);
  return (t, noise) => (Math.sin(TAU * f * t) * Math.exp(-t / 0.6) + 0.6 * Math.sin(TAU * f * 1.504 * t) * Math.exp(-t / 0.4) + 0.35 * Math.sin(TAU * f * 1.99 * t) * Math.exp(-t / 0.28) + mallet.run(noise) * 2 * Math.exp(-t / 0.025)) * Math.min(1, t / 0.004);
});

/** Bit-crushed blip: sample-and-hold plus coarse quantising, for the quantum layer. */
const blip = (ctx, r) => hit(ctx, r, 0.13, false, 0.7, () => {
  let held = 0, k = 0;
  return (t, noise) => {
    if (k-- <= 0) { k = 6; held = Math.round(4 * (Math.sin(TAU * hz(86) * t + 2 * Math.sin(TAU * hz(93) * t)) + noise * 0.12)) / 4; }
    return held * Math.min(1, t / 0.002) * Math.exp(-t / 0.032);
  };
});

/** Looping stereo noise for risers. */
function noiseLoop(ctx, r) {
  const channels = [0, 1].map(() => Float32Array.from({ length: HIT_SR * 2 }, () => (r() * 2 - 1) * 0.5));
  return toBuffer(ctx, channels, HIT_SR);
}

/** Hall impulse response: early reflections, then filtered noise that darkens as it decays. */
export function hallImpulse(ctx, seconds = 2.8) {
  const r = seeded(9001), sr = ctx.sampleRate, n = Math.round(seconds * sr), pre = Math.round(0.022 * sr);
  const channels = [0, 1].map(() => {
    const d = new Float32Array(n);
    let lp = 0;
    for (let i = pre; i < n; i++) {
      const t = (i - pre) / sr, a = 0.12 + 0.75 * Math.exp(-t / 0.7);
      lp += a * (r() * 2 - 1 - lp);
      d[i] = lp * Math.exp(-t / 0.46) * Math.min(1, t / 0.018) * Math.min(1, (n - i) / (sr * 0.3));
    }
    for (let e = 0; e < 9; e++) d[pre + Math.round(r.range(0.004, 0.085) * sr)] += (r() < 0.5 ? -1 : 1) * r.range(0.15, 0.5);
    return d;
  });
  return toBuffer(ctx, channels, sr);
}

/** Turns the worker's raw sample data into AudioBuffers. */
export function unpackBank(ctx, data) {
  const buffer = ({ channels, sampleRate }) => toBuffer(ctx, channels, sampleRate);
  return Object.fromEntries(Object.entries(data).map(([name, v]) => [name, Array.isArray(v) ? v.map((s) => ({ midi: s.midi, buffer: buffer(s.buffer) })) : buffer(v)]));
}

/**
 * Returns the bank and a list of build jobs. Run them all at once (offline) or one per
 * macrotask (live), so unlocking audio never stalls a frame for long.
 */
export function createBank(ctx) {
  const bank = { strings: [], brass: [], ah: [], oh: [], spic: [] };
  const jobs = [];
  let seed = 100;
  const job = (fn) => { const r = seeded(seed++); jobs.push(() => fn(r)); };
  const section = (name, make, notes) => { for (const m of notes) job((r) => bank[name].push(make(ctx, m, r))); };
  const one = (name, make) => job((r) => { bank[name] = make(ctx, r); });
  one('taiko', (c, r) => drum(c, r, { f0: 165, f1: 68, decay: 0.38, seconds: 1.4, crack: 1.4, skin: 1.5 }));
  one('taikoLow', (c, r) => drum(c, r, { f0: 124, f1: 54, decay: 0.52, seconds: 1.9, crack: 1, skin: 1.4, drive: 2.2 }));
  one('taikoHi', (c, r) => drum(c, r, { f0: 205, f1: 104, decay: 0.15, seconds: 0.55, crack: 1.3, skin: 1.2 }));
  one('tom', (c, r) => drum(c, r, { f0: 168, f1: 88, decay: 0.3, seconds: 1.1, crack: 0.7, skin: 0.6, drive: 1.3 }));
  one('boom', boom);
  one('sub', subPulse);
  section('strings', strings, [38, 45, 50, 57, 62, 69, 74, 81]);
  section('oh', choir('oh'), [50, 57, 62]);
  section('ah', choir('ah'), [57, 62, 69, 74]);
  section('brass', brass, [38, 45, 50, 57, 62, 69, 74]);
  section('spic', spiccato, [38, 42, 46, 50, 54, 58, 62, 66, 70, 74, 78, 82]);
  one('snare', snare);
  one('anvil', anvil);
  one('shaker', shaker);
  job((r) => { bank.crash = crash(ctx, r); bank.swell = reverseCrash(ctx, bank.crash); });
  one('timpani', timpani);
  one('blip', blip);
  one('noise', noiseLoop);
  return { bank, jobs };
}
