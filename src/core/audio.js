import { clamp, rand } from './utils.js';

const LEVEL = 0.6;
/** Effects loud enough to push the music down for a moment. */
const DUCKS = { explosion: 0.9, collapse: 0.35, shield: 0.15 };

/** Fully procedural WebAudio sound effects. */
export class Audio {
  constructor() {
    this.ctx = null; this.listener = { x: 0, z: 0, yaw: 0 }; this.muted = false; this.held = false;
    this.onReady = () => {}; // (ctx, musicInput) once a context exists
    this.onEffect = () => {}; // (name, duckAmount) for effects the music reacts to
  }

  /** @param {boolean} [gesture] a controller press, which browsers may not count as user activation */
  unlock(gesture = false) {
    // browsers refuse audio before a user gesture (e.g. with ?autostart=1)
    if (!gesture && navigator.userActivation && !navigator.userActivation.hasBeenActive) return;
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      const c = (this.ctx = new AC());
      const comp = c.createDynamicsCompressor();
      comp.connect(c.destination);
      this.master = c.createGain();
      this.master.gain.value = this.level();
      this.master.connect(comp);
      // music joins beside the effects master, at the same level, so pausing can silence one and not the other
      const music = c.createGain();
      music.gain.value = LEVEL;
      music.connect(comp);
      this.noise = c.createBuffer(1, c.sampleRate * 2, c.sampleRate);
      const d = this.noise.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      this.ambience();
      this.onReady(c, music);
    }
    this.resume();
  }

  level() { return this.muted || this.held ? 0 : LEVEL; }
  toggleMute() { this.muted = !this.muted; if (this.master) this.master.gain.value = this.level(); }
  /** Silences effects and ambience (pause menu) while the context keeps running for the music. */
  hold(on) { this.held = on; if (this.master) this.master.gain.value = this.level(); }
  suspend() { this.ctx?.suspend().catch(() => {}); }
  resume() {
    // covers iOS's 'interrupted' state as well as 'suspended'
    if (this.ctx && !document.hidden && this.ctx.state !== 'running' && this.ctx.state !== 'closed') this.ctx.resume().catch(() => {});
  }

  out(pos, vol) {
    const c = this.ctx;
    let pan = 0;
    if (pos) {
      const dx = pos.x - this.listener.x, dz = pos.z - this.listener.z, d = Math.hypot(dx, dz);
      vol *= 1 / (1 + (d / 11) ** 1.6);
      if (d > 0.5) pan = clamp((dx * Math.cos(this.listener.yaw) - dz * Math.sin(this.listener.yaw)) / d, -1, 1) * 0.8;
    }
    const g = c.createGain(); g.gain.value = vol;
    const p = c.createStereoPanner(); p.pan.value = pan;
    g.connect(p).connect(this.master);
    return g;
  }

  burst(dest, { type = 'lowpass', f0 = 2000, f1 = 200, dur = 0.2, gain = 1, q = 0.8, delay = 0 }) {
    const c = this.ctx, t = c.currentTime + delay;
    const s = c.createBufferSource(); s.buffer = this.noise;
    const f = c.createBiquadFilter(); f.type = type; f.Q.value = q;
    f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(Math.max(30, f1), t + dur);
    const g = c.createGain();
    g.gain.setValueAtTime(gain, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    s.connect(f).connect(g).connect(dest);
    s.start(t, rand(0, 1.2), dur + 0.05);
  }

  tone(dest, { type = 'sine', f0 = 440, f1 = f0, dur = 0.15, gain = 0.5, delay = 0 }) {
    const c = this.ctx, t = c.currentTime + delay;
    const o = c.createOscillator(); o.type = type;
    o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
    const g = c.createGain();
    g.gain.setValueAtTime(gain, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    o.connect(g).connect(dest);
    o.start(t); o.stop(t + dur + 0.02);
  }

  play(name, pos = null, vol = 1) {
    if (!this.ctx || this.ctx.state !== 'running') return;
    const o = this.out(pos, vol);
    if (name === 'glitch') this.onEffect(name, 0);
    else if (DUCKS[name]) this.onEffect(name, DUCKS[name] * Math.min(1, o.gain.value));
    switch (name) {
      case 'rifle':
        // crack, body, chest thump with a sub under it, then a tail slapping back off the buildings
        this.burst(o, { type: 'highpass', f0: 4800, f1: 2400, dur: 0.022, gain: 1.15 });
        this.burst(o, { f0: 10000, f1: 500, dur: 0.1, gain: 1.05 });
        this.burst(o, { type: 'bandpass', f0: 1100, f1: 220, dur: 0.2, gain: 0.65 });
        this.tone(o, { type: 'triangle', f0: 230, f1: 44, dur: 0.11, gain: 1.15 });
        this.tone(o, { f0: 110, f1: 38, dur: 0.17, gain: 0.95 });
        this.tone(o, { f0: 62, f1: 31, dur: 0.14, gain: 0.5 });
        this.burst(o, { f0: 1500, f1: 90, dur: 0.62, gain: 0.2, delay: 0.03 });
        this.burst(o, { type: 'bandpass', f0: 800, f1: 220, dur: 0.3, gain: 0.14, delay: 0.14 });
        break;
      case 'rifle_far':
        this.burst(o, { f0: 5500, f1: 450, dur: 0.12, gain: 0.8 });
        this.burst(o, { type: 'bandpass', f0: 1100, f1: 260, dur: 0.3, gain: 0.4 });
        this.tone(o, { type: 'triangle', f0: 150, f1: 45, dur: 0.1, gain: 0.7 });
        break;
      case 'laser':
        this.tone(o, { type: 'sawtooth', f0: rand(1500, 1900), f1: 180, dur: 0.22, gain: 0.35 });
        this.tone(o, { type: 'square', f0: 900, f1: 90, dur: 0.16, gain: 0.16 });
        break;
      // the beach: a shell landing, a gun up in the bluffs, and the ramps going down
      case 'shell':
        this.burst(o, { f0: 500, f1: 60, dur: 0.7, gain: 1.1 });
        this.tone(o, { f0: 70, f1: 30, dur: 0.55, gain: 0.9 });
        break;
      case 'whistle':
        this.tone(o, { type: 'sine', f0: 2300, f1: 520, dur: 1.5, gain: 0.3 });
        this.tone(o, { type: 'triangle', f0: 2340, f1: 540, dur: 1.5, gain: 0.12 });
        break;
      case 'mgwarn':
        for (const delay of [0, 0.18, 0.36]) this.tone(o, { type: 'square', f0: 1250, f1: 1180, dur: 0.09, gain: 0.2, delay });
        this.burst(o, { type: 'bandpass', f0: 2200, f1: 900, dur: 0.12, gain: 0.6, q: 6, delay: 0.55 });
        break;
      case 'mg':
        for (let i = 0; i < 6; i++) this.burst(o, { type: 'bandpass', f0: rand(900, 1300), f1: 260, dur: 0.07, gain: 0.55, delay: i * 0.085 });
        break;
      case 'ramp':
        this.tone(o, { type: 'sawtooth', f0: 210, f1: 55, dur: 0.75, gain: 0.22 });
        this.burst(o, { type: 'bandpass', f0: 2400, f1: 500, dur: 0.6, gain: 0.5, q: 4 });
        this.burst(o, { f0: 700, f1: 60, dur: 0.4, gain: 1, delay: 0.7 });
        break;
      case 'explosion':
        this.burst(o, { f0: 2600, f1: 60, dur: 1.1, gain: 1.2 });
        this.tone(o, { f0: 95, f1: 28, dur: 0.8, gain: 1.1 });
        break;
      case 'hit': this.tone(o, { type: 'square', f0: 2300, f1: 1700, dur: 0.045, gain: 0.22 }); this.burst(o, { type: 'highpass', f0: 5000, f1: 4000, dur: 0.025, gain: 0.25 }); break;
      case 'headshot':
        // sharp click, then a crack, short bright ring and knock just behind the rifle's transient
        this.burst(o, { type: 'highpass', f0: 7000, f1: 5000, dur: 0.016, gain: 1.0 });
        this.tone(o, { type: 'square', f0: 2600, f1: 1500, dur: 0.022, gain: 0.35 });
        this.burst(o, { type: 'bandpass', f0: 2800, f1: 1300, dur: 0.065, gain: 1.4, q: 2.5, delay: 0.028 });
        this.tone(o, { type: 'triangle', f0: 3350, f1: 3280, dur: 0.15, gain: 0.48, delay: 0.028 });
        this.tone(o, { f0: 5020, f1: 4960, dur: 0.11, gain: 0.26, delay: 0.028 });
        this.tone(o, { type: 'triangle', f0: 560, f1: 180, dur: 0.08, gain: 0.6, delay: 0.028 });
        break;
      case 'kill': this.tone(o, { type: 'triangle', f0: 880, f1: 860, dur: 0.07, gain: 0.35, delay: 0.05 }); this.tone(o, { type: 'triangle', f0: 1320, f1: 1280, dur: 0.14, gain: 0.35, delay: 0.12 }); break;
      case 'collapse':
        this.burst(o, { type: 'bandpass', f0: 1800, f1: 200, dur: 0.35, gain: 0.8, q: 2 });
        this.tone(o, { type: 'sawtooth', f0: 420, f1: 40, dur: 0.6, gain: 0.25 });
        this.burst(o, { f0: 500, f1: 70, dur: 0.3, gain: 0.9, delay: 0.55 });
        break;
      case 'slide': this.burst(o, { f0: 1600, f1: 250, dur: 0.6, gain: 0.45 }); break;
      case 'land': this.burst(o, { f0: 520, f1: 80, dur: 0.16, gain: 0.7 }); this.tone(o, { f0: 90, f1: 40, dur: 0.12, gain: 0.5 }); break;
      case 'magout': this.burst(o, { type: 'bandpass', f0: 1700, f1: 1200, dur: 0.06, gain: 0.9, q: 6 }); this.burst(o, { type: 'bandpass', f0: 700, f1: 400, dur: 0.1, gain: 0.5, q: 3, delay: 0.07 }); break;
      case 'magin': this.burst(o, { type: 'bandpass', f0: 900, f1: 700, dur: 0.08, gain: 1.1, q: 4 }); this.burst(o, { type: 'bandpass', f0: 2600, f1: 2000, dur: 0.05, gain: 0.9, q: 7, delay: 0.06 }); break;
      case 'charge':
        this.burst(o, { type: 'bandpass', f0: 1500, f1: 2600, dur: 0.1, gain: 0.7, q: 5 });
        this.burst(o, { type: 'bandpass', f0: 3000, f1: 1300, dur: 0.08, gain: 1.2, q: 4, delay: 0.12 });
        this.tone(o, { type: 'triangle', f0: 240, f1: 90, dur: 0.07, gain: 0.5, delay: 0.12 });
        break;
      case 'clank': this.burst(o, { type: 'bandpass', f0: 3200, f1: 2200, dur: 0.07, gain: 0.7, q: 8 }); break;
      case 'ricochet': this.burst(o, { type: 'highpass', f0: 2500, f1: 5000, dur: 0.06, gain: 0.35 }); break;
      case 'empty': this.burst(o, { type: 'bandpass', f0: 2600, f1: 2000, dur: 0.04, gain: 0.5, q: 9 }); break;
      case 'hurt': this.tone(o, { type: 'sawtooth', f0: 190, f1: 60, dur: 0.18, gain: 0.45 }); this.burst(o, { f0: 700, f1: 100, dur: 0.2, gain: 0.6 }); break;
      case 'step': this.burst(o, { f0: rand(500, 800), f1: 120, dur: 0.08, gain: 0.25 }); break;
      case 'pickup': this.tone(o, { f0: 660, dur: 0.09, gain: 0.3 }); this.tone(o, { f0: 990, dur: 0.14, gain: 0.3, delay: 0.08 }); break;
      case 'glitch':
        for (let i = 0; i < 6; i++) this.tone(o, { type: 'square', f0: rand(180, 2800), f1: rand(120, 3200), dur: 0.028, gain: 0.2, delay: i * 0.03 });
        this.burst(o, { type: 'bandpass', f0: 6000, f1: 700, dur: 0.22, gain: 0.5, q: 5 });
        break;
      case 'decrypt':
        for (let i = 0; i < 4; i++) this.tone(o, { type: 'square', f0: rand(900, 2600), f1: rand(300, 900), dur: 0.04, gain: 0.16, delay: i * 0.034 });
        this.tone(o, { type: 'sawtooth', f0: 760, f1: 150, dur: 0.2, gain: 0.22 });
        break;
      case 'overcharge':
        [523, 784, 1046, 1568, 2093].forEach((f, i) => this.tone(o, { type: 'triangle', f0: f, f1: f * 1.02, dur: 0.3, gain: 0.28, delay: i * 0.055 }));
        this.tone(o, { type: 'sawtooth', f0: 70, f1: 620, dur: 0.5, gain: 0.3 });
        this.burst(o, { type: 'bandpass', f0: 500, f1: 7000, dur: 0.45, gain: 0.5, q: 3 });
        break;
      case 'overend': this.tone(o, { type: 'sawtooth', f0: 600, f1: 70, dur: 0.45, gain: 0.25 }); break;
      case 'zap': this.tone(o, { type: 'square', f0: rand(1900, 2300), f1: 500, dur: 0.07, gain: 0.12 }); break;
      case 'qdrop': [1318, 1975].forEach((f, i) => this.tone(o, { f0: f, dur: 0.3, gain: 0.3, delay: i * 0.1 })); break;
      case 'alarm': [0, 0.26].forEach((delay) => this.tone(o, { type: 'square', f0: 740, f1: 520, dur: 0.18, gain: 0.16, delay })); break;
      case 'wave':
        for (const [i, f] of [110, 110, 146].entries()) this.tone(o, { type: 'sawtooth', f0: f, f1: f * 0.97, dur: 0.55, gain: 0.22, delay: i * 0.28 });
        break;
      case 'spawn': this.tone(o, { type: 'sawtooth', f0: 60, f1: 900, dur: 0.45, gain: 0.25 }); break;
      case 'shield': this.tone(o, { f0: 300, f1: 140, dur: 0.12, gain: 0.3 }); break;
      case 'win': [392, 494, 587, 784].forEach((f, i) => this.tone(o, { type: 'triangle', f0: f, dur: 0.7, gain: 0.35, delay: i * 0.17 })); break;
      case 'lose': [300, 250, 200, 130].forEach((f, i) => this.tone(o, { type: 'sawtooth', f0: f, f1: f * 0.9, dur: 0.6, gain: 0.2, delay: i * 0.25 })); break;
    }
  }

  ambience() {
    const c = this.ctx;
    const s = c.createBufferSource(); s.buffer = this.noise; s.loop = true;
    const f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 260;
    const g = c.createGain(); g.gain.value = 0.11;
    s.connect(f).connect(g).connect(this.master); s.start();
    const hum = c.createOscillator(); hum.type = 'sawtooth'; hum.frequency.value = 46;
    const hf = c.createBiquadFilter(); hf.type = 'lowpass'; hf.frequency.value = 140;
    this.hum = c.createGain(); this.hum.gain.value = 0;
    hum.connect(hf).connect(this.hum).connect(this.master); hum.start();
    this.rumbleT = 4;
  }

  update(dt, listener, corePos, coreAlive) {
    Object.assign(this.listener, listener);
    if (!this.ctx || this.ctx.state !== 'running') return;
    const d = Math.hypot(listener.x - corePos.x, listener.z - corePos.z);
    const hum = coreAlive ? 0.3 / (1 + (d / 12) ** 2) : 0;
    if (hum !== this.humLevel) this.hum.gain.value = this.humLevel = hum;
    this.rumbleT -= dt;
    if (this.rumbleT < 0) {
      this.rumbleT = rand(4, 11);
      const o = this.out(null, rand(0.12, 0.28));
      this.burst(o, { f0: 280, f1: 40, dur: rand(1, 2), gain: 1 });
    }
  }
}
