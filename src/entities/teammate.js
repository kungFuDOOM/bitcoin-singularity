import * as THREE from 'three';
import { Actor } from './actor.js';
import { createCoin, animateCoin } from './coinModel.js';
import { angleDamp, damp, rand, pick, raySphere } from '../core/utils.js';

export const SQUAD = [
  { name: 'SATOSHI', accent: 0xf7931a, tracer: 0xff9a2a, slot: [-2.8, -0.8] },
  { name: 'HODL', accent: 0x2f8cff, tracer: 0x4aa8ff, slot: [4.4, -3.0] },
  { name: 'LASER EYES', accent: 0xd8261c, tracer: 0x55c8ff, slot: [3.0, -1.2], laserEyes: true },
];

// the player's line of fire: a wedge ahead of the aim that teammates should not stand in
const AIM_RANGE = 14, AIM_HALF = 1, AIM_SLOPE = 0.55; // metres, metres, tan(~29 degrees)

/** If `point` is in the line of fire, the spot beside it on the flank; otherwise null. */
export function flankOfAim(player, point, slotSide) {
  const s = Math.sin(player.aimYaw), c = Math.cos(player.aimYaw);
  const dx = point.x - player.pos.x, dz = point.z - player.pos.z;
  const ahead = -s * dx - c * dz, side = c * dx - s * dz;
  const half = AIM_HALF + ahead * AIM_SLOPE;
  if (ahead <= 0 || ahead > AIM_RANGE || Math.abs(side) >= half) return null;
  // leave by the nearer edge; near the middle, head for the formation side
  const shift = Math.sign(Math.abs(side) > 0.5 ? side : slotSide) * (half + 0.6) - side;
  return new THREE.Vector3(point.x + c * shift, 0, point.z - s * shift);
}

/** The same, against every human's line of fire. */
function flankOfAny(game, point, slotSide) {
  const own = flankOfAim(game.player, point, slotSide);
  if (own) return own;
  for (const h of game.teammates) {
    const spot = h.kind === 'player' && h !== game.player && h.alive && flankOfAim(h, point, slotSide);
    if (spot) return spot;
  }
  return null;
}

// scratch vectors for per-frame paths; nothing may keep a reference to one
const _eye = new THREE.Vector3(), _at = new THREE.Vector3(), _goal = new THREE.Vector3();

export class Teammate extends Actor {
  constructor(scene, M, def) {
    super('teammate', 'coin', 150, 0.42);
    this.name = def.name;
    this.def = def;
    this.model = createCoin(M, def);
    this.model.root.scale.setScalar(1.02);
    scene.add(this.model.root);
    this.reset(new THREE.Vector3());
  }

  center(out = new THREE.Vector3()) { return out.set(this.pos.x, this.pos.y + 0.95, this.pos.z); }

  reset(playerPos) {
    const [sx, sz] = this.def.slot;
    this.pos.set(playerPos.x + sx, 0, playerPos.z - sz);
    this.vel.set(0, 0, 0); this.hp = this.maxHp; this.yaw = Math.PI;
    this.downT = 0; this.fall = 0; this.target = null; this.thinkT = Math.random() * 0.3;
    this.burst = 0; this.shotT = 0; this.restT = rand(0.5, 1.5); this.mag = 30; this.reloadT = 0;
    this.phase = 0; this.amount = 0; this.sinceHit = 9; this.stuckT = 0; this.path = [];
    this.posed = false;
  }

  damage(game, amount) {
    if (!this.alive) return;
    this.hp -= amount * 0.7;
    this.sinceHit = 0;
    if (!this.alive) {
      this.hp = 0; this.downT = 18; this.target = null;
      // on the beach they go down clear of the wounded already lying there, and of each other
      game.world.settleDowned?.(this.pos, game.teammates.filter((t) => t !== this && !t.alive).map((t) => t.pos));
      game.hud.toast(this.name, pick(['I\'m down!', 'Rekt! Cover me!', 'Taking a dip...']), true);
    }
  }

