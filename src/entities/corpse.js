import * as THREE from 'three';
import { rand } from '../core/utils.js';

const UP = new THREE.Vector3(0, 1, 0);
const LIMBS = ['armL', 'armR', 'legL', 'legR', 'legLKnee', 'legRKnee', 'torso', 'head'];
const FLAT = 1.5;
// scratch for per-frame paths; nothing may keep a reference to one
const _fall = new THREE.Quaternion(), _twist = new THREE.Quaternion(), _chest = new THREE.Vector3();

/** A destroyed machine: topples away from the shot, tumbles, hits the ground and breaks up. */
export class Corpse {
  constructor(enemy, dir, head, game) {
    this.root = enemy.model.root;
    this.parts = enemy.model.parts;
    this.heavy = !!enemy.T.heavy;
    this.scale = enemy.T.scale;
    this.pos = enemy.pos.clone();
    this.dir = new THREE.Vector3(dir.x, 0, dir.z);
    if (this.dir.lengthSq() < 1e-4) this.dir.set(Math.sin(enemy.yaw), 0, Math.cos(enemy.yaw)).negate();
    this.dir.normalize();
    this.axis = new THREE.Vector3().crossVectors(UP, this.dir).normalize();
    this.base = new THREE.Quaternion().setFromAxisAngle(UP, enemy.yaw);
    this.root.scale.setScalar(this.scale);
    this.angle = 0.06; this.spin = this.heavy ? 0.7 : head ? 2.8 : 1.8;
    this.twist = 0; this.twistV = rand(-2.2, 2.2);
    this.vel = this.dir.clone().multiplyScalar(this.heavy ? 0.5 : rand(1.4, 2.6)).add(enemy.vel.clone().setY(0).multiplyScalar(0.4));
    this.age = 0; this.landed = false;
    this.life = this.heavy ? 1.9 : rand(1.7, 2.3);
    this.flail = LIMBS.map((n) => ({ part: this.parts[n], x: n.includes('Knee') ? rand(0.4, 1.5) : n === 'torso' ? rand(-0.35, 0.2) : rand(-1.3, 1.3), z: n === 'torso' ? 0 : rand(-0.5, 0.5) }));
    if (head && !this.heavy && Math.random() < 0.65) {
      // headshot: the head goes first
      this.root.updateMatrixWorld(true);
      const at = this.parts.head.getWorldPosition(new THREE.Vector3()).addScaledVector(this.dir, -0.2);
      game.fx.shatter([this.parts.head], at, this.dir);
      this.noHead = true;
    }
    this.apply();
  }

  apply() {
    const q = _fall.setFromAxisAngle(this.axis, this.angle);
    const t = _twist.setFromAxisAngle(UP, this.twist);
    this.root.quaternion.copy(q).multiply(t).multiply(this.base);
    this.root.position.set(this.pos.x, this.pos.y + Math.sin(this.angle) * 0.24 * this.scale, this.pos.z);
  }

  update(game, dt) {
    this.age += dt;
    if (!this.landed || this.angle < FLAT) {
      this.spin += (1.5 + Math.sin(this.angle) * 9) * dt;
      this.angle += this.spin * dt;
      if (this.angle >= FLAT) {
        this.angle = FLAT;
        if (!this.landed) {
          this.landed = true;
          const at = this.pos.clone().addScaledVector(this.dir, 1.2 * this.scale).setY(this.pos.y + 0.15);
          game.fx.dust(at, UP, 9);
          game.fx.sparks(at, UP, [5, 2.2, 0.6], 12, 4, 0.07);
          game.fx.chunk(at, UP, 5, 1.5);
        }
        this.spin = this.spin > 1.2 ? -this.spin * 0.22 : 0; // one heavy bounce
      }
    }
    const drag = Math.exp(-(this.landed ? 6 : 1.2) * dt);
    this.vel.multiplyScalar(drag);
    this.pos.addScaledVector(this.vel, dt);
    game.world.collision.resolve(this.pos, 0.3);
    if (!this.landed) this.twist += this.twistV * dt;
    const floor = game.world.collision.floorAt(this.pos.x, this.pos.z, this.pos.y, 0.3);
    this.pos.y = Math.max(floor, this.pos.y - 3 * dt);
    const k = 1 - Math.exp(-5 * dt);
    for (const f of this.flail) {
      if (this.noHead && f.part === this.parts.head) continue;
      f.part.rotation.x += (f.x - f.part.rotation.x) * k;
      f.part.rotation.z += (f.z - f.part.rotation.z) * k;
    }
    if (!this.landed && Math.random() < dt * 14) game.fx.sparks(this.root.localToWorld(_chest.set(0, 1.4, 0)), UP, [0.7, 2, 5], 4, 3, 0.05);
    this.apply();
    if (this.age < this.life) return true;
    this.shatter(game);
    return false;
  }

  shatter(game) {
    const p = this.parts;
    this.root.updateMatrixWorld(true);
    const center = p.torso.localToWorld(new THREE.Vector3(0, 0.4, 0));
    center.y -= 0.3;
    const list = [p.armL, p.armR, p.legLKnee, p.legRKnee, p.legL, p.legR, p.torso];
    if (!this.noHead) list.unshift(p.head);
    game.fx.shatter(list, center, new THREE.Vector3(0, 0.3, 0));
    this.remove(game);
    game.fx.explosion(center, this.heavy ? 1.8 : 0.5);
    game.audio.play('explosion', this.pos, this.heavy ? 1.2 : 0.4);
  }

  remove(game) { game.scene.remove(this.root); }
}
