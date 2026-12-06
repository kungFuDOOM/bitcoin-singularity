import * as THREE from 'three';
import { Actor } from './actor.js';
import { createRobot, animateRobot } from './robotModel.js';
import { Corpse } from './corpse.js';
import { Afterimage, findPhaseSpot } from './quantum.js';
import { angleDamp, damp, rand, raySphere, clamp } from '../core/utils.js';

export const TYPES = {
  grunt: { hp: 90, radius: 0.45, speed: 3.3, scale: 1, range: 26, near: 7, damage: 8, spread: 0.034, burst: [1, 3], gap: 0.2, rest: [1.1, 2.3], score: 100, boltSpeed: 38 },
  // from wave 3: a grunt that teleports and fires decryption beams
  phase: { hp: 85, radius: 0.45, speed: 3.4, scale: 1, range: 26, near: 7, damage: 8, spread: 0.032, burst: [1, 3], gap: 0.22, rest: [1.2, 2.3], score: 180, boltSpeed: 34 },
  sentinel: { hp: 620, radius: 0.65, speed: 2.1, scale: 1.42, range: 28, near: 8, damage: 9, spread: 0.042, burst: [5, 8], gap: 0.11, rest: [1.8, 2.8], score: 500, boltSpeed: 34, heavy: true },
  // the Warden, mini-boss of waves 5 and 9: an oversized, gold-plated Sentinel
  elite: { hp: 1150, radius: 0.65, speed: 2.2, scale: 1.85, range: 30, near: 9, damage: 10, spread: 0.04, burst: [6, 9], gap: 0.1, rest: [1.5, 2.4], score: 1500, boltSpeed: 36, heavy: true },
};

// [x, y, z, radius, part]
const ZONES = [
  [0, 2.0, 0.07, 0.2, 'head'], [0, 1.56, 0, 0.34, 'body'], [0, 1.18, 0, 0.24, 'body'],
  [0.17, 0.75, 0.02, 0.19, 'limb'], [-0.17, 0.75, 0.02, 0.19, 'limb'], [0.19, 0.3, 0, 0.17, 'limb'], [-0.19, 0.3, 0, 0.17, 'limb'],
  [0.43, 1.5, 0, 0.17, 'limb'], [-0.43, 1.5, 0, 0.17, 'limb'],
];

const derived = new Map();

/**
 * A type's figures on a map that toughens its machines (`hard`, see world/beach/data.js),
 * and for a veteran (`armored`). Without either it is the type as listed above.
 */
export function figures(type, hard = null, armored = false, eased = false) {
  const T = TYPES[type];
  if (!hard) return T;
  const key = `${type}${armored ? '+' : ''}${eased ? '~' : ''}`;
  let out = derived.get(key);
  if (!out) {
    const e = eased ? hard.ease : { hp: 1, damage: 1, speed: 1, spread: 1 };
    const m = hard.machine, a = armored ? hard.armored : { hp: 1, damage: 1, scale: 1, score: 1 };
    derived.set(key, (out = {
      ...T, hp: T.hp * m.hp * a.hp * e.hp, damage: T.damage * m.damage * a.damage * e.damage, speed: T.speed * m.speed * e.speed, spread: T.spread * m.spread * e.spread,
      rest: T.rest.map((v) => v * m.rest), boltSpeed: T.boltSpeed * m.boltSpeed, lead: m.lead, scale: T.scale * a.scale, score: Math.round(T.score * a.score),
    }));
  }
  return out;
}

const _c = new THREE.Vector3();
// scratch vectors for thinking and firing; nothing may keep a reference to one
const _eye = new THREE.Vector3(), _foe = new THREE.Vector3(), _to = new THREE.Vector3();
const _muzzle = new THREE.Vector3(), _aim = new THREE.Vector3();
const _options = [];

