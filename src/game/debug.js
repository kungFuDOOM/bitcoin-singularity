import * as THREE from 'three';

const rad = THREE.MathUtils.degToRad;

/** window.__game hooks and URL presets for automated screenshots. */
export function setupDebug(game, { deploy, params, input, tick }) {
  window.__game = {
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
    skipToWave(n) { if (game.state !== 'playing') deploy(false); game.skipToWave(n); },
    setView(yawDeg, pitchDeg = 0) { game.player.yaw = rad(yawDeg); game.player.pitch = rad(pitchDeg); },
    godMode(on = true) { game.player.god = !!on; },
    snapshot() { return [game.player, ...game.teammates, ...game.enemies].map((a) => a.serialize()); },
    raw: game,
  };

  const place = (actor, x, z, yaw) => { actor.pos.set(x, 0, z); actor.vel.set(0, 0, 0); if (yaw !== undefined) actor.yaw = yaw; };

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
      game.skipToWave(6);
      place(p, 1, 21);
      p.yaw = 0.05; p.pitch = 0.13;
      game.teammates.forEach((t, i) => place(t, [-3.2, 3.8, 4.5][i], [15, 13.5, 20][i], Math.PI));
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
        if (shot) stage(shot);
      }
    },
  };
}