  revive(game, quiet = false) {
    const p = game.leader.pos;
    const spot = p.clone().add(new THREE.Vector3(rand(-3, 3), 0, rand(2, 4)));
    this.reset(p);
    const j = game.nav.nearestFree(spot.x, spot.z);
    game.nav.cellCenter(j, this.pos);
    game.fx.flash(this.center(), [3, 1.7, 0.3], 2.4, 0.4);
    game.emit('revive', this.center());
    if (!quiet) game.hud.toast(this.name, pick(['Back in the fight!', 'Buying the dip!', 'Still stacking.']));
  }

  findTarget(game) {
    const eye = this.center(_eye);
    eye.y += 0.2;
    let best = null, bd = 44;
    for (const e of game.enemies) {
      if (!e.alive) continue;
      const d = this.pos.distanceTo(e.pos) * (e === this.target ? 0.7 : 1);
      if (d < bd && game.world.collision.visible(eye, e.center(_at))) { best = e; bd = d; }
    }
    const core = game.core;
    if (core.vulnerable && (!best || bd > 18) && this.pos.distanceTo(core.pos) < 40 && game.world.collision.visible(eye, core.aimPoint)) best = core;
    return best;
  }

  update(game, dt, time) {
    const M = this.model;
    if (this.posed) {
      M.root.position.copy(this.pos);
      M.root.rotation.set(0, this.yaw, 0, 'YXZ');
      animateCoin(M, this.phase, this.amount, time + this.id);
      return;
    }
    if (!this.alive) {
      this.fall = damp(this.fall, 1, 7, dt);
      this.downT -= dt;
      M.root.position.set(this.pos.x, this.pos.y + this.fall * 0.2, this.pos.z);
      M.root.rotation.set(-this.fall * 1.5, this.yaw, 0, 'YXZ');
      animateCoin(M, 0, 0, 0);
      if (this.downT <= 0) this.revive(game);
      return;
    }
    this.sinceHit += dt;
    if (this.sinceHit > 5) this.hp = Math.min(this.maxHp, this.hp + 15 * dt);

    this.thinkT -= dt;
    if (this.thinkT <= 0) {
      this.thinkT = 0.3;
      const had = this.target;
      this.target = this.findTarget(game);
      if (!had && this.target && Math.random() < 0.35) game.hud.callout(this.name, pick(['Contact!', 'Tangos ahead!', 'Machines inbound!', 'Eyes on!']));
    }
    if (this.target && !(this.target.alive && (this.target !== game.core || game.core.vulnerable))) this.target = null;

    // follow a formation slot around the player
    const p = game.leader, [sx, sz] = this.def.slot;
    const cy = Math.cos(p.yaw), sy = Math.sin(p.yaw);
    const goal = _goal.set(p.pos.x + cy * sx - sy * sz, 0, p.pos.z - sy * sx - cy * sz);
    if (!game.nav.isFree(goal.x, goal.z)) goal.set(p.pos.x + cy * sx * 0.5, 0, p.pos.z - sy * sx * 0.5);
    const away = Math.hypot(goal.x - this.pos.x, goal.z - this.pos.z);
    // on a map with a landing, the squad stays aboard until the ramps drop
    const aboard = game.wave === 0 && !!game.map.start;
    const moving = !aboard && away > (this.target ? 4 : 1.1);
    if (moving) this.strafeGoal = null;
    else if (this.target) {
      if (!this.strafeGoal || Math.random() < dt * 0.6) {
        let g = this.pos.clone().add(new THREE.Vector3(rand(-1.5, 1.5), 0, rand(-1.5, 1.5)));
        g = flankOfAny(game, g, sx) || g;
        this.strafeGoal = game.nav.isFree(g.x, g.z) ? g : null;
      }
    }
    const speed = Math.min(8.8, 2.6 + away * 0.9);
    // standing in the line of fire, or about to strafe into it, means stepping out to the flank
    let aside = moving || aboard ? null : flankOfAny(game, this.pos, sx) || (this.strafeGoal && flankOfAny(game, this.strafeGoal, sx));
    if (aside) {
      if (!game.nav.isFree(aside.x, aside.z)) aside = goal;
      this.strafeGoal = null;
    }
    this.navigate(game, moving ? goal : aside || this.strafeGoal, moving ? speed : aside ? 4.5 : 1.6, dt, 0.6);
    this.separateFrom(game.player, dt);
    this.separate(game.teammates, dt);
    this.separate(game.enemies, dt);
    this.stuckT = !aboard && away > 14 ? this.stuckT + dt : 0;
    if (!aboard && (away > 38 || this.stuckT > 7)) this.revive(game, true);

    const hs = Math.hypot(this.vel.x, this.vel.z);
    let face = this.yaw;
    if (this.target) {
      const t = this.target === game.core ? game.core.aimPoint : this.target.pos;
      face = Math.atan2(t.x - this.pos.x, t.z - this.pos.z);
    } else if (hs > 0.8) face = Math.atan2(this.vel.x, this.vel.z);
    else face = p.yaw + Math.PI;
    this.yaw = angleDamp(this.yaw, face, 9, dt);

    this.shoot(game, dt, face);

    this.amount = damp(this.amount, Math.min(1, hs / 3.5), 8, dt);
    this.phase += dt * (3 + hs * 2) * (hs > 0.2 ? 1 : 0);
    M.root.position.copy(this.pos);
    M.root.rotation.set(0, this.yaw, 0, 'YXZ');
    animateCoin(M, this.phase, this.amount, time + this.id);
  }