export class Enemy extends Actor {
  constructor(scene, M, type, pos, hpScale = 1, { hard = null, armored = false, field = false, eased = false } = {}) {
    const T = figures(type, hard, armored, eased);
    super(type, 'machine', T.hp * hpScale, T.radius);
    this.T = T;
    this.armored = armored;
    this.model = createRobot(M, type, armored, field);
    scene.add(this.model.root);
    this.pos.copy(pos);
    this.spawnT = 0.8;
    this.target = null; this.los = false;
    this.thinkT = Math.random() * 0.3; this.mode = 'advance'; this.goal = null; this.modeT = 0;
    this.burst = 0; this.shotT = 0; this.restT = rand(0.9, 1.8);
    this.phase = rand(6); this.amount = 0; this.flinch = 0; this.headSnap = 0; this.twist = 0; this.stagger = 0; this.pingT = 0;
    this.yaw = 0; // facing south, where the squad comes from
    this.phaseT = rand(1.6, 3.6); this.arrive = 0; this.moteT = rand(1);
    this.sync(0);
  }

  center(out = new THREE.Vector3()) { return out.set(this.pos.x, this.pos.y + 1.45 * this.T.scale, this.pos.z); }

  /** Ray test against body-part spheres. */
  hitTest(origin, dir) {
    if (!this.alive) return null;
    const s = this.T.scale;
    if (raySphere(origin, dir, _c.set(this.pos.x, this.pos.y + 1.15 * s, this.pos.z), 1.35 * s) === Infinity) return null;
    const cy = Math.cos(this.yaw), sy = Math.sin(this.yaw);
    let best = null;
    for (const [x, y, z, r, part] of ZONES) {
      _c.set(this.pos.x + (x * cy + z * sy) * s, this.pos.y + y * s, this.pos.z + (z * cy - x * sy) * s);
      const t = raySphere(origin, dir, _c, r * s);
      if (t < (best?.t ?? Infinity)) best = { t, part };
    }
    return best;
  }

  think(game) {
    const eye = _eye.set(this.pos.x, this.pos.y + 1.9 * this.T.scale, this.pos.z);
    let best = null, score = Infinity, los = false;
    for (let i = -1; i < game.teammates.length; i++) {
      const f = i < 0 ? game.player : game.teammates[i];
      if (!f.alive) continue;
      const d = this.pos.distanceTo(f.pos);
      const v = d < 55 && game.world.collision.visible(eye, f.center(_foe));
      const s = d * (f.kind === 'player' ? 0.8 : 1) + (v ? 0 : 30) - (f === this.target ? 4 : 0);
      if (s < score) { score = s; best = f; los = v; }
    }
    this.target = best;
    if (los && !this.los) this.restT = Math.max(this.restT, rand(0.45, 0.9));
    this.los = los;
    if (!best) return;
    const dist = this.pos.distanceTo(best.pos);
    if (!los || dist > this.T.range) { this.mode = 'advance'; this.goal = best.pos; return; }
    if (this.modeT > 0 && this.mode !== 'advance') return;
    this.modeT = rand(1.4, 3.4);
    if (!this.T.heavy && Math.random() < 0.45) {
      const t = best.center(_foe);
      const options = _options;
      options.length = 0;
      for (const c of game.world.coverPoints) {
        const d = c.distanceTo(this.pos), dt = c.distanceTo(best.pos);
        if (d < 11 && dt > 7 && dt < this.T.range && !game.world.collision.visible(_c.set(c.x, 0.7, c.z), t)
          && !game.enemies.some((e) => e !== this && e.goal && e.goal.distanceTo(c) < 1)) options.push(c);
      }
      if (options.length) {
        this.mode = 'cover'; this.modeT += 2;
        this.goal = options[(Math.random() * options.length) | 0].clone();
        return;
      }
    }
    const to = _to.copy(best.pos).sub(this.pos).setY(0).normalize();
    const side = Math.random() < 0.5 ? -1 : 1;
    const press = dist < this.T.near ? -2.5 : rand(0, 3);
    const g = this.pos.clone(); // kept as the goal, so it gets its own vector
    g.x += -to.z * side * rand(2, 4.5) + to.x * press;
    g.z += to.x * side * rand(2, 4.5) + to.z * press;
    this.mode = 'strafe';
    this.goal = game.nav.isFree(g.x, g.z) ? g : null;
  }

