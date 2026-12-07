/*
 * Trailer director. make_trailer.cjs injects this into the game page (?shot=trailer) after boot.
 *
 * The page's requestAnimationFrame is replaced by a manual stepper (see make_trailer.cjs), and
 * here timers and CSS animations are moved onto the same virtual clock. Every frame is then
 * exactly 1/30 s of game time however long the software renderer takes, so HUD banners, the
 * kill feed and toasts play at true speed in the footage.
 *
 * Each shot stages the fight, then drives either a cinematic camera (no HUD, no gun) or the
 * player itself (a simple aim bot over the real first-person view and HUD).
 */
(() => {
  const G = window.__game, g = G.raw, input = G.input.raw;
  const V3 = g.player.pos.constructor;
  const cam = g.camera;
  const Euler = cam.rotation.constructor;
  const FPS = 30, DT = 1 / FPS;

  /* ───────────── virtual clock ───────────── */

  let vnow = 0; // ms
  const timers = [];
  let nextId = 1;
  window.setTimeout = (fn, ms = 0, ...args) => { const id = nextId++; timers.push({ id, at: vnow + (+ms || 0), fn, args }); return id; };
  window.clearTimeout = (id) => { const i = timers.findIndex((t) => t.id === id); if (i >= 0) timers.splice(i, 1); };
  const runTimers = () => {
    timers.sort((a, b) => a.at - b.at);
    while (timers.length && timers[0].at <= vnow) {
      const t = timers.shift();
      try { if (typeof t.fn === 'function') t.fn(...t.args); } catch (e) { console.error(e); }
    }
  };
  const born = new WeakMap();
  const syncAnimations = () => {
    for (const a of document.getAnimations()) {
      if (!born.has(a)) born.set(a, vnow);
      a.pause();
      a.currentTime = vnow - born.get(a);
    }
  };

  /* ───────────── helpers ───────────── */

  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const lerp = (a, b, k) => a + (b - a) * k;
  const ease = (k) => { k = clamp(k, 0, 1); return k * k * (3 - 2 * k); };
  const mix3 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
  const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));
  const damp = (a, b, rate, dt) => lerp(a, b, 1 - Math.exp(-rate * dt));

  const place = (actor, x, z, yaw) => { actor.pos.set(x, 0, z); actor.vel.set(0, 0, 0); if (yaw !== undefined) actor.yaw = yaw; };
  const spawn = (type, x, z, opts = {}) => {
    const e = g.spawnEnemy(type, new V3(x, 0, z));
    e.spawnT = 0;
    if (opts.yaw !== undefined) e.yaw = opts.yaw;
    if (opts.hp) e.hp = opts.hp;
    e.sync(0);
    return e;
  };
  const squad = (spots, yaw = Math.PI) => g.teammates.forEach((t, i) => { if (spots[i]) place(t, spots[i][0], spots[i][1], yaw); });
  const hideSquad = () => g.teammates.forEach((t) => { t.posed = true; t.pos.set(0, -50, 400); t.model.root.position.copy(t.pos); });
  /** Seconds from the start of the current shot to a music cue (I3, I5, I6, W). */
  let info = { start: 0, cues: {} };
  const cue = (k) => (info.cues[k] ?? Infinity) - info.start;
  /** Clears a banner and callouts left over from staging, when the shot shouldn't repeat them. */
  const quiet = () => {
    g.hud.bannerT = 0; document.getElementById('banner').classList.remove('show');
    document.getElementById('toasts').innerHTML = '';
  };
  /** Keeps the squad where it was placed (it still turns and fires), for shots framed round it. */
  const holdSquad = () => g.teammates.forEach((t) => {
    const nav = t.navigate;
    t.navigate = function (game, goal, speed, dt, replan) { return nav.call(this, game, null, speed, dt, replan); };
  });
  /** Formation slots off to the sides, so first-person shots keep a clear line of fire. */
  const wideSlots = () => g.teammates.forEach((t, i) => { t.def = { ...t.def, slot: [[-3.4, 2.6], [3.6, 3.2], [4.8, 0.2]][i] }; });
  /** Faces the player towards a point; the aim bot then keeps it there. */
  const face = (x, y, z) => {
    const p = g.player, eye = p.eyePos();
    p.yaw = Math.atan2(-(x - eye.x), -(z - eye.z));
    p.pitch = Math.atan2(y - eye.y, Math.hypot(x - eye.x, z - eye.z));
  };
  const lookFrom = (from, to, fov = 50, roll = 0) => {
    cam.position.set(...from);
    cam.up.set(0, 1, 0);
    cam.lookAt(new V3(...to));
    if (roll) cam.rotateZ(roll);
    cam.fov = fov;
  };
  const blank = () => ({
    forward: 0, strafe: 0, sprint: false, sprintToggle: false, crouch: false, crouchPressed: false, crouchToggle: false,
    jump: false, reload: false, fire: false, firePressed: false, ads: false, lookX: 0, lookY: 0, padX: 0, padY: 0,
  });

  /** Aim bot: turns towards the nearest visible machine's head (or the core) and fires once on target. */
  const bot = { target: null, hold: 0 };
  function aim(dt, { rate = 9, cone = 0.035, core = false, head = true, ads = false, pick = null } = {}) {
    const p = g.player, eye = p.eyePos();
    const visible = (e) => e.alive && e.spawnT <= 0 && g.world.collision.visible(eye, e.center());
    if (core) bot.target = g.core.alive ? g.core : null;
    else if (!bot.target || !bot.target.alive || bot.target === g.core || !visible(bot.target)) {
      const fwd = p.forward();
      let best = null, score = Infinity;
      for (const e of (pick ? pick() : g.enemies)) {
        if (!visible(e)) continue;
        const to = e.center().sub(eye), d = to.length();
        const s = d * 0.25 + Math.acos(clamp(to.dot(fwd) / d, -1, 1)) * 12;
        if (s < score) { score = s; best = e; }
      }
      bot.target = best;
      bot.hold = 0.12; // a beat to swing onto the new target before firing
    }
    const t = bot.target;
    if (!t) return { fire: false };
    let at;
    if (t === g.core) at = g.core.aimPoint.clone().add(new V3(Math.sin(g.time * 3.1) * 0.35, Math.sin(g.time * 2.3) * 0.3, 0));
    else at = new V3(t.pos.x, t.pos.y + (head ? 1.98 : 1.45) * t.T.scale, t.pos.z);
    const yaw = Math.atan2(-(at.x - eye.x), -(at.z - eye.z));
    const pitch = Math.atan2(at.y - eye.y, Math.hypot(at.x - eye.x, at.z - eye.z));
    const ey = wrap(yaw - p.aimYaw), ep = pitch - p.aimPitch;
    const k = 1 - Math.exp(-rate * dt);
    p.yaw += ey * k;
    p.pitch = clamp(p.pitch + ep * k, -1.4, 1.4);
    bot.hold -= dt;
    return { fire: bot.hold <= 0 && Math.hypot(ey, ep) < cone, ads };
  }

  /**
   * Human aim: a reaction delay on each new target, an under-damped swing onto it (overshoot,
   * then settle, like a flick with a mouse), hand tremor, an aim point that wanders round the
   * body, and the trigger worked in short bursts. Recoil is only partly pulled down.
   */
  const rnd = (a, b) => a + Math.random() * (b - a);
  const ha = { target: null, react: 0, vy: 0, vp: 0, burst: 0, burstLen: 0.4, rest: 0, off: [0, 0], offT: 0, switchT: 0 };
  function humanAim(dt, { k = 115, zeta = 0.6, cone = 0.07, react = [0.14, 0.28], pick = null, head = 0.2, panic = 0, fire = true } = {}) {
    const p = g.player, eye = p.eyePos();
    const visible = (e) => e.alive && e.spawnT <= 0 && e.pos.distanceTo(p.pos) < 50 && g.world.collision.visible(eye, e.center());
    const pool = (pick ? pick() : g.enemies).filter(visible);
    ha.switchT -= dt;
    const fwd = p.forward();
    const offAngle = (e) => { const to = e.center().sub(eye); return Math.acos(clamp(to.dot(fwd) / to.length(), -1, 1)); };
    let lost = !ha.target || !ha.target.alive || !pool.includes(ha.target);
    // under pressure, snap round to a threat at the edge of the screen now and then
    if (panic && ha.switchT <= 0 && pool.length > 1) { lost = true; ha.switchT = panic * rnd(0.8, 1.3); }
    if (lost) {
      let best = null, score = Infinity;
      for (const e of pool) {
        if (e === ha.target && panic) continue;
        const d = e.pos.distanceTo(p.pos), a = offAngle(e);
        const sc = panic && ha.switchT > panic * 0.5 ? -a + d * 0.02 : a * 10 + d * 0.2;
        if (sc < score) { score = sc; best = e; }
      }
      if (best !== ha.target) { ha.target = best; ha.react = rnd(...react); ha.offT = 0; }
    }
    const t = ha.target;
    let ey = 0, ep = 0;
    if (t) {
      ha.offT -= dt;
      if (ha.offT <= 0) { ha.offT = rnd(0.25, 0.6); ha.off = [rnd(-0.18, 0.18), Math.random() < head ? 0.5 : rnd(-0.25, 0.2)]; }
      const s = t.T.scale, side = new V3(Math.cos(p.yaw), 0, -Math.sin(p.yaw));
      const at = new V3(t.pos.x, t.pos.y + (1.45 + ha.off[1]) * s, t.pos.z).addScaledVector(side, ha.off[0] * s);
      const yaw = Math.atan2(-(at.x - eye.x), -(at.z - eye.z));
      const pitch = Math.atan2(at.y - eye.y, Math.hypot(at.x - eye.x, at.z - eye.z));
      ey = wrap(yaw - p.aimYaw); ep = pitch - p.aimPitch * 0.65 - p.pitch * 0.35;
    }
    ha.react -= dt;
    if (!t || ha.react > 0) { ha.vy *= Math.exp(-5 * dt); ha.vp *= Math.exp(-5 * dt); }
    else {
      const c = 2 * zeta * Math.sqrt(k);
      ha.vy += (k * ey - c * ha.vy) * dt;
      ha.vp += (k * ep - c * ha.vp) * dt;
    }
    const tm = g.time;
    p.yaw += ha.vy * dt + (Math.sin(tm * 7.3) + Math.sin(tm * 12.9) * 0.6) * 0.0011;
    p.pitch = clamp(p.pitch + ha.vp * dt + Math.sin(tm * 9.1) * 0.0008, -1.3, 1.3);
    let shoot = false;
    if (fire && t && ha.react <= 0 && Math.hypot(ey, ep) < cone) {
      if (ha.rest > 0) ha.rest -= dt;
      else {
        shoot = true;
        ha.burst += dt;
        if (ha.burst > ha.burstLen) { ha.burst = 0; ha.rest = rnd(0.1, 0.28); ha.burstLen = rnd(0.25, 0.7); }
      }
    } else ha.burst = 0;
    return { fire: shoot };
  }
  /** Side-to-side strafing with sharp changes of direction. */
  const adad = (t, rate = 2.4, phase = 0) => { const v = Math.sin(t * rate + phase) + 0.35 * Math.sin(t * rate * 2.7 + phase * 2); return clamp(v * 2.2, -1, 1); };
  /** Turns the view towards a heading (and pitch) at a limited speed. */
  const turnTo = (dt, yaw, pitch = null, rate = 9) => {
    const p = g.player;
    p.yaw += wrap(yaw - p.yaw) * (1 - Math.exp(-rate * dt));
    if (pitch !== null) p.pitch = damp(p.pitch, pitch, rate, dt);
    ha.vy = 0; ha.vp = 0;
  };
  /** One frame of a button press at time `at`. */
  const tap = (t, at) => t >= at && t - DT < at;
  /** A pack of machines; `dmg` scales the damage each one does. */
  const pack = (list) => list.map(([x, z, type = 'grunt', hp]) => spawn(type, x, z, hp ? { hp } : {}));
  /** Downs the squad where it stands: the fight has gone badly. */
  const downSquad = (spots) => g.teammates.forEach((m, i) => {
    place(m, spots[i][0], spots[i][1], rnd(0, 6)); m.hp = 0; m.downT = 12 + i * 1.7; m.fall = 1;
  });

  /** The map's last numbered wave (10 in the city, 9 on the beach); one more is the core. */
  const LAST = () => (g.map?.waves || []).length || 10;
  /** HASH BEACH's machine-gun nests and barrages, fired on cue. */
  const assault = () => g.world.assault;

  /* ───────────── shots ───────────── */

  const SHOTS = {
    /** Dusk over Genesis Row; machines walk out of the haze towards camera. */
    opening: {
      cine: true, decrypt: 24,
      setup() {
        hideSquad();
        g.phase = 'intermission'; g.timer = 1e9; g.wave = 0;
        place(g.player, 0, 60);
        for (const [x, z] of [[-5, 9], [4.5, 7], [-1.5, 3], [7.5, 12], [-8.5, 13]]) {
          const e = spawn('grunt', x, z, { yaw: 0 });
          e.think = function () { this.mode = 'advance'; this.goal = new V3(this.pos.x * 0.4, 0, 60); this.target = null; this.los = false; };
        }
        return 0.4;
      },
      camera(t, k) { lookFrom(mix3([-2.6, 0.9, 47.5], [-1.2, 2.5, 41.5], ease(k)), mix3([0, 6.4, 0], [0, 5.2, 0], ease(k)), 52); },
    },

    /** Slow push on the shielded quantum core. */
    core: {
      cine: true, decrypt: 41,
      setup() {
        hideSquad();
        g.phase = 'intermission'; g.timer = 1e9; g.wave = 0;
        place(g.player, 0, 60);
        return 2.5;
      },
      camera(t, k) { lookFrom(mix3([8.2, 1.8, 15.5], [5.0, 3.3, 10.8], ease(k)), [0, 4.4, 0], lerp(46, 40, k), -0.03); },
    },

    /** The squad lines up, the vortex behind them. */
    squad: {
      cine: true, decrypt: 41,
      setup() {
        g.phase = 'intermission'; g.timer = 1e9; g.wave = 0;
        place(g.player, 0, 60);
        g.teammates.forEach((t, i) => {
          place(t, [-1.75, 0, 1.75][i], [33.8, 33.2, 33.8][i], [0.3, 0, -0.3][i]);
          t.posed = true; t.phase = 0.9 + i; t.amount = i === 1 ? 0 : 0.35;
        });
        return 0.3;
      },
      camera(t, k) { lookFrom(mix3([0.15, 0.5, 39.0], [0, 0.68, 37.5], ease(k)), mix3([0, 1.3, 33], [0, 1.15, 33], k), 40); },
    },

    /** WAVE 1 lands: first contact down Genesis Row. */
    wave1: {
      fps: true, decrypt: 26,
      setup() {
        if (this.fps) wideSlots();
        G.skipToWave(1); g.queue = [];
        place(g.player, 0, 35.5); face(0, 1.6, 20);
        squad([[-2.6, 34], [2.6, 33.5], [3.6, 36.8]]);
        for (const [x, z] of [[-3, 21], [2.5, 19], [6, 24], [-6.5, 18], [0.5, 14]]) spawn('grunt', x, z);
        return 0;
      },
      command(t, dt) { return { ...aim(dt, { rate: 7 }), strafe: Math.sin(t * 1.4) * 0.5 }; },
    },

    /** A Sentinel strides in, low angle. */
    sentinel: {
      cine: true, decrypt: 30,
      setup() {
        if (this.fps) wideSlots();
        G.skipToWave(3); g.queue = []; g.removePickups(() => true);
        place(g.player, 0, 37.5);
        squad([[-2.2, 33.5], [2.4, 34.2], [0.4, 35.6]]);
        this.e = spawn('sentinel', 1.2, 21.5, { yaw: 0, hp: 9000 });
        g.teammates.forEach((t) => { t.findTarget = () => null; });
        return 0.25;
      },
      camera(t, k) {
        const e = this.e;
        this.c = this.c || [e.pos.x - 2.9, 0.32, e.pos.z + 4.6];
        const goal = [e.pos.x - 2.9, 0.32, e.pos.z + 4.6 - k * 0.6];
        this.c = mix3(this.c, goal, 0.25);
        lookFrom(this.c, [e.pos.x, 1.95, e.pos.z], 44);
      },
    },

    /** Over the shoulder of HODL as the squad opens up. */
    squadfire: {
      cine: true, decrypt: 30,
      setup() {
        if (this.fps) wideSlots();
        G.skipToWave(2); g.queue = [];
        place(g.player, -0.5, 38); g.player.yaw = 0;
        squad([[-2.4, 35], [1.8, 34.6], [3.4, 37]], Math.PI);
        for (const [x, z] of [[-4, 21], [1, 19], [5, 23], [-1, 16], [7, 18], [-7, 15]]) spawn('grunt', x, z);
        return 1.1;
      },
      camera(t, k, dt) {
        const m = g.teammates[1];
        this.yaw = this.yaw === undefined ? m.yaw : damp(this.yaw, m.yaw, 3, dt);
        const f = [Math.sin(this.yaw), Math.cos(this.yaw)], r = [Math.cos(this.yaw), -Math.sin(this.yaw)];
        const from = [m.pos.x - f[0] * 2.8 - r[0] * 1.15, 1.55, m.pos.z - f[1] * 2.8 - r[1] * 1.15];
        lookFrom(from, [m.pos.x + f[0] * 12 - r[0] * 1.6, 1.15, m.pos.z + f[1] * 12 - r[1] * 1.6], 50);
      },
    },

    /** Down the sights: headshots and the kill feed. */
    kill: {
      fps: true, decrypt: 33,
      setup() {
        if (this.fps) wideSlots();
        G.skipToWave(2); g.queue = [];
        place(g.player, -1, 31); face(0, 1.8, 15);
        squad([[-3.4, 30], [2.2, 29.5], [1.2, 33]]);
        for (const [x, z] of [[-2, 17.5], [3, 15.5], [0, 12.5], [-5, 13]]) spawn('grunt', x, z);
        return 0.15;
      },
      command(t, dt) { return aim(dt, { rate: 11, cone: 0.02, ads: true }); },
    },

    /** Phase Drones glitch across the street. */
    phase: {
      cine: true, decrypt: 38,
      setup() {
        if (this.fps) wideSlots();
        G.skipToWave(3); g.queue = []; g.removePickups(() => true);
        place(g.player, 0, 33.5);
        squad([[-2.2, 30.5], [2.2, 31], [3.2, 34]]);
        this.d = spawn('phase', -2.5, 17, { hp: 9000 });
        this.d2 = spawn('phase', 3.5, 14.5, { hp: 9000 });
        this.d.phaseT = 99; this.d2.phaseT = 99;
        return 0.5;
      },
      before(t) {
        for (const [at, d] of [[0.45, this.d], [1.5, this.d], [1.0, this.d2]]) {
          if (t >= at && t - DT < at) d.phaseJump(g);
        }
      },
      camera(t, k, dt) {
        const c = this.d.center();
        const goal = [c.x + 5.2, 1.5, c.z + 3.6];
        this.p = this.p ? mix3(this.p, goal, 1 - Math.exp(-5 * dt)) : goal;
        this.l = this.l ? mix3(this.l, [c.x, c.y, c.z], 1 - Math.exp(-8 * dt)) : [c.x, c.y, c.z];
        lookFrom(this.p, this.l, 46);
      },
    },

    /** Quantum Overcharge: shredding a wave. */
    overcharge: {
      fps: true, decrypt: 36,
      setup() {
        if (this.fps) wideSlots();
        G.skipToWave(3); g.queue = []; g.removePickups(() => true);
        g.setOvercharge(true);
        place(g.player, 0, 27); face(0, 1.6, 12);
        squad([[-2.8, 26], [2.6, 25.5], [3.2, 29]]);
        for (const [x, z, type] of [[-3, 14, 'grunt'], [2, 12.5, 'phase'], [5, 16, 'grunt'], [-6, 15.5, 'grunt'], [0.5, 9, 'grunt'], [-2, 10, 'phase']]) spawn(type, x, z);
        return 0.1;
      },
      command(t, dt) { return { ...aim(dt, { rate: 12, cone: 0.05 }), strafe: Math.sin(t * 2) * 0.4 }; },
    },

    /** A wide arc round the squad holding East Block. */
    orbit: {
      cine: true, decrypt: 45,
      setup() {
        if (this.fps) wideSlots();
        G.skipToWave(4); g.queue = [];
        place(g.player, 22, 0, -Math.PI / 2); g.player.yaw = -Math.PI / 2;
        squad([[24, -2.4], [25, 2.2], [22.5, 3.2]], Math.PI / 2);
        this.foes = [[34, -3, 'grunt'], [36, 2, 'grunt'], [31.5, 4.5, 'grunt'], [38, -1, 'grunt'], [40, 1.5, 'sentinel'], [33, -6, 'phase']].map(([x, z, type]) => spawn(type, x, z));
        return 0.9;
      },
      before(t) {
        const e = this.foes[0];
        if (t >= 1.0 && t - DT < 1.0 && e.alive) {
          g.fx.explosion(e.center(), 1.6);
          g.audio.play('explosion', e.pos, 1);
          g.damageEnemy(e, 9999, { point: e.center(), dir: new V3(1, 0.2, 0).normalize(), source: g.teammates[0] });
        }
      },
      camera(t, k) {
        const a = lerp(2.25, 1.05, ease(k)), r = 7.2;
        lookFrom([23.5 + Math.cos(a) * r, lerp(2.6, 1.9, k), Math.sin(a) * r], [28, 1.3, 0.3], 50);
      },
    },

    /** Ledger West with the decryption past 85%. */
    decrypt: {
      fps: true, decrypt: [85, 89],
      setup() {
        if (this.fps) wideSlots();
        G.skipToWave(4); g.queue = [];
        place(g.player, -17, 0.5); face(-30, 1.6, 0);
        squad([[-15.5, -2.5], [-15, 2.8], [-13, 0.5]], -Math.PI / 2);
        for (const [x, z, type] of [[-31, -3, 'grunt'], [-33, 3, 'grunt'], [-29, 5, 'phase'], [-35.5, 0, 'grunt'], [-38, -2, 'sentinel']]) spawn(type, x, z);
        return 0.2;
      },
      command(t, dt) { return { ...aim(dt, { rate: 8 }), strafe: Math.sin(t * 1.2) * 0.6 }; },
    },

    /** WAVE 5 at the Core Gate: drop a Sentinel. */
    sentkill: {
      fps: true, decrypt: 62,
      setup() {
        if (this.fps) wideSlots();
        G.skipToWave(5); g.queue = [];
        place(g.player, 0, 25); face(0.5, 2.4, 12);
        squad([[-2.8, 24], [2.6, 23.5], [3.4, 27]]);
        this.s = spawn('sentinel', 0.6, 12.5, { hp: 480 });
        spawn('grunt', -4, 11); spawn('grunt', 4.5, 10);
        g.teammates.forEach((t) => { t.findTarget = () => null; });
        return 0;
      },
      command(t, dt) { return aim(dt, { rate: 10, cone: 0.06, head: false, ads: true, pick: () => (this.s.alive ? [this.s] : g.enemies) }); },
    },

    /** Tracking the squad as it pushes on the core. */
    charge: {
      cine: true, decrypt: 64,
      setup() {
        if (this.fps) wideSlots();
        G.skipToWave(5); g.queue = [];
        place(g.player, 0, 41); g.player.yaw = 0;
        squad([[-2.2, 43], [2.2, 43], [0.5, 44.5]], Math.PI);
        g.teammates.forEach((t) => { t.findTarget = () => null; });
        return 1.4;
      },
      command() { return { forward: 1 }; },
      camera(t, k) {
        const p = g.player.pos;
        lookFrom([p.x + 6.4, 1.05, p.z + 1.4], [p.x - 0.4, 1.1, p.z - 5.2], 48);
      },
    },

    /** Sprint, slide, fire. */
    slide: {
      fps: true, decrypt: 68,
      setup() {
        if (this.fps) wideSlots();
        G.skipToWave(5); g.queue = [];
        place(g.player, 0, 31); g.player.yaw = 0; g.player.pitch = 0.02;
        squad([[-2.8, 33], [2.6, 33.5], [3.4, 35]]);
        for (const [x, z, type] of [[-3.5, 14, 'grunt'], [3.5, 12.5, 'phase'], [0, 10, 'grunt'], [6, 15, 'grunt']]) spawn(type, x, z);
        return 0;
      },
      command(t, dt) {
        if (t < 0.55) return { forward: 1, sprint: true };
        if (t < 0.62) return { forward: 1, sprint: true, crouch: true, crouchPressed: true };
        if (t < 1.1) return { forward: 1, crouch: true, ...aim(dt, { rate: 9, cone: 0.06 }) };
        return { ...aim(dt, { rate: 10, cone: 0.05 }), strafe: 0.4 };
      },
    },

    /** The quantum shield gives way. */
    shield: {
      cine: true, decrypt: 70,
      setup() {
        if (this.fps) wideSlots();
        G.skipToWave(5); g.queue = [];
        place(g.player, 0, 30);
        squad([[-3.4, 14.5], [3.8, 12], [1.2, 16.5]]);
        holdSquad();
        g.teammates.forEach((t) => { t.findTarget = () => null; });
        return 0.4;
      },
      before(t) {
        if (t >= 0.62 && t - DT < 0.62) {
          g.startCorePhase();
          g.spawnT = 1e9;
          g.fx.explosion(g.core.aimPoint, 3.2);
          g.teammates.forEach((t) => { delete t.findTarget; });
        }
      },
      camera(t, k) { lookFrom(mix3([-9.5, 1.1, 15.5], [-7.6, 1.5, 12.6], ease(k)), [0, 4.6, 0], 52, 0.02); },
    },

    /** QUANTUM SHIELD DOWN: light up the core. */
    corefps: {
      fps: true, decrypt: [72, 66],
      setup() {
        if (this.fps) wideSlots();
        G.skipToWave(6); g.spawnT = 1e9;
        g.core.shieldPower = 0;
        place(g.player, 1.2, 17); face(0, 4.7, 0);
        squad([[-3.4, 14.5], [4, 12], [4.6, 16.5]]);
        spawn('grunt', -7, 6); spawn('phase', 6.5, 4);
        g.setOvercharge(true);
        return 0;
      },
      command(t, dt) { return { ...aim(dt, { core: true, rate: 8, cone: 0.08 }), strafe: Math.sin(t * 1.1) * 0.5 }; },
      after() { g.core.hp = Math.max(g.core.hp, g.core.maxHp * 0.62); },
    },

    /** Orbit the dying core, the whole squad firing. */
    coreorbit: {
      cine: true, decrypt: 58,
      setup() {
        if (this.fps) wideSlots();
        G.skipToWave(6); g.spawnT = 1e9;
        g.core.shieldPower = 0; g.core.hp = g.core.maxHp * 0.55;
        place(g.player, 0, 18);
        squad([[-6, 9.5], [7, 8], [2.5, 12.5]]);
        holdSquad();
        spawn('grunt', -9, -6); spawn('phase', 8, -7); spawn('grunt', 10, 3);
        return 1.2;
      },
      before(t) {
        if (Math.floor(t / 0.9) !== Math.floor((t - DT) / 0.9)) {
          const a = Math.random() * Math.PI * 2;
          const at = g.core.aimPoint.clone().add(new V3(Math.cos(a) * 2.2, Math.random() * 2 - 1, Math.sin(a) * 2.2));
          g.fx.explosion(at, 0.9 + Math.random() * 0.6);
          g.audio.play('explosion', at, 0.7);
        }
      },
      after() { g.core.hp = Math.max(g.core.hp, g.core.maxHp * 0.3); },
      camera(t, k) {
        const a = lerp(1.15, 2.95, ease(k)), r = lerp(13.5, 11.5, k);
        lookFrom([Math.cos(a) * r, lerp(1.6, 4.6, k), Math.sin(a) * r], [0, 4.2, 0], 50);
      },
    },

    /** Low angle past SATOSHI, firing up at the core. */
    corelow: {
      cine: true, decrypt: 52,
      setup() {
        if (this.fps) wideSlots();
        G.skipToWave(6); g.spawnT = 1e9;
        g.core.shieldPower = 0; g.core.hp = g.core.maxHp * 0.2;
        place(g.player, 0, 22);
        squad([[1.5, 10.6], [-4.5, 9], [5.2, 12.5]]);
        holdSquad();
        g.teammates.forEach((t) => { t.findTarget = () => g.core; });
        return 0.6;
      },
      after() { g.core.hp = Math.max(g.core.hp, g.core.maxHp * 0.12); },
      camera(t, k) { lookFrom(mix3([2.9, 0.42, 14.2], [2.5, 0.5, 13.2], ease(k)), [0.2, 4.6, 0], 40, -0.04); },
    },

    /** The killing burst: the core goes up. */
    coredeath: {
      fps: true, decrypt: 47,
      setup() {
        if (this.fps) wideSlots();
        G.skipToWave(6); g.spawnT = 1e9;
        g.core.shieldPower = 0; g.core.hp = g.core.maxHp * 0.05;
        // the shield-down banner and callout belong to the earlier shot
        g.hud.bannerT = 0; document.getElementById('banner').classList.remove('show');
        document.getElementById('toasts').innerHTML = '';
        place(g.player, 0.6, 14.5); face(0, 4.7, 0);
        squad([[-3.2, 12.5], [3.6, 10.5], [3.8, 15]]);
        g.setOvercharge(true);
        return 0;
      },
      command(t, dt) {
        if (g.core.alive) return aim(dt, { core: true, rate: 8, cone: 0.1 });
        // drink it in
        const p = g.player;
        p.pitch = damp(p.pitch, 0.42, 1.5, dt);
        return {};
      },
      before(t) { if (t >= 1.0 && g.core.alive) { g.core.hp = 0; g.winSequence(); } },
    },

    /* ───── gameplay cut: first person throughout ───── */

    /** WAVE 3 at North Node: run onto the quantum cell, overcharge, shred the wave. */
    g_qubit: {
      fps: true, decrypt: 34,
      setup() {
        place(g.player, 0.4, -16.5); g.player.yaw = 0; g.player.pitch = -0.04;
        squad([[-3.6, -15.5], [3.8, -15], [5, -18]], 0);
        G.skipToWave(2); g.queue = []; quiet();
        g.phase = 'intermission'; g.timer = 1e9;
        g.removePickups(() => true);
        this.cell = g.dropQubit(new V3(0.3, 0, -23.2), 60);
        for (const [x, z, type] of [[-3.5, -35, 'grunt'], [3, -37, 'phase'], [0, -40, 'grunt'], [-6.5, -38, 'phase'], [5.5, -33, 'grunt'], [1.5, -43, 'grunt']]) spawn(type, x, z);
        return 0;
      },
      before(t) {
        if (t < cue('I3')) g.hud.objective(`STOP THE QUANTUM DECRYPTION — first contact in ${Math.max(1, Math.ceil(cue('I3') - t))}…`);
        if (t >= cue('I3') && !this.waved) { this.waved = true; g.startWave(3); g.queue = []; g.removePickups((k) => k.type === 'qubit'); } },
      command(t, dt) {
        if (!g.player.overcharged) return { forward: 1, sprint: t > 0.15 };
        // overcharged: settle the sights, open fire on the drop
        const a = aim(dt, { rate: 9, cone: 0.05 });
        return { ...a, fire: a.fire && t >= cue('I3') - 0.05, forward: t < cue('I3') ? 0.3 : 0, strafe: t > cue('I3') ? Math.sin(t * 1.7) * 0.4 : 0 };
      },
    },

    /** East Block: down the sights, headshot after headshot. */
    g_east: {
      fps: true, decrypt: 41,
      setup() {
        G.skipToWave(4); g.queue = [];
        place(g.player, 21.5, 0.8); face(33, 1.9, 0);
        squad([[21.8, -3.6], [21.5, 4.6], [18.5, 2.5]], -Math.PI / 2);
        for (const [x, z] of [[32.5, -3], [35, 2], [31, 4.5], [37.5, -1.5], [39, 3]]) spawn('grunt', x, z);
        return 0.25;
      },
      before(t) {
        if (t >= 1.3 && t - DT < 1.3) for (const [x, z] of [[36, -4.5], [38.5, 1], [34, 5.5]]) spawn('grunt', x, z);
      },
      command(t, dt) { return aim(dt, { rate: 12, cone: 0.018, ads: true }); },
    },

    /** Ledger West: trading fire with a Sentinel until it drops. */
    g_sentinel: {
      fps: true, decrypt: [48, 52],
      setup() {
        G.skipToWave(4); g.queue = [];
        place(g.player, -16.5, 0.6); face(-28, 2.4, 0);
        squad([[-15, -3.2], [-14.5, 3.6], [-12.5, 1]], -Math.PI / 2);
        this.s = spawn('sentinel', -26.5, 0.5, { hp: 520 });
        spawn('grunt', -31, -4); spawn('grunt', -32, 5);
        return 0.6;
      },
      begin() { quiet();
      },
      command(t, dt) { return { ...aim(dt, { rate: 9, cone: 0.07, head: false, pick: () => (this.s.alive ? [this.s] : g.enemies) }), strafe: Math.sin(t * 1.3 + 1) * 0.8, crouch: t > 1.2 && t < 2.2 }; },
    },

    /** WAVE 5: sprint in from the side street and slide into the Core Gate fight. */
    g_wave5: {
      fps: true, decrypt: 63,
      setup() {
        place(g.player, -15.5, 7.5); g.player.yaw = -1.86; g.player.pitch = 0;
        squad([[-17.5, 4.5], [-17.5, 10.5], [-19.5, 7.5]], -Math.PI / 2);
        G.skipToWave(5); g.queue = [];
        for (const [x, z, type] of [[-2, 12.5, 'grunt'], [1.5, 9.5, 'phase'], [0, 15.5, 'grunt'], [3, 13, 'grunt'], [5, 8.5, 'grunt']]) spawn(type, x, z);
        return 0;
      },
      command(t, dt) {
        if (t < 0.7) return { forward: 1, sprint: true };
        if (t < 0.77) return { forward: 1, sprint: true, crouch: true, crouchPressed: true };
        if (t < 1.4) return { forward: 1, crouch: true, ...aim(dt, { rate: 10, cone: 0.06 }) };
        return { ...aim(dt, { rate: 11, cone: 0.05 }), strafe: -0.5 };
      },
    },

    /** Phase Drones blinking round the player; tracking them across the street. */
    g_phase: {
      fps: true, decrypt: 70,
      setup() {
        G.skipToWave(5); g.queue = [];
        place(g.player, 0.5, 29); face(0, 1.6, 18);
        squad([[-4.8, 28.6], [5.6, 28.2], [6.2, 31]]);
        this.d = [[-3.5, 18.5], [3.5, 16.5], [0.5, 13.5], [-6, 15]].map(([x, z]) => spawn('phase', x, z, { hp: 150 }));
        this.d.forEach((d) => { d.phaseT = 99; });
        return 0.2;
      },
      before(t) {
        // a jump roughly every half second, from whichever drone is not in the sights
        if (Math.floor(t / 0.55) !== Math.floor((t - DT) / 0.55)) {
          const free = this.d.filter((d) => d.alive && d !== bot.target);
          if (free.length) free[Math.floor(Math.random() * free.length)].phaseJump(g);
        }
      },
      begin() { quiet(); },
      command(t, dt) { return { ...aim(dt, { rate: 13, cone: 0.045 }), strafe: Math.sin(t * 1.9) * 0.25 }; },
    },

    /** QUANTUM SHIELD DOWN: from the west side of the plaza, everything into the core. */
    g_core: {
      fps: true, decrypt: [66, 58],
      setup() {
        G.skipToWave(6); g.spawnT = 1e9;
        g.core.shieldPower = 0;
        place(g.player, -11.5, 3.5); face(0, 4.7, 0);
        squad([[-13.5, 0], [-13, 7.5], [-15.5, 3.5]], -Math.PI / 2);
        spawn('grunt', -3, 13); spawn('phase', 6, 9); spawn('grunt', 5, -8);
        g.setOvercharge(true);
        return 0;
      },
      command(t, dt) { return { ...aim(dt, { core: true, rate: 8, cone: 0.09 }), strafe: Math.sin(t * 1.2) * 0.35 }; },
      after() { g.core.hp = Math.max(g.core.hp, g.core.maxHp * 0.45); },
    },

    /** The last burst and CORE DESTROYED. */
    g_kill: {
      fps: true, decrypt: 47,
      setup() {
        G.skipToWave(6); g.spawnT = 1e9;
        g.core.shieldPower = 0; g.core.hp = g.core.maxHp * 0.08;
        quiet();
        place(g.player, 7.5, 11); face(0, 4.7, 0);
        squad([[4, 12.5], [10.5, 8], [9.5, 13.5]]);
        g.setOvercharge(true);
        return 0;
      },
      command(t, dt) {
        if (g.core.alive) return aim(dt, { core: true, rate: 8, cone: 0.1 });
        const p = g.player;
        p.pitch = damp(p.pitch, 0.4, 1.4, dt);
        return { forward: -0.3 };
      },
      before(t) { if (t >= 1.5 && g.core.alive) { g.core.hp = 0; g.winSequence(); } },
    },

    /* ───── survival cut: movement, overwhelmed, escape, turn the tables ───── */

    /** Down Genesis Row at a sprint: hop, slide, and open up as WAVE 4 drops. */
    m_run: {
      fps: true, decrypt: 44, floor: 45,
      setup() {
        place(g.player, 0.3, 45); g.player.yaw = 0; g.player.pitch = 0.0;
        squad([[-3, 49], [3, 49], [0, 51]]);
        G.skipToWave(3); g.queue = []; quiet();
        g.phase = 'intermission'; g.timer = 1e9;
        g.removePickups(() => true);
        pack([[-3, 13], [3.5, 11], [0.5, 16.5], [-6.5, 15], [5.5, 17.5], [2, 7, 'phase']]);
        return 0;
      },
      before(t) {
        if (t < cue('I4')) g.hud.objective(`STOP THE QUANTUM DECRYPTION — next wave in ${Math.max(1, Math.ceil(cue('I4') - t))}…`);
        if (t >= cue('I4') && !this.waved) { this.waved = true; g.startWave(4); g.queue = []; }
      },
      command(t, dt) {
        if (t < 1.75) return { forward: 1, sprint: true, jump: tap(t, 0.85), crouchPressed: tap(t, 1.5), crouch: t > 1.5 };
        const a = humanAim(dt, { react: [0.2, 0.3] });
        return { ...a, forward: t < 3 ? 0.55 : 0.1, strafe: adad(t, 2.2), jump: tap(t, 3.6), crouch: t > 4.4 && t < 4.9 };
      },
    },

    /** East Block: jumping, strafing gunfight. */
    m_strafe: {
      fps: true, decrypt: 47, floor: 40,
      setup() {
        G.skipToWave(4); g.queue = []; quiet();
        place(g.player, 21.5, 1.2); face(31, 1.6, 0);
        squad([[19, -3.8], [19, 5], [17, 1]], -Math.PI / 2);
        pack([[31, -3], [33.5, 3.2], [29.5, 5.5], [35.5, -0.5], [37, 4, 'phase']]);
        return 0.3;
      },
      command(t, dt) {
        const a = humanAim(dt, { k: 125, zeta: 0.55 });
        return { ...a, ads: t > 1.5 && t < 2.3, strafe: adad(t, 2.8, 0.6), forward: 0.25, jump: tap(t, 0.7) || tap(t, 2.45) };
      },
    },

    /** Ledger West: run dry, reload on the move, pop back out down the sights. */
    m_reload: {
      fps: true, decrypt: 52, floor: 38, noTopUp: true,
      setup() {
        G.skipToWave(4); g.queue = []; quiet();
        place(g.player, -15.5, 1.5); face(-27, 1.6, 0);
        g.player.ammo = 5;
        squad([[-13, -3.5], [-12.5, 5], [-11, 1.5]], -Math.PI / 2);
        pack([[-27, -3], [-29, 3.5], [-31.5, 0.5], [-26, 6]]);
        return 0.1;
      },
      command(t, dt) {
        if (t < 0.5) return humanAim(dt, {});
        if (t < 1.75) { const a = humanAim(dt, { fire: false }); return { ...a, strafe: -1, crouch: t > 0.8, forward: -0.3 }; }
        return { ...humanAim(dt, { k: 130, cone: 0.05 }), ads: true, strafe: 0.35 };
      },
    },

    /** WAVE 5: the squad is down and machines pour in from every side. */
    m_swarm: {
      fps: true, decrypt: [70, 79], floor: 11, start: 72, dmg: 2.4,
      setup() {
        place(g.player, 0.5, 22.5); face(0, 1.6, 10);
        downSquad([[-2.6, 24.5], [3.2, 25.5], [-1, 27.5]]);
        G.skipToWave(5); g.queue = [];
        pack([[-3, 12.5], [2.5, 10.5], [5.5, 14], [-6, 15.5], [0, 8.5, 'sentinel', 2000], [-9, 21], [9.5, 22.5], [8, 17, 'phase'],
          [-8, 18, 'phase'], [-7.5, 11, 'sentinel', 2000], [4, 16], [-3, 17.5], [6.5, 9]]);
        g.enemies.forEach((e) => { e.restT = rnd(0, 0.4); });
        return 0;
      },
      command(t, dt) {
        const a = humanAim(dt, { k: 140, zeta: 0.5, react: [0.08, 0.16], panic: 0.9, cone: 0.09 });
        return { ...a, forward: -0.55, strafe: adad(t, 3.1), crouch: t > 2.1 && t < 2.6 };
      },
    },

    /** Get out: sprint for the cross street, a burst over the shoulder, slide round the corner. */
    m_escape: {
      fps: true, decrypt: 81, floor: 8, start: 14, dmg: 1.4,
      setup() {
        place(g.player, 1.5, 26); g.player.yaw = Math.PI; g.player.pitch = 0;
        downSquad([[-2.6, 24.5], [3.6, 23.5], [-1, 21]]);
        G.skipToWave(5); g.queue = []; quiet();
        pack([[-2, 15], [2.5, 13.5], [5, 17], [-5.5, 17.5], [0, 11, 'sentinel', 2000], [-8.5, 20], [8.5, 19, 'phase'], [3.5, 18.5], [-3, 19]]);
        g.enemies.forEach((e) => { e.restT = rnd(0, 0.3); });
        g.player.sinceHit = 0;
        return 0;
      },
      command(t, dt) {
        if (t < 0.75) { turnTo(dt, Math.PI, 0); return { forward: 1, sprint: true }; }
        if (t < 1.45) {
          // a look back at what's coming, firing blind as it backs away
          if (t < 0.95) turnTo(dt, 0.15, 0.02, 16);
          const a = t >= 0.95 ? humanAim(dt, { k: 150, react: [0.05, 0.1], cone: 0.12 }) : {};
          return { ...a, forward: -1 };
        }
        // steer for the middle of the cross street (z 30.5), heading east
        const p = g.player, tx = p.pos.x + 4.5, tz = 30.5;
        turnTo(dt, Math.atan2(-(tx - p.pos.x), -(tz - p.pos.z)), 0.0, 10);
        return { forward: 1, sprint: true, jump: tap(t, 2.0), crouchPressed: tap(t, 2.65), crouch: t > 2.65 && t < 3.0 };
      },
    },

    /** Round the corner: catch a breath, grab a quantum cell, turn and shred the chasers. */
    m_turn: {
      fps: true, decrypt: 78, floor: 20, start: 21,
      setup() {
        G.skipToWave(5); g.queue = []; quiet();
        place(g.player, 20, 30.6); face(10, 1.5, 30.5); hideSquad();
        g.player.sinceHit = 4.3;
        g.removePickups(() => true);
        g.dropQubit(new V3(17.6, 0, 30.4), 60);
        this.wave = [[7.5, 29.5], [5.5, 31.5], [8.5, 32], [3.5, 30], [6, 28.5, 'phase'], [1, 31]].map(([x, z, type]) => spawn(type || 'grunt', x, z));
        this.wave.forEach((e) => { e.spawnT = 0.4 + Math.random() * 0.8; });
        return 0;
      },
      command(t, dt) {
        if (!g.player.overcharged) { turnTo(dt, Math.PI / 2, -0.06, 6); return { forward: t > 0.35 ? 1 : 0 }; }
        return { ...humanAim(dt, { k: 130, zeta: 0.6, react: [0.1, 0.2], cone: 0.08 }), strafe: adad(t, 2.6), forward: t > 2.6 ? 0.4 : 0 };
      },
    },

    /** Back into Genesis Row on the offensive, a Sentinel falls, the last of them. */
    m_wipe: {
      fps: true, decrypt: 64, floor: 60,
      setup() {
        G.skipToWave(5); g.queue = []; quiet();
        place(g.player, 13.5, 30.5); face(2, 1.6, 29);
        g.player.hp = 85;
        g.setOvercharge(true);
        pack([[2.5, 28], [0, 32], [-2, 29.5], [4.5, 25.5], [1, 24.5, 'sentinel', 520], [-4, 26, 'phase'], [-1.5, 35]]);
        return 0.1;
      },
      command(t, dt) {
        const a = humanAim(dt, { k: 125, zeta: 0.62, react: [0.1, 0.2], cone: 0.08 });
        return { ...a, forward: 0.45, strafe: adad(t, 2.4, 1.3), jump: tap(t, 1.6), crouch: t > 2.8 && t < 3.3 };
      },
    },

    /* ───── push cut: ten waves through ten districts to the core ───── */

    /** High over Genesis Row: the whole route north, and the core burning at the end of it. */
    p_open: {
      cine: true, decrypt: 12, showAll: true, fog: 0.45,
      setup() {
        G.skipToWave(1); g.queue = []; quiet();
        g.phase = 'intermission'; g.timer = 1e9; g.wave = 0;
        g.removePickups(() => true);
        return 0.3;
      },
      camera(t, k) {
        const e = ease(k);
        lookFrom(mix3([7, 26, 64], [2, 9.5, 30], e), mix3([0, 9, -150], [0, 6, -230], e), lerp(46, 40, e), 0.02 * (1 - e));
      },
    },

    /** WAVE 1 on Genesis Row: first contact. */
    p_genesis: {
      fps: true, decrypt: 14,
      setup() {
        G.skipToWave(1); g.queue = []; quiet();
        g.phase = 'intermission'; g.timer = 1e9; g.wave = 0;
        place(g.player, 0.4, 45); face(0, 1.6, 28);
        squad([[-3.4, 46.5], [3.6, 47], [4.6, 44.5]], 0);
        pack([[-3, 29.5], [3.5, 27.5], [0.5, 24], [-6, 26.5], [6, 30.5]]);
        return 0.2;
      },
      begin() { g.startWave(1); g.queue = []; },
      command(t, dt) {
        const a = humanAim(dt, { react: [0.25, 0.35] });
        return { ...a, forward: 0.3, strafe: adad(t, 2.3) };
      },
    },

    /** Hash Alley: a sprint up the canyon of mining rigs, a hop, straight into the fight. */
    p_hash: {
      fps: true, decrypt: 31,
      setup() {
        G.skipToWave(5); g.queue = []; quiet();
        place(g.player, 0.4, -50); g.player.yaw = 0.04; g.player.pitch = 0.02;
        squad([[-3, -47], [3, -46.5], [0.5, -44]], 0);
        pack([[-3, -66], [3, -68.5], [0.5, -72], [-4.5, -71], [4.5, -63.5, 'phase']]);
        return 0;
      },
      command(t, dt) {
        if (t < 1.0) return { forward: 1, sprint: true, jump: tap(t, 0.55) };
        return { ...humanAim(dt, { react: [0.12, 0.2] }), forward: 0.2, strafe: adad(t, 2.6, 0.4) };
      },
    },

    /** Mempool Yards: low between the container stacks, the squad laying down fire. */
    p_mempool: {
      cine: true, decrypt: 38,
      setup() {
        G.skipToWave(6); g.queue = []; quiet();
        place(g.player, -10, -84);
        squad([[-13.5, -90], [-9.5, -91.5], [-11.5, -93.5]], 0);
        holdSquad();
        pack([[-13, -101], [-7, -103], [-10, -106, 'sentinel', 2000], [-15, -105, 'phase'], [-5, -99]]);
        return 0.8;
      },
      camera(t, k) { const e = ease(k); lookFrom(mix3([-3.2, 0.75, -84.5], [-4.0, 0.95, -86.8], e), [-10.5, 2.0, -101], 46, -0.03); },
    },

    /** WAVE 7: across the Halving Bridge, into the machines holding the far side. */
    p_bridge: {
      fps: true, decrypt: 47,
      setup() {
        G.skipToWave(7); g.queue = []; quiet();
        g.phase = 'intermission'; g.wave = 6;
        place(g.player, 0.3, -114); face(0, 1.6, -136);
        squad([[-3.5, -112.5], [3.5, -112], [0.5, -109.5]], 0);
        pack([[-3, -136], [3.5, -138], [0.5, -142, 'sentinel', 2000], [-5.5, -140, 'phase'], [5.5, -134.5]]);
        return 0;
      },
      begin() { g.startWave(7); g.queue = []; },
      command(t, dt) {
        const a = humanAim(dt, { k: 120, react: [0.2, 0.3] });
        return { ...a, forward: 0.55, strafe: adad(t, 2.1) * 0.7, ads: t > 2.2 && t < 3.1 };
      },
    },

    /** Cold Storage: sprint, slide into the vault yard, open up from the floor. */
    p_cold: {
      fps: true, decrypt: 53, floor: 50,
      setup() {
        G.skipToWave(8); g.queue = []; quiet();
        place(g.player, 14, -141); g.player.yaw = 0; g.player.pitch = 0;
        squad([[10.5, -138.5], [17.5, -138], [14.5, -136]], 0);
        pack([[10.5, -158], [17, -160], [14, -163.5, 'phase'], [20, -156], [8.5, -162]]);
        return 0;
      },
      command(t, dt) {
        if (t < 0.9) return { forward: 1, sprint: true, crouchPressed: tap(t, 0.55), crouch: t > 0.55 };
        return { ...humanAim(dt, { react: [0.1, 0.18] }), crouch: t < 1.4, strafe: t > 1.4 ? adad(t, 2.7, 1.1) : 0, forward: 0.15 };
      },
    },

    /** Orphan Blocks: the Warden walks out of the smoke. */
    p_warden: {
      cine: true, decrypt: 58,
      setup() {
        G.skipToWave(9); g.queue = []; quiet();
        place(g.player, -10, -166);
        squad([[-13, -172], [-7, -172.5], [-10.5, -169.5]], 0);
        holdSquad();
        this.w = spawn('elite', -10, -190, { hp: 9000, yaw: Math.PI });
        this.w.T = { ...this.w.T, speed: 0.8 };
        spawn('grunt', -14.5, -188); spawn('grunt', -5.5, -189);
        return 0.6;
      },
      camera(t, k) {
        const e = ease(k), w = this.w.pos;
        lookFrom(mix3([-6.4, 0.35, -176.5], [-7.0, 0.45, -177.6], e), [w.x, 2.6 + 0.2 * e, w.z], lerp(44, 38, e), 0.03);
      },
    },

    /** WAVE 9: everything into the Warden. */
    p_wardenfight: {
      fps: true, decrypt: [62, 57], floor: 28, start: 90, dmg: 1.5,
      setup() {
        G.skipToWave(9); g.queue = []; quiet();
        g.phase = 'intermission'; g.wave = 8;
        place(g.player, -9.5, -169.5); face(-10, 2.5, -186);
        squad([[-15, -165.5], [-4.5, -165], [-12.5, -163]], 0);
        this.w = spawn('elite', -10, -184, { hp: 2600, yaw: Math.PI });
        this.w.T = { ...this.w.T, speed: 1.0 };
        spawn('grunt', -15, -183); spawn('phase', -4, -181); spawn('grunt', -6.5, -188);
        return 0;
      },
      begin() { g.startWave(9); g.queue = []; },
      before(t) {
        // the Warden is the only target until it drops
        if (t > 4.3 && this.w.alive) this.w.hp = Math.min(this.w.hp, 40);
      },
      command(t, dt) {
        const w = this.w;
        const a = humanAim(dt, { k: 120, react: [0.12, 0.2], cone: 0.09, pick: () => (w.alive ? [w] : g.enemies) });
        return { ...a, strafe: adad(t, 2.5) * 0.8, forward: 0.2, jump: tap(t, 1.7) };
      },
    },

    /** WAVE 10 at the Core Gate: through the arch, the core dead ahead. */
    p_gate: {
      fps: true, decrypt: 66,
      setup() {
        G.skipToWave(10); g.queue = []; quiet();
        g.phase = 'intermission'; g.wave = 9;
        place(g.player, 0.3, -190); g.player.yaw = 0; g.player.pitch = 0.05;
        squad([[-3.5, -187.5], [3.5, -187], [0.5, -185]], 0);
        pack([[-4, -213], [4, -215], [0.5, -219, 'sentinel', 2000], [-6.5, -217, 'phase']]);
        return 0;
      },
      before(t) { if (tap(t, 0.15)) { g.startWave(10); g.queue = []; } },
      command(t, dt) {
        if (t < 1.4) { turnTo(dt, 0, 0.06, 4); return { forward: 1, sprint: true }; }
        return { ...humanAim(dt, { react: [0.15, 0.25] }), forward: 0.35, strafe: adad(t, 2.4) * 0.8 };
      },
    },

    /** QUANTUM SHIELD DOWN: the arena from the gate side. */
    p_shield: {
      cine: true, decrypt: 70,
      setup() {
        G.skipToWave(LAST()); g.queue = []; quiet();
        const c = g.core.pos;
        place(g.player, c.x, c.z + 30);
        squad([[c.x - 3.4, c.z + 14.5], [c.x + 3.8, c.z + 12], [c.x + 1.2, c.z + 16.5]], 0);
        holdSquad();
        g.teammates.forEach((m) => { m.findTarget = () => null; });
        return 0.4;
      },
      before(t) {
        if (tap(t, 0.5)) {
          g.startCorePhase();
          g.spawnT = 1e9;
          g.fx.explosion(g.core.aimPoint, 3.2);
          g.teammates.forEach((m) => { delete m.findTarget; });
        }
      },
      camera(t, k) {
        const c = g.core.pos, e = ease(k);
        lookFrom(mix3([c.x - 9.5, 1.1, c.z + 15.5], [c.x - 7.6, 1.5, c.z + 12.6], e), [c.x, 4.6, c.z], 52, 0.02);
      },
    },

    /** Everything into the core, Overcharged. */
    p_corefps: {
      fps: true, decrypt: [70, 62],
      setup() {
        G.skipToWave(LAST() + 1); g.spawnT = 1e9; quiet();
        const c = g.core.pos;
        g.core.shieldPower = 0;
        place(g.player, c.x - 11.5, c.z + 3.5); face(c.x, 4.7, c.z);
        squad([[c.x - 13.5, c.z], [c.x - 13, c.z + 7.5], [c.x - 15.5, c.z + 3.5]], -Math.PI / 2);
        spawn('grunt', c.x - 3, c.z + 13); spawn('phase', c.x + 6, c.z + 9); spawn('grunt', c.x + 5, c.z - 8);
        g.setOvercharge(true);
        return 0;
      },
      command(t, dt) { return { ...aim(dt, { core: true, rate: 6, cone: 0.1 }), strafe: adad(t, 1.6) * 0.6 }; },
      after() { g.core.hp = Math.max(g.core.hp, g.core.maxHp * 0.3); },
    },

    /** Round the dying core, the whole squad firing. */
    p_orbit: {
      cine: true, decrypt: 56,
      setup() {
        G.skipToWave(LAST() + 1); g.spawnT = 1e9; quiet();
        const c = g.core.pos;
        g.core.shieldPower = 0; g.core.hp = g.core.maxHp * 0.25;
        place(g.player, c.x, c.z + 18);
        squad([[c.x - 6, c.z + 9.5], [c.x + 7, c.z + 8], [c.x + 2.5, c.z + 12.5]]);
        holdSquad();
        spawn('grunt', c.x - 9, c.z - 6); spawn('phase', c.x + 8, c.z - 7); spawn('grunt', c.x + 10, c.z + 3);
        return 1.2;
      },
      before(t) {
        if (Math.floor(t / 0.8) !== Math.floor((t - DT) / 0.8)) {
          const a = Math.random() * Math.PI * 2;
          const at = g.core.aimPoint.clone().add(new V3(Math.cos(a) * 2.2, Math.random() * 2 - 1, Math.sin(a) * 2.2));
          g.fx.explosion(at, 0.9 + Math.random() * 0.6);
          g.audio.play('explosion', at, 0.7);
        }
      },
      after() { g.core.hp = Math.max(g.core.hp, g.core.maxHp * 0.12); },
      camera(t, k) {
        const c = g.core.pos, a = lerp(1.15, 2.7, ease(k)), r = lerp(13.5, 11.5, k);
        lookFrom([c.x + Math.cos(a) * r, lerp(1.6, 4.2, k), c.z + Math.sin(a) * r], [c.x, 4.2, c.z], 50);
      },
    },

    /** The last burst: CORE DESTROYED. */
    p_kill: {
      fps: true, decrypt: 45,
      setup() {
        G.skipToWave(LAST() + 1); g.spawnT = 1e9; quiet();
        const c = g.core.pos;
        g.core.shieldPower = 0; g.core.hp = g.core.maxHp * 0.08;
        place(g.player, c.x + 7.5, c.z + 11); face(c.x, 4.7, c.z);
        squad([[c.x + 4, c.z + 12.5], [c.x + 10.5, c.z + 8], [c.x + 9.5, c.z + 13.5]]);
        g.setOvercharge(true);
        return 0;
      },
      command(t, dt) {
        if (g.core.alive) return aim(dt, { core: true, rate: 6, cone: 0.1 });
        const p = g.player;
        p.pitch = damp(p.pitch, 0.4, 1.4, dt);
        return { forward: -0.3 };
      },
      before(t) { if (t >= 1.3 && g.core.alive) { g.core.hp = 0; g.winSequence(); } },
    },

    /* ───── beach cut: HASH BEACH, Operation Genesis Block ───── */

    /** From the sea: the landing craft run in on a burning beach under the bluffs. */
    b_sea: {
      cine: true, decrypt: 10,
      setup() {
        G.skipToWave(1); g.queue = []; quiet();
        g.phase = 'intermission'; g.timer = 1e9; g.wave = 0;
        const st = g.map.start;
        place(g.player, st.x, st.z);
        squad(st.squad, 0);
        holdSquad();
        return 0.5;
      },
      before(t) {
        if (Math.floor(t / 0.75) !== Math.floor((t - DT) / 0.75)) {
          const at = new V3(rnd(-30, 30), 0.3, rnd(14, 34));
          g.fx.explosion(at, rnd(1.0, 1.7));
          g.audio.play('explosion', at, 0.6);
        }
      },
      camera(t, k) { const e = ease(k); lookFrom(mix3([3.5, 2.3, 59.5], [2.0, 2.6, 55.0], e), mix3([0, 3.5, 20], [0, 3.2, 14], e), 46, 0.025 * Math.sin(t * 1.3)); },
    },

    /** In the craft: ramp up, shells landing, then RAMPS DOWN and off into the surf. */
    b_craft: {
      fps: true, decrypt: 12, hudFrom: 'I1',
      setup() {
        G.skipToWave(1); g.queue = []; quiet();
        g.phase = 'intermission'; g.timer = 1e9; g.wave = 0;
        g.removePickups(() => true);
        const st = g.map.start;
        place(g.player, st.x, st.z + 0.6); g.player.yaw = 0.05; g.player.pitch = 0.04;
        squad([[-2.6, 44.6], [2.6, 46.2], [2.7, 43.6]], 0);
        this.pack = [[-4, 24], [5, 21.5], [0.5, 17.5], [-9, 19.5], [8.5, 26], [-2, 13, 'sentinel', 2000]];
        return 0.3;
      },
      before(t) {
        if (t < cue('I1') && Math.floor(t / 0.9) !== Math.floor((t - DT) / 0.9)) {
          const at = new V3(rnd(-10, 10), 0.3, rnd(30, 37));
          g.fx.explosion(at, rnd(1.2, 1.8));
          g.audio.play('explosion', at, 0.8);
          g.player.shake = Math.min(1, g.player.shake + 0.35);
        }
        if (t >= cue('I1') && !this.landed) {
          this.landed = true;
          g.startWave(1); g.queue = [];
          pack(this.pack);
        }
      },
      command(t, dt) {
        const i1 = cue('I1');
        if (t < i1) { turnTo(dt, 0.05 + Math.sin(t * 0.9) * 0.18, 0.04 + Math.sin(t * 1.7) * 0.03, 3); return { crouch: true }; }
        if (t < i1 + 0.6) { turnTo(dt, 0, 0.02, 5); return {}; }
        if (t < i1 + 2.1) return { forward: 1, sprint: true };
        return { ...humanAim(dt, { react: [0.18, 0.28] }), forward: 0.35, strafe: adad(t, 2.4) * 0.7 };
      },
    },

    /** Tank Trap Flats: a machine-gun lane comes down, sidestep it, return fire. */
    b_flats: {
      fps: true, decrypt: 18,
      setup() {
        G.skipToWave(2); g.queue = []; quiet();
        place(g.player, -14, 8); face(-14, 1.6, -10);
        squad([[-18, 11], [-10, 11.5], [-14.5, 13.5]], 0);
        pack([[-18, -10], [-10, -12], [-14, -16, 'sentinel', 2000], [-6, -8], [-22, -6]]);
        return 0.2;
      },
      before(t) { if (tap(t, 0.1)) assault().volley(g, 1); },
      command(t, dt) {
        if (t < 1.1) return { ...humanAim(dt, { fire: false }), strafe: 1, sprint: false, forward: 0.2 };
        return { ...humanAim(dt, { react: [0.12, 0.2] }), strafe: adad(t, 2.6, 0.8) * 0.8, forward: 0.2, jump: tap(t, 1.6) };
      },
    },

    /** Seed Phrase Seawall: Phase Drones blinking along the top of the wall. */
    b_seawall: {
      fps: true, decrypt: 24,
      setup() {
        G.skipToWave(3); g.queue = []; quiet();
        place(g.player, 10, -26); face(10, 2, -42);
        squad([[6, -23], [14, -23.5], [10.5, -21]], 0);
        this.d = [[6, -42], [12, -44], [16, -41], [9, -47]].map(([x, z]) => spawn('phase', x, z, { hp: 200 }));
        this.d.forEach((d) => { d.phaseT = 99; });
        spawn('grunt', 3, -45); spawn('grunt', 18, -46);
        return 0.1;
      },
      before(t) {
        if (Math.floor(t / 0.6) !== Math.floor((t - DT) / 0.6)) {
          const free = this.d.filter((d) => d.alive && d !== ha.target);
          if (free.length) free[Math.floor(Math.random() * free.length)].phaseJump(g);
        }
      },
      command(t, dt) { return { ...humanAim(dt, { k: 125, react: [0.12, 0.2] }), strafe: adad(t, 2.2) * 0.6 }; },
    },

    /** Mempool Dunes: the squad pushes up the sand as a barrage walks in on them. */
    b_dunes: {
      cine: true, decrypt: 30,
      setup() {
        G.skipToWave(4); g.queue = []; quiet();
        place(g.player, -15.2, -60.8); // beside the camera, so the ambient shellfire stays off it
        squad([[-11, -66], [-5, -67], [-8.5, -63.5]], 0);
        holdSquad();
        pack([[-12, -82], [-4, -84], [-8, -88, 'sentinel', 2000], [-15, -86], [0, -80]]);
        return 0.6;
      },
      before(t) {
        if (tap(t, 0.15)) assault().shell(g, -17, -88, 1.0);
        if (tap(t, 0.6)) assault().shell(g, 1, -90, 1.0);
        if (tap(t, 1.2)) assault().shell(g, -9, -95, 0.9);
      },
      camera(t, k) { const e = ease(k); lookFrom(mix3([-16, 2.1, -59.8], [-15.3, 2.5, -61.0], e), [-7.5, 1.2, -77], 46, 0.03); },
    },

    /** WAVE 5 at Bluff Node: up the slope into the guns. */
    b_bluff: {
      fps: true, decrypt: 40,
      setup() {
        G.skipToWave(5); g.queue = []; quiet();
        g.phase = 'intermission'; g.wave = 4;
        place(g.player, 12, -88); face(12, 1.6, -106);
        squad([[8, -85.5], [16, -85], [12.5, -83]], 0);
        pack([[8, -104], [16, -106], [12, -110, 'sentinel', 2000], [4, -108, 'phase'], [20, -102]]);
        return 0;
      },
      begin() { g.startWave(5); g.queue = []; },
      before(t) { if (tap(t, 1.4)) assault().volley(g, 1); },
      command(t, dt) {
        const a = humanAim(dt, { k: 120, react: [0.2, 0.3] });
        return { ...a, forward: 0.45, strafe: adad(t, 2.3) * 0.7, jump: tap(t, 2.2) };
      },
    },

    /** Trench Ledger: a sprint and a slide into the trench line, firing from the floor. */
    b_trench: {
      fps: true, decrypt: 46,
      setup() {
        G.skipToWave(6); g.queue = []; quiet();
        place(g.player, -4, -114); g.player.yaw = 0; g.player.pitch = 0;
        squad([[-8, -111], [0, -110.5], [-4.5, -108.5]], 0);
        pack([[-8, -132], [0, -134], [-4, -138, 'phase'], [-12, -130], [4, -129]]);
        return 0;
      },
      command(t, dt) {
        if (t < 0.9) return { forward: 1, sprint: true, crouchPressed: tap(t, 0.6), crouch: t > 0.6 };
        return { ...humanAim(dt, { react: [0.1, 0.18] }), crouch: t < 1.5, strafe: t > 1.5 ? adad(t, 2.6, 1.1) : 0, forward: 0.15 };
      },
    },

    /** Pillbox Ridge: pinned behind the sandbags, machine-gun fire raking the ground. */
    b_pillbox: {
      cine: true, decrypt: 52,
      setup() {
        G.skipToWave(7); g.queue = []; quiet();
        place(g.player, 14, -139);
        squad([[11.5, -143], [16.5, -143.5], [14, -141]], 0);
        holdSquad();
        pack([[10, -158], [18, -160], [14, -164, 'sentinel', 2000], [22, -156]]);
        return 0.6;
      },
      before(t) {
        if (tap(t, 0.1)) assault().volley(g, 2);
        if (tap(t, 1.6)) assault().volley(g, 2);
        if (tap(t, 0.9)) assault().shell(g, 20.5, -146, 1.0);
      },
      camera(t, k) { const e = ease(k); lookFrom(mix3([21.5, 0.55, -138.5], [20.5, 0.65, -139.6], e), [13.5, 1.3, -147], 46, 0.03); },
    },

    /** WAVE 8 on Halving Hill: the Warden on the crest. */
    b_hill: {
      fps: true, decrypt: [60, 56], floor: 32, start: 92, dmg: 0.9,
      setup() {
        G.skipToWave(8); g.queue = []; quiet();
        g.phase = 'intermission'; g.wave = 7;
        place(g.player, -9.5, -165); face(-10, 2.5, -183);
        squad([[-15, -161], [-4.5, -160.5], [-12.5, -158.5]], 0);
        this.w = spawn('elite', -10, -183, { hp: 3200, yaw: Math.PI });
        this.w.T = { ...this.w.T, speed: 1.0 };
        spawn('grunt', -15, -180); spawn('phase', -4, -178); spawn('grunt', -6.5, -186);
        return 0;
      },
      begin() { g.startWave(8); g.queue = []; },
      before(t) {
        if (tap(t, 1.2)) assault().shell(g, -3.5, -167, 1.0);
        if (t > 4.2 && this.w.alive) this.w.hp = Math.min(this.w.hp, 40);
      },
      command(t, dt) {
        const w = this.w;
        const a = humanAim(dt, { k: 120, react: [0.12, 0.2], cone: 0.09, pick: () => (w.alive ? [w] : g.enemies) });
        return { ...a, strafe: adad(t, 2.5) * 0.8, forward: 0.2, jump: tap(t, 1.9) };
      },
    },

    /** WAVE 9: storm the Core Bunker. */
    b_bunker: {
      fps: true, decrypt: 64,
      setup() {
        G.skipToWave(9); g.queue = []; quiet();
        g.phase = 'intermission'; g.wave = 8;
        place(g.player, 0.3, -189); g.player.yaw = 0; g.player.pitch = 0.05;
        squad([[-3.5, -186.5], [3.5, -186], [0.5, -184]], 0);
        pack([[-4, -211], [4, -213], [0.5, -217, 'sentinel', 2000], [-6.5, -215, 'phase']]);
        return 0;
      },
      begin() { g.startWave(9); g.queue = []; },
      command(t, dt) {
        if (t < 1.4) { turnTo(dt, 0, 0.06, 4); return { forward: 1, sprint: true }; }
        return { ...humanAim(dt, { react: [0.15, 0.25] }), forward: 0.35, strafe: adad(t, 2.4) * 0.8 };
      },
    },

    /** The core fight on the beach, seen from the bunker side looking back down towards the sea. */
    b_shield: {
      cine: true, decrypt: 70,
      setup() {
        G.skipToWave(LAST()); g.queue = []; quiet();
        const c = g.core.pos;
        place(g.player, c.x, c.z - 16);
        squad([[c.x - 3.4, c.z - 12.5], [c.x + 3.8, c.z - 11], [c.x + 1.2, c.z - 14.5]], Math.PI);
        holdSquad();
        g.teammates.forEach((m) => { m.findTarget = () => null; });
        return 0.4;
      },
      before(t) {
        if (tap(t, 0.5)) {
          g.startCorePhase(); g.spawnT = 1e9;
          g.fx.explosion(g.core.aimPoint, 3.2);
          g.teammates.forEach((m) => { delete m.findTarget; });
        }
      },
      camera(t, k) {
        const c = g.core.pos, e = ease(k);
        lookFrom(mix3([c.x + 9.5, 1.1, c.z - 14.5], [c.x + 7.6, 1.5, c.z - 11.8], e), [c.x, 4.6, c.z], 52, -0.02);
      },
    },
    b_corefps: {
      fps: true, decrypt: [70, 62],
      setup() {
        G.skipToWave(LAST() + 1); g.spawnT = 1e9; quiet();
        const c = g.core.pos;
        g.core.shieldPower = 0;
        place(g.player, c.x + 11, c.z - 5); face(c.x, 4.7, c.z);
        squad([[c.x + 13.5, c.z - 1], [c.x + 13, c.z - 8.5], [c.x + 15.5, c.z - 4.5]], Math.PI / 2);
        spawn('grunt', c.x - 6, c.z + 10); spawn('phase', c.x - 7, c.z - 6); spawn('grunt', c.x + 3, c.z + 12);
        g.setOvercharge(true);
        return 0;
      },
      command(t, dt) { return { ...aim(dt, { core: true, rate: 6, cone: 0.1 }), strafe: adad(t, 1.6) * 0.6 }; },
      after() { g.core.hp = Math.max(g.core.hp, g.core.maxHp * 0.3); },
    },
    b_orbit: {
      cine: true, decrypt: 56,
      setup() {
        G.skipToWave(LAST() + 1); g.spawnT = 1e9; quiet();
        const c = g.core.pos;
        g.core.shieldPower = 0; g.core.hp = g.core.maxHp * 0.25;
        place(g.player, c.x, c.z - 18);
        squad([[c.x - 6, c.z - 9.5], [c.x + 7, c.z - 8], [c.x + 2.5, c.z - 12.5]], Math.PI);
        holdSquad();
        spawn('grunt', c.x - 9, c.z + 6); spawn('phase', c.x + 8, c.z + 7); spawn('grunt', c.x + 10, c.z - 3);
        return 1.2;
      },
      before(t) {
        if (Math.floor(t / 0.8) !== Math.floor((t - DT) / 0.8)) {
          const a = Math.random() * Math.PI * 2;
          const at = g.core.aimPoint.clone().add(new V3(Math.cos(a) * 2.2, Math.random() * 2 - 1, Math.sin(a) * 2.2));
          g.fx.explosion(at, 0.9 + Math.random() * 0.6);
          g.audio.play('explosion', at, 0.7);
        }
      },
      after() { g.core.hp = Math.max(g.core.hp, g.core.maxHp * 0.12); },
      camera(t, k) {
        const c = g.core.pos, a = lerp(-1.0, -2.3, ease(k)), r = lerp(13.5, 11.5, k);
        lookFrom([c.x + Math.cos(a) * r, lerp(1.6, 4.0, k), c.z + Math.sin(a) * r], [c.x, 4.2, c.z], 50);
      },
    },
    b_kill: {
      fps: true, decrypt: 45,
      setup() {
        G.skipToWave(LAST() + 1); g.spawnT = 1e9; quiet();
        const c = g.core.pos;
        g.core.shieldPower = 0; g.core.hp = g.core.maxHp * 0.08;
        place(g.player, c.x - 7.5, c.z - 11); face(c.x, 4.7, c.z);
        squad([[c.x - 4, c.z - 12.5], [c.x - 10.5, c.z - 8], [c.x - 9.5, c.z - 13.5]], Math.PI);
        g.setOvercharge(true);
        return 0;
      },
      command(t, dt) {
        if (g.core.alive) return aim(dt, { core: true, rate: 6, cone: 0.1 });
        const p = g.player;
        p.pitch = damp(p.pitch, 0.4, 1.4, dt);
        return { forward: -0.3 };
      },
      before(t) { if (t >= 1.3 && g.core.alive) { g.core.hp = 0; g.winSequence(); } },
    },

    /** Poster still, wide: from over the surf, the landing craft, the burning beach and the core's beam into a sunset. */
    poster_epic: {
      cine: true, decrypt: 20, showAll: true, fog: 0.42,
      setup() {
        G.skipToWave(1); g.queue = []; quiet();
        g.phase = 'intermission'; g.timer = 1e9; g.wave = 0;
        const st = g.map.start;
        place(g.player, st.x, st.z);
        squad([[-3, 31], [3.5, 33], [0.5, 29]], 0);
        holdSquad();
        pack([[-6, 12], [4, 10], [12, 6], [-14, 4], [0, 2, 'sentinel', 4000], [-24, 0], [22, -2], [8, -6], [-8, -10],
          [-4, -40], [10, -42], [-18, -44], [20, -48], [2, -66], [-12, -72]]);
        // poster light: a red-gold sunset over the bluffs in place of the grey dawn, and no banners
        const w = g.world;
        w.banner.visible = false;
        g.fx.haze = [0.34, 0.16, 0.11];
        const Mat = w.sky.material.constructor;
        // the sea, relit for the sunset: dark water, the sky's glow on the swell, foam at the lip
        const old = w.sea.material;
        w.sea.material = new Mat({
          uniforms: { time: old.uniforms.time },
          vertexShader: old.vertexShader.replace('#include <fog_pars_vertex>', '').replace('#include <fog_vertex>', ''),
          fragmentShader: `
            uniform float time; varying vec3 vPos; varying float vCrest;
            float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
            float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
              return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }
            void main(){
              float edge = 38.9 + sin(vPos.x * 0.31 + time * 0.8) * 0.45 + sin(time * 1.1 + vPos.x * 0.07) * 0.65;
              if (vPos.z < edge) discard;
              float g1 = n(vPos.xz * vec2(0.5, 1.6) + vec2(time * 0.3, time * 0.6));
              float g2 = n(vPos.xz * vec2(1.4, 4.2) - vec2(time * 0.5, 0.0));
              float swell = g1 * 0.6 + g2 * 0.4;
              vec3 col = mix(vec3(0.006, 0.005, 0.01), vec3(0.03, 0.014, 0.01), smoothstep(90.0, 42.0, vPos.z));
              col += vec3(0.7, 0.24, 0.06) * smoothstep(0.72, 0.95, swell) * 0.35;
              col += vec3(0.25, 0.08, 0.03) * smoothstep(0.5, 0.75, swell) * 0.12;
              float lip = 1.0 - smoothstep(0.1, 2.4, vPos.z - edge);
              float crest = smoothstep(0.7, 0.98, vCrest) * smoothstep(0.5, 0.8, g2) * (1.0 - smoothstep(55.0, 85.0, vPos.z));
              float foam = clamp(lip * smoothstep(0.2, 0.7, swell + lip * 0.3) * 1.3 + crest * 0.6, 0.0, 1.0);
              col = mix(col, vec3(0.55, 0.36, 0.26), foam);
              gl_FragColor = vec4(col, 1.0);
              #include <tonemapping_fragment>
              #include <colorspace_fragment>
            }`,
        });
        w.container.traverse((o) => {
          if (o.isHemisphereLight) { o.color.setHex(0xffb38a); o.groundColor.setHex(0x3a2018); o.intensity = 0.95; }
          if (o.isDirectionalLight && o === w.sun) { o.color.setHex(0xff8a44); o.intensity = 3.2; }
          else if (o.isDirectionalLight) { o.color.setHex(0xff6a3a); o.intensity = 1.1; }
        });
        g.scene.fog.color.setHex(0x8a4630);
        w.sky.material = new Mat({
          side: w.sky.material.side, depthWrite: false, fog: false,
          uniforms: { time: { value: 0 } },
          vertexShader: w.sky.material.vertexShader,
          fragmentShader: `
            uniform float time; varying vec3 dir;
            float h(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
            float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f);
              return mix(mix(h(i),h(i+vec2(1,0)),f.x), mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x), f.y); }
            float fbm(vec2 p){ float v=0.0, a=0.5; for(int i=0;i<5;i++){ v+=a*n(p); p=p*2.03+11.0; a*=0.5; } return v; }
            void main(){
              vec3 d = normalize(dir);
              float y = max(d.y, 0.0);
              vec3 sd = normalize(vec3(0.32, 0.075, -1.0));
              float s = max(dot(d, sd), 0.0);
              vec3 col = mix(vec3(0.95, 0.3, 0.05), vec3(0.32, 0.05, 0.035), smoothstep(0.0, 0.12, y));
              col = mix(col, vec3(0.05, 0.012, 0.03), smoothstep(0.08, 0.26, y));
              col = mix(col, vec3(0.006, 0.006, 0.016), smoothstep(0.22, 0.5, y));
              col += vec3(1.0, 0.36, 0.08) * pow(s, 40.0) * 0.7 * (1.0 - smoothstep(0.0, 0.3, y)) + vec3(1.0, 0.7, 0.35) * pow(s, 400.0) * 1.5;
              vec2 uv = d.xz / (y + 0.12);
              float c = fbm(uv * 0.9 + vec2(3.0, 1.0));
              float streak = fbm(vec2(uv.x * 0.45, uv.y * 2.2) + 7.0);
              float cloud = smoothstep(0.42, 0.7, c * 0.65 + streak * 0.5) * smoothstep(0.01, 0.12, y);
              vec3 lit = mix(vec3(0.03, 0.008, 0.014), vec3(1.0, 0.34, 0.08), clamp(pow(s, 30.0) * 0.9 + (1.0 - smoothstep(0.0, 0.18, y)) * 0.55, 0.0, 1.0));
              col = mix(col, lit * (0.4 + 0.9 * (1.0 - c)), cloud * 0.92);
              col += vec3(1.0, 0.93, 0.75) * smoothstep(0.9985, 0.9995, s);
              col = mix(vec3(0.6, 0.2, 0.06), col, smoothstep(-0.03, 0.03, d.y));
              gl_FragColor = vec4(col, 1.0);
              #include <tonemapping_fragment>
              #include <colorspace_fragment>
            }`,
        });
        return 1.2;
      },
      before(t) {
        if (tap(t, 0.02)) assault().volley(g, 2);
        if (tap(t, 0.1)) assault().shell(g, -10, 16, 0.5);
        if (tap(t, 0.3)) assault().shell(g, 14, 20, 0.5);
        if (Math.floor(t / 0.22) !== Math.floor((t - DT) / 0.22)) {
          const at = new V3(rnd(-34, 34), 0.3, rnd(-30, 30));
          g.fx.explosion(at, rnd(1.3, 2.2));
        }
      },
      camera(t, k) { lookFrom([18, 11.5, 82], [-2, 10, -60], 54); },
    },

    /** Poster still: low on the sand as the squad storms the beach, the core's beam over the bluffs. */
    poster_beach: {
      cine: true, decrypt: 20,
      setup() {
        G.skipToWave(1); g.queue = []; quiet();
        place(g.player, 1.0, 27);
        squad([[-1.6, 22.8], [2.6, 21.6], [0.4, 19.6]], 0);
        holdSquad();
        pack([[-4, 6], [3, 4], [0.5, 1, 'sentinel', 4000], [-8, 3], [7, 7]]);
        // keep the bunker banners out of the still
        g.scene.traverse((o) => { if (o.isMesh && o.material === g.world.banner) o.visible = false; });
        return 1.0;
      },
      before(t) {
        if (tap(t, 0.05)) assault().shell(g, -7.5, 9, 0.6);
        if (tap(t, 0.25)) assault().volley(g, 1);
      },
      camera(t, k) { lookFrom([2.4, 0.45, 25.2], [-0.4, 3.6, 2], 58, 0.035); },
    },
  };

  /* ───────────── hooks ───────────── */

  let shot = null, t = 0, k = 0, frames = 1, recording = false;
  const sfx = [];
  const listener = () => {
    if (shot && shot.cine) {
      const e = new Euler().setFromQuaternion(cam.quaternion, 'YXZ');
      return { x: cam.position.x, z: cam.position.z, yaw: e.y };
    }
    const p = g.player;
    return { x: p.pos.x, z: p.pos.z, yaw: p.yaw };
  };
  g.audio.play = (name, pos = null, vol = 1) => {
    if (!recording) return;
    let pan = 0;
    if (pos) {
      const L = listener();
      const dx = pos.x - L.x, dz = pos.z - L.z, d = Math.hypot(dx, dz);
      vol *= 1 / (1 + (d / 11) ** 1.6);
      if (d > 0.5) pan = clamp((dx * Math.cos(L.yaw) - dz * Math.sin(L.yaw)) / d, -1, 1) * 0.8;
    }
    sfx.push([+t.toFixed(4), name, +vol.toFixed(4), +pan.toFixed(3)]);
  };
  g.onEnd = () => {};
  // survival shots take real damage (scaled by shot.dmg) down to a floor
  const hurt = g.hurtPlayer.bind(g);
  g.hurtPlayer = (amount, from, who) => hurt(amount * ((shot && shot.dmg) || 1), from, who);
  g.updateWaves = () => {}; // waves are staged by hand
  g.teammates.forEach((m) => { m.damage = () => {}; }); // nobody goes down mid-shot

  input.command = (dt) => {
    let c = blank();
    if (dt > 0 && shot && shot.command) {
      const over = shot.command(t, dt) || {};
      c = Object.assign(c, over);
      c.firePressed = !!c.fire && !bot.firing;
      bot.firing = !!c.fire;
    }
    input.state = c;
    return c;
  };
  const update = g.update.bind(g);
  g.update = (dt, cmd) => {
    if (dt > 0) {
      if (shot && shot.before) shot.before(t, dt);
      // short shots shouldn't spend their time on a reload
      if (shot && shot.fps && !shot.noTopUp && g.player.ammo < 6 && !g.player.reloading) g.player.ammo = g.player.magSize;
      update(dt, cmd);
      if (shot && shot.after) shot.after(t, dt);
      if (shot && shot.hudFrom && t >= cue(shot.hudFrom)) document.getElementById('hud').style.visibility = 'visible';
      if (shot && shot.floor !== undefined) g.player.hp = Math.max(g.player.hp, shot.floor);
      if (shot) {
        const d = shot.decrypt ?? 30;
        g.decrypt = Array.isArray(d) ? lerp(d[0], d[1], k) : d;
        if (g.phase === 'wave') {
          const n = Math.max(1, g.enemies.length);
          g.hud.objective(`STOP THE QUANTUM DECRYPTION — ${n} ${n === 1 ? 'machine' : 'machines'} remaining`);
        }
      }
    }
    if (shot && shot.camera) {
      shot.camera(t, k, dt);
      cam.updateProjectionMatrix();
      cam.updateMatrixWorld();
    }
  };

  const advance = () => {
    G.tick(DT);
    vnow += 1000 / FPS;
    runTimers();
  };

  let fog0 = null;
  window.__trailer = {
    shots: Object.keys(SHOTS),
    /** Stages a shot and runs its warm-up without rendering. */
    setup(name, count, at) {
      shot = SHOTS[name];
      if (at) info = at;
      frames = count;
      g.world.showAll = !!shot.showAll;
      if (fog0 === null) fog0 = g.scene.fog.density;
      g.scene.fog.density = fog0 * (shot.fog ?? 1);
      g.player.god = true;
      const warm = shot.setup() || 0;
      if (shot.floor !== undefined) { g.player.god = false; if (shot.start) g.player.hp = shot.start; }
      // in first person the squad holds its marks, so nobody wanders across the line of fire
      if (shot.fps) holdSquad();
      document.getElementById('hud').style.visibility = shot.cine || shot.hudFrom ? 'hidden' : 'visible';
      g.viewmodel.scene.visible = !shot.cine;
      const n = Math.max(1, Math.round(warm * FPS));
      for (let i = 0; i < n; i++) { t = (i - n) * DT; k = 0; advance(); }
      t = 0; k = 0;
      if (shot.begin) shot.begin();
      recording = true;
      bot.target = null;
    },
    /** Moves to frame i (simulating any frames skipped) and draws it. */
    frame(i, last) {
      while (Math.round(t * FPS) < i) { advance(); t += DT; k = frames > 1 ? clamp(t / ((frames - 1) * DT), 0, 1) : 0; }
      window.__step(0); // draw without advancing time
      syncAnimations();
      return last ? sfx : null;
    },
  };
})();