  shoot(game, dt, face) {
    if (this.reloadT > 0) { this.reloadT -= dt; if (this.reloadT <= 0) this.mag = 30; return; }
    if (this.mag <= 0) { this.reloadT = 2; game.hud.callout(this.name, 'Reloading!'); return; }
    this.shotT -= dt;
    if (this.burst <= 0) {
      this.restT -= dt;
      if (this.restT <= 0 && this.target) { this.burst = 3 + ((Math.random() * 3) | 0); this.restT = rand(0.5, 1.2); }
      return;
    }
    if (!this.target || this.shotT > 0 || Math.abs(Math.atan2(Math.sin(face - this.yaw), Math.cos(face - this.yaw))) > 0.35) {
      if (!this.target) this.burst = 0;
      return;
    }
    this.shotT = 0.12; this.burst--; this.mag--;
    this.model.root.updateMatrixWorld(true);
    const muzzle = this.model.muzzle.clone();
    this.model.body.localToWorld(muzzle);
    const isCore = this.target === game.core;
    const aim = isCore ? game.core.aimPoint.clone() : this.target.center();
    const dist = muzzle.distanceTo(aim);
    const hit = Math.random() < (isCore ? 0.85 : Math.max(0.2, 0.68 - dist * 0.009));
    const miss = hit ? 0.15 : 1.3;
    aim.x += rand(-miss, miss); aim.y += rand(-miss, miss) * 0.6; aim.z += rand(-miss, miss);
    const dir = aim.clone().sub(muzzle).normalize();
    const wall = game.world.collision.raycast(muzzle, dir, 80);
    let end = wall ? wall.point : muzzle.clone().addScaledVector(dir, 60);
    let scar = null;
    if (hit && isCore) {
      const t = raySphere(muzzle, dir, game.core.aimPoint, game.core.hitRadius);
      if (t < (wall?.t ?? 80)) { end = muzzle.clone().addScaledVector(dir, t); game.damageCore(6, end, this); }
    } else if (hit && (!wall || wall.t > dist - 0.5)) {
      end = aim;
      game.damageEnemy(this.target, 11, { point: aim, dir, source: this });
    } else if (wall) game.fx.impact((scar = wall));
    game.fx.tracer(muzzle, end, this.def.tracer, 0.014);
    game.fx.flash(muzzle, [4, 2.2, 0.6], 0.42, 0.06);
    game.audio.play('rifle_far', this.pos, 0.35);
    game.emit('ai', this.id, muzzle, end, this.def.tracer, scar?.normal);
  }
}