  update(game, dt, time) {
    if (this.spawnT > 0) { this.spawnT -= dt; this.sync(time); return; }
    this.thinkT -= dt; this.modeT -= dt;
    if (this.thinkT <= 0) { this.thinkT = 0.25 + Math.random() * 0.1; this.think(game); }
    this.pingT = Math.max(0, this.pingT - dt);
    this.stagger = Math.max(0, this.stagger - dt);
    const speed = this.T.speed * (this.mode === 'strafe' ? 0.7 : this.mode === 'cover' ? 1.25 : 1) * (this.stagger > 0 ? 0.15 : 1);
    this.navigate(game, this.goal, speed, dt, this.mode === 'advance' ? 1.1 : 0.9);
    this.separate(game.enemies, dt);
    this.separateFrom(game.player, dt);
    for (const t of game.teammates) if (t.kind === 'player' && t !== game.player) this.separateFrom(t, dt);

    const hs = Math.hypot(this.vel.x, this.vel.z);
    let face = this.yaw;
    if (this.target && this.los) face = Math.atan2(this.target.pos.x - this.pos.x, this.target.pos.z - this.pos.z);
    else if (hs > 0.4) face = Math.atan2(this.vel.x, this.vel.z);
    this.yaw = angleDamp(this.yaw, face, 7, dt);
    this.amount = damp(this.amount, Math.min(1, hs / 2.5), 8, dt);
    this.phase += hs * dt * (3 / this.T.scale);
    this.flinch = damp(this.flinch, 0, 8, dt);
    this.headSnap = damp(this.headSnap, 0, 9, dt);
    if (this.stagger <= 0) this.fire(game, dt, face);
    this.quantum(game, dt);
    this.sync(time);
  }

  /** Phase Drones jump; Sentinels from wave 3 just shimmer. */
  quantum(game, dt) {
    this.arrive = Math.max(0, this.arrive - dt);
    this.moteT -= dt;
    const drone = this.kind === 'phase';
    if (this.moteT <= 0 && (drone || (this.T.heavy && game.wave >= 3))) {
      this.moteT = drone ? rand(0.12, 0.3) : rand(0.18, 0.45);
      const s = this.T.scale;
      game.fx.glyph({ x: this.pos.x + rand(-0.55, 0.55) * s, y: this.pos.y + rand(0.3, 2.1) * s, z: this.pos.z + rand(-0.55, 0.55) * s, vy: rand(0.2, 0.7), life: rand(0.35, 0.7), s0: drone ? 0.13 : 0.1, s1: 0.06, a: drone ? 0.8 : 0.45 });
    }
    if (!drone) return;
    this.phaseT -= dt;
    if (this.phaseT > 0 || this.stagger > 0) return;
    this.phaseT = this.phaseJump(game) ? rand(3.2, 6) : 0.6;
  }

  /** Teleports a few metres, leaving a ghost behind. Returns false if there is nowhere legal to go. */
  phaseJump(game, to = findPhaseSpot(game, this)) {
    if (!to) return false;
    const from = this.center();
    this.sync(0);
    const ghost = new Afterimage(game.scene, this.model.root);
    game.ghosts.push(ghost);
    game.fx.glitch(from);
    this.pos.copy(to);
    this.vel.set(0, 0, 0); this.vy = 0;
    this.path = []; this.pathT = 0; this.goal = null; this.modeT = 0; this.thinkT = 0.05;
    if (this.target) this.yaw = Math.atan2(this.target.pos.x - to.x, this.target.pos.z - to.z);
    // a beat to reorient, so a jump is never an instant ambush
    this.burst = 0; this.restT = Math.max(this.restT, 0.55);
    this.arrive = 0.35;
    game.fx.glitch(this.center(), 0.9, 18);
    game.audio.play('glitch', to, 0.9);
    game.emit('jump', this.id, to);
    this.sync(0);
    return ghost;
  }

