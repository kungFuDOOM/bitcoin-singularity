import * as THREE from 'three';
import { clamp } from '../core/utils.js';

let nextId = 1;

/**
 * Base for every combatant. Simulation state lives here and brains only emit
 * commands, so a remote peer could drive an actor through the same interface.
 */
export class Actor {
  constructor(kind, team, maxHp, radius = 0.4) {
    this.id = nextId++;
    this.kind = kind;
    this.team = team;
    this.pos = new THREE.Vector3();
    this.vel = new THREE.Vector3();
    this.yaw = 0;
    this.maxHp = this.hp = maxHp;
    this.radius = radius;
    this.vy = 0;
    this.path = [];
    this.pathT = 0;
  }

  get alive() { return this.hp > 0; }

  serialize() {
    return { id: this.id, kind: this.kind, team: this.team, hp: this.hp, yaw: this.yaw, pos: this.pos.toArray(), vel: this.vel.toArray() };
  }

  /** Walks toward `goal` using the nav grid; returns distance remaining. */
  navigate(game, goal, speed, dt, replan = 0.8) {
    this.pathT -= dt;
    const dist = goal ? Math.hypot(goal.x - this.pos.x, goal.z - this.pos.z) : 0;
    let wx = 0, wz = 0;
    if (goal && dist > 0.35) {
      if (this.pathT <= 0) {
        this.pathT = replan * (0.8 + Math.random() * 0.4);
        this.path = game.nav.path(this.pos, goal);
      }
      while (this.path.length && Math.hypot(this.path[0].x - this.pos.x, this.path[0].z - this.pos.z) < 0.55) this.path.shift();
      const wp = this.path[0] || goal;
      const dx = wp.x - this.pos.x, dz = wp.z - this.pos.z, d = Math.hypot(dx, dz) || 1;
      const s = Math.min(speed, dist * 4);
      wx = (dx / d) * s; wz = (dz / d) * s;
    }
    this.move(game, wx, wz, dt);
    return dist;
  }

  move(game, wx, wz, dt, accel = 9) {
    const k = 1 - Math.exp(-accel * dt);
    this.vel.x += (wx - this.vel.x) * k;
    this.vel.z += (wz - this.vel.z) * k;
    this.pos.x += this.vel.x * dt;
    this.pos.z += this.vel.z * dt;
    game.world.collision.resolve(this.pos, this.radius);
    this.vy -= 16 * dt;
    this.pos.y += this.vy * dt;
    const floor = game.world.collision.floorAt(this.pos.x, this.pos.z, this.pos.y, this.radius);
    if (this.pos.y <= floor) { this.pos.y = floor; this.vy = 0; }
  }

  separate(others, dt) {
    for (const o of others) this.separateFrom(o, dt);
  }

  separateFrom(o, dt) {
    if (o === this || !o.alive) return;
    const dx = this.pos.x - o.pos.x, dz = this.pos.z - o.pos.z, d = Math.hypot(dx, dz), min = this.radius + o.radius + 0.15;
    if (d < min && d > 1e-4) {
      const p = clamp((min - d) * dt * 6, 0, 0.2);
      this.pos.x += (dx / d) * p; this.pos.z += (dz / d) * p;
    }
  }
}
