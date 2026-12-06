import * as THREE from 'three';
import { CORE, BOUNDS } from '../world/layout.js';

const rad = THREE.MathUtils.degToRad;

/** window.__game hooks and URL presets for automated screenshots. */
export function setupDebug(game, { deploy, params, input, tick, music, pipeline, switchMap, online }) {
  window.__game = {
    /** Online play state. */
    get net() { return online?.()?.info || { role: null, code: null, peers: 0, lastSnapshotAge: null }; },
    get state() { return game.state; },
    get phase() { return game.phase; },
    get player() { return game.player; },
    get teammates() { return game.teammates; },
    get enemies() { return game.enemies; },
    get core() { return game.core; },
    get wave() { return game.wave; },
    get kills() { return game.kills; },
    get score() { return game.score; },
    get corpses() { return game.corpses; },
    get ghosts() { return game.ghosts; },
    get pickups() { return game.pickups; },
    get decryption() { return game.decrypt; },
    setDecryption(pct) { game.decrypt = Math.max(0, Math.min(100, +pct)); },
    /** Score state, for tests. */
    get music() {
      return {
        level: music.level, target: music.target, calm: music.calm, muted: music.muted, paused: music.paused,
        sting: music.sting, ready: music.ready, riser: !!music.riser, pending: music.pending && { ...music.pending },
        ctx: { state: music.ctxState, time: music.ctx?.currentTime ?? 0 },
        busGain: music.bus?.gain.value ?? null, muteGain: music.muteGain?.gain.value ?? null,
        pauseGain: music.pauseGain?.gain.value ?? null, lowpass: music.pauseFilter?.frequency.value ?? null,
        duckGain: music.duckGain?.gain.value ?? null, stats: { ...music.stats }, raw: music,
      };
    },
    /** Toggles Quantum Overcharge. */
    overcharge(on = true) { game.setOvercharge(!!on); return game.player.overT; },
    input: {
      /** The command built on the last simulated frame. */
      get state() { return input.state; },
      get move() { return { forward: input.state.forward, strafe: input.state.strafe }; },
      get look() { return { x: input.state.lookX + input.state.padX, y: input.state.lookY + input.state.padY }; },
      get fire() { return input.state.fire; },
      get scheme() { return input.touch.active && !input.pad.connected ? 'touch' : input.pad.connected ? 'pad' : 'kb'; },
      get lastDevice() { return input.lastDevice; },
      get gamepad() { return input.pad.connected; },
      raw: input,
    },
    /** Runs the main-loop logic without rendering (for slow headless renderers). */
    tick(dt = 1 / 60, n = 1) { for (let i = 0; i < n; i++) tick(dt); },
    /** The map being played ('city' or 'beach'); setMap abandons any match and loads another. */
    get map() { return game.map.id; },
    setMap(id) { switchMap(id); return game.map.id; },
    get waveCount() { return game.waveCount; },
    /** The beach's wounded squad members: [x, z, facing, pose, missing limb]. */
    get wounded() { return game.world.wounded?.list || []; },
    /** Spawns a machine `ahead` metres in front of the player and destroys it, for pictures and checks. */
    explodeMachine(type = 'sentinel', ahead = 7) {
      if (game.state !== 'playing') deploy(false);
      const p = game.player, dir = new THREE.Vector3(-Math.sin(p.yaw), 0, -Math.cos(p.yaw));
      const e = game.spawnEnemy(type, p.pos.clone().addScaledVector(dir, ahead).setY(0));
      e.spawnT = 0; e.sync(0);
      game.damageEnemy(e, 1e9, { point: e.center(), dir, source: p });
      return e.id;
    },
    /** Pieces of wreckage currently alive, and the share of the full pool in use. */
    get wreckage() { const g = game.fx.gibs; return { pieces: g ? g.count - g.sand : 0, scale: g?.scale ?? 0 }; },
    /** Numbered waves start in their district; one past the last is the core fight. */
    skipToWave(n) { if (game.state !== 'playing') deploy(false); game.skipToWave(n); },
    get spawnPoints() { return game.map.spawns; },
    /** The districts in route order. */
    get districts() { return game.map.areas.map((a, i) => ({ wave: i + 1, name: a.name, at: a.at, ammo: a.ammo, spawns: a.spawns })); },
    /** Moves the squad to a district, by wave number or name. */
    teleport(which) {
      const { areas } = game.map;
      const area = typeof which === 'number' ? areas[which - 1] : areas.find((a) => a.name === which);
      if (!area) return false;
      if (game.state !== 'playing') deploy(false);
      game.teleport(area);
      return true;
    },
    /** Swaps to a labelled top-down camera over the whole map (also ?shot=overview). */
    overview(on = true) { overview(on); },
    setView(yawDeg, pitchDeg = 0) { game.player.yaw = rad(yawDeg); game.player.pitch = rad(pitchDeg); },
    godMode(on = true) { game.player.god = !!on; },
    snapshot() { return [game.player, ...game.teammates, ...game.enemies].map((a) => a.serialize()); },
    pipeline,
    /** Graphics quality, and renderer counters for the last drawn frame. */
    perf() { return pipeline.perf(); },
    raw: game,
  };

  let labels = null, fogDensity = 0;
  const overview = (on) => {
    if (!!labels === !!on) return;
    const { world, scene } = game;
    world.showAll = on;
    world.sky.visible = !on;
    document.getElementById('hud').style.visibility = on ? 'hidden' : '';
    if (!on) {
      scene.fog.density = fogDensity;
      pipeline.override = null;
      labels.remove(); labels = null;
      return;
    }
    if (game.state !== 'playing') deploy(false);
    fogDensity = scene.fog.density;
    scene.fog.density = 0;
    // north (towards the core) is to the right
    const aspect = innerWidth / innerHeight, length = BOUNDS.maxZ - BOUNDS.minZ, width = BOUNDS.maxX - BOUNDS.minX;
    const halfW = Math.max(length / 2 + 12, (width / 2 + 12) * aspect), halfH = halfW / aspect;
    const mid = (BOUNDS.minZ + BOUNDS.maxZ) / 2;
    const cam = new THREE.OrthographicCamera(-halfW, halfW, halfH, -halfH, 1, 900);
    cam.position.set(0, 400, mid);
    cam.up.set(-1, 0, 0);
    cam.lookAt(0, 0, mid);
    cam.updateMatrixWorld();
    pipeline.override = cam;
    labels = document.createElement('div');
    labels.id = 'overview-labels';
    const marks = [...game.map.areas.map((a, i) => [`${i + 1} · ${a.name}`, a.at, '#ffd34a']), ['SINGULARITY CORE', [CORE.x, CORE.z], '#ff5a48']];
    marks.forEach(([text, [x, z], color], i) => {
      const at = new THREE.Vector3(x, 0, z).project(cam);
      const d = document.createElement('div');
      d.textContent = text;
      d.style.cssText = `position:fixed;z-index:99;left:${(at.x * 0.5 + 0.5) * 100}%;top:${(-at.y * 0.5 + 0.5) * 100}%;transform:translate(-50%,${i % 2 ? '40%' : '-140%'});`
        + `font:700 ${innerWidth < 1000 ? 9 : 13}px sans-serif;color:${color};background:rgba(0,0,0,.72);padding:2px 5px;white-space:nowrap;pointer-events:none`;
      labels.appendChild(d);
    });
    document.body.appendChild(labels);
  };

  const place = (actor, x, z, yaw) => { actor.pos.set(x, 0, z); actor.vel.set(0, 0, 0); if (yaw !== undefined) actor.yaw = yaw; };

  // fills particle systems without moving the fight along, since headless renderers manage few frames
  const warm = (n) => {
    for (let i = 0; i < n; i++) { game.core.update(0.05, i * 0.05, game.fx); game.fx.update(0.05, game.player.pos); }
  };

  const stage = (shot) => {
    const p = game.player;
    game.player.god = true;
    if (shot === 'combat') {
      game.skipToWave(3);
      place(p, 0.5, 30);
      p.yaw = 0.02; p.pitch = 0.0;
      place(game.teammates[0], -2.4, 25.6, Math.PI);
      place(game.teammates[1], 2.9, 24.4, Math.PI);
      place(game.teammates[2], 3.6, 29, Math.PI);
      for (const [type, x, z] of [['grunt', -3, 17], ['grunt', 2.5, 15.5], ['sentinel', 0, 11.5], ['grunt', 6.5, 19], ['grunt', -7, 11]]) {
        const e = game.spawnEnemy(type, new THREE.Vector3(x, 0, z));
        e.spawnT = 0; e.sync(0);
      }
      game.queue.splice(0, 5);
    } else if (shot === 'core') {
      game.skipToWave(game.waveCount + 1);
      place(p, CORE.x + 0.8, CORE.z + 17.5);
      p.yaw = 0.045; p.pitch = 0.17;
      game.teammates.forEach((t, i) => place(t, CORE.x + [-3.4, 3.8, 4.5][i], CORE.z + [13.6, 10.5, 16.5][i], Math.PI));
      // already well into the fight: shield gone and the glyph storm in full flow
      game.core.shieldPower = 0;
      game.decrypt = 58;
      warm(24);
    } else if (shot === 'quantum') {
      game.skipToWave(3);
      game.queue = [];
      game.decrypt = 37;
      game.removePickups(() => true);
      place(p, 1.2, 17.5);
      warm(24);
      p.yaw = 0.03; p.pitch = 0.075;
      game.teammates.forEach((t, i) => place(t, [-5.4, 6.4, 5][i], [10.5, 11.2, 19][i], Math.PI));
      // a drone caught mid-jump: the ghost stays where it left, the body has just landed
      const drone = game.spawnEnemy('phase', new THREE.Vector3(-0.75, 0, 11));
      drone.spawnT = 0; drone.target = p; drone.yaw = 0.35; drone.sync(0);
      const ghost = drone.phaseJump(game, new THREE.Vector3(-2.9, 0, 12.1));
      ghost.hold = true; ghost.life = ghost.max * 0.9;
      drone.yaw = 0.12; drone.arrive = 0;
      const qubit = game.dropQubit(new THREE.Vector3(1.15, 0, 12.9), 9999);
      qubit.life = 9999;
      let t = 0;
      drone.update = (g, dt, time) => {
        // hold the pose while its glitch trail and decryption beam keep playing
        t += dt;
        drone.sync(time);
        const c = drone.center();
        for (let i = 0; i < 3; i++) {
          const u = Math.random();
          g.fx.glyph({ x: ghost.base.x + (c.x - ghost.base.x) * u + (Math.random() - 0.5) * 0.4, y: 0.7 + Math.random() * 1.3, z: ghost.base.z + (c.z - ghost.base.z) * u, life: 0.5, s0: 0.15, s1: 0.1 });
        }
        const muzzle = drone.model.root.localToWorld(drone.model.muzzle.clone());
        const end = new THREE.Vector3(-2.3, 0.3, 15.6);
        for (let i = 1; i < 9; i++) {
          const at = muzzle.clone().lerp(end, (i - Math.random()) / 11);
          g.fx.glyph({ x: at.x, y: at.y + (Math.random() - 0.5) * 0.22, z: at.z, life: 0.16, s0: 0.12, s1: 0.1 });
        }
        g.fx.tracer(muzzle, muzzle.clone().lerp(end, 0.8), 0x38dcff, 0.011, 0.1);
        g.fx.tracer(muzzle.clone().add(new THREE.Vector3(0, 0.05, 0)), muzzle.clone().lerp(end, 0.55), 0x9a48ff, 0.022, 0.06);
      };
      game.setOvercharge(true);
      for (let i = 0; i < 10; i++) tick(0.05);
    } else if (shot === 'squad') {
      game.phase = 'intermission'; game.timer = 9999;
      place(p, 0, 37); p.yaw = 0; p.pitch = -0.1;
      game.teammates.forEach((t, i) => {
        place(t, [-1.75, 0, 1.75][i], [33.8, 33.2, 33.8][i], [0.3, 0, -0.3][i]);
        t.posed = true; t.phase = 0.9 + i; t.amount = i === 1 ? 0 : 0.35;
      });
    } else if (shot === 'robot') {
      game.phase = 'intermission'; game.timer = 9999;
      place(p, 0, 37); p.yaw = 0; p.pitch = 0;
      game.teammates.forEach((t, i) => place(t, -9 + i, 46));
      game.teammates.forEach((t) => { t.hp = 0; t.downT = 9999; });
      for (const [type, x] of [['grunt', -1.4], ['sentinel', 1.6]]) {
        const e = game.spawnEnemy(type, new THREE.Vector3(x, 0, 32.8));
        e.spawnT = 0; e.yaw = 0; e.sync(0); e.update = () => {};
      }
    }
  };

  return {
    start() {
      const shot = params.get('shot');
      if (shot === 'title') return;
      if (params.get('autostart') === '1' || shot) {
        deploy(false);
        if (shot === 'overview') overview(true);
        else if (shot) stage(shot);
      }
    },
  };
}