  fire(game, dt, face) {
    this.shotT -= dt;
    const t = this.target;
    if (!t || !t.alive || !this.los) { this.burst = 0; return; }
    if (this.burst <= 0) {
      this.restT -= dt;
      if (this.restT <= 0) { const [a, b] = this.T.burst; this.burst = Math.round(rand(a, b)); this.restT = rand(...this.T.rest); }
      return;
    }
    if (this.shotT > 0 || Math.abs(Math.atan2(Math.sin(face - this.yaw), Math.cos(face - this.yaw))) > 0.3) return;
    this.shotT = this.T.gap; this.burst--;
    this.pingT = 1.8;
    this.model.root.updateMatrixWorld(true);
    const muzzle = this.model.parts.torso.parent.localToWorld(_muzzle.copy(this.model.muzzle));
    const aim = t.center(_aim);
    const lead = (muzzle.distanceTo(aim) / this.T.boltSpeed) * rand(...(this.T.lead || [0, 0.7]));
    aim.addScaledVector(t.vel, lead);
    const dir = aim.sub(muzzle).normalize();
    const s = this.T.spread * (t.sprinting ? 1.6 : 1);
    dir.x += rand(-s, s); dir.y += rand(-s, s) * 0.7; dir.z += rand(-s, s);
    dir.normalize();
    game.spawnBolt(muzzle, dir, this.T.boltSpeed, this.T.damage, this);
  }

  sync(time) {
    const r = this.model.root;
    const k = clamp(1 - this.spawnT / 0.8, 0.05, 1);
    r.position.copy(this.pos);
    r.rotation.set(0, this.yaw, 0);
    r.scale.set(this.T.scale * (2 - k), this.T.scale * k, this.T.scale * (2 - k));
    animateRobot(this.model, this.phase, this.amount, time + this.id);
    const p = this.model.parts;
    if (this.kind === 'phase') {
      // signal tearing: stronger just after a jump
      const tear = Math.sin(time * 31 + this.id * 7) * Math.sin(time * 4.3 + this.id) > 0.82 || this.arrive > 0;
      p.torso.position.x = tear ? Math.sin(time * 97) * (0.025 + this.arrive * 0.25) : 0;
      if (this.arrive > 0) r.scale.x *= 1 + Math.sin(time * 71) * this.arrive;
    }
    p.torso.rotation.x -= this.flinch * 0.34;
    p.torso.rotation.y += this.twist * this.flinch * 0.32;
    p.head.rotation.x = -this.headSnap * 0.65;
    p.head.rotation.z = this.twist * this.headSnap * 0.25;
    p.armL.rotation.x = -this.flinch * 0.45;
    p.armR.rotation.x = -this.flinch * 0.2;
  }

  /** Flinch, stumble and shed metal where a round lands. */
  react(game, point, dir, head) {
    const heavy = this.T.heavy;
    this.flinch = Math.min(1, this.flinch + (heavy ? 0.3 : 0.8));
    this.twist = Math.random() < 0.5 ? -1 : 1;
    this.stagger = Math.max(this.stagger, heavy ? (head ? 0.1 : 0) : head ? 0.3 : 0.13);
    if (head) this.headSnap = heavy ? 0.5 : 1;
    const push = heavy ? 0.25 : head ? 1.8 : 1.1;
    this.vel.x += dir.x * push; this.vel.z += dir.z * push;
    const back = dir.clone().negate();
    game.fx.sparks(point, back, [5, 0.55, 0.25], head ? 8 : 6, 5, 0.075);
    game.fx.sparks(point, back, [0.6, 1.9, 5], 4, 6, 0.06);
    game.fx.chunk(point, back, head ? 4 : 2);
    if (head) {
      // sparks pop out of the faceplate whichever side was hit
      const face = { x: Math.sin(this.yaw), y: 0.25, z: Math.cos(this.yaw) };
      const s = this.T.scale;
      const at = new THREE.Vector3(this.pos.x + face.x * 0.27 * s, this.pos.y + 2.02 * s, this.pos.z + face.z * 0.27 * s);
      game.fx.sparks(at, face, [6, 3.4, 1.2], 16, 5.5, 0.07);
      game.fx.flash(at, [4, 2.2, 2], 0.55, 0.09);
    }
    game.fx.flash(point, head ? [3, 3, 4] : [2.5, 1, 0.6], head ? 0.45 : 0.3, 0.07);
  }

  /** The body topples as a corpse, which later breaks apart. */
  die(game, dir, head = false) {
    game.corpses.push(new Corpse(this, dir, head, game));
    game.fx.sparks(this.center(), { x: 0, y: 1, z: 0 }, [5, 2, 0.6], 18, 5, 0.08);
    if (this.kind === 'phase') { game.fx.glitch(this.center()); game.audio.play('glitch', this.pos, 0.6); }
    game.audio.play('collapse', this.pos, this.T.heavy ? 1.2 : 0.8);
  }
}
