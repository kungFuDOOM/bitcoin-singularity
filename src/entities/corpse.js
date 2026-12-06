import * as THREE from 'three';
import { rand } from '../core/utils.js';

const UP = new THREE.Vector3(0, 1, 0);
const LIMBS = ['armL', 'armR', 'legL', 'legR', 'legLKnee', 'legRKnee', 'torso', 'head'];
// scratch for per-frame paths; nothing may keep a reference to one
const _fall = new THREE.Quaternion(), _chest = new THREE.Vector3(), _out = new THREE.Vector3();

/**
 * A destroyed machine: it staggers back from the shot for a moment, limbs flailing, then
 * blows apart into wreckage (see gibs.js). A clean headshot takes the head off first.
 */
export class Corpse {
  constructor(enemy, dir, head, game) {
    this.root = enemy.model.root;
    this.parts = enemy.model.parts;
    /** HASH BEACH wrecks harder, and its pieces keep the colour of what they came off. */
    this.violent = !!game.map.violent;
    this.type = this.violent ? (enemy.armored && enemy.kind !== 'phase' ? 'veteran' : enemy.kind) : enemy.type;
    this.heavy = !!enemy.T.heavy;
    this.scale = enemy.T.scale;
    this.pos = enemy.pos.clone();
    this.dir = new THREE.Vector3(dir.x, 0, dir.z);
    if (this.dir.lengthSq() < 1e-4) this.dir.set(Math.sin(enemy.yaw), 0, Math.cos(enemy.yaw)).negate();
    this.dir.normalize();
    this.axis = new THREE.Vector3().crossVectors(UP, this.dir).normalize();
    this.base = new THREE.Quaternion().setFromAxisAngle(UP, enemy.yaw);
    this.root.scale.setScalar(this.scale);
    this.angle = 0.06; this.spin = this.heavy ? 0.7 : head ? 3.4 : 2.4;
    this.vel = this.dir.clone().multiplyScalar(this.heavy ? 0.5 : rand(1.4, 2.6)).add(enemy.vel.clone().setY(0).multiplyScalar(0.4));
    this.age = 0;
    this.life = this.heavy ? 0.55 : rand(0.08, 0.2);
    this.flail = LIMBS.map((n) => ({ part: this.parts[n], x: n.includes('Knee') ? rand(0.4, 1.5) : n === 'torso' ? rand(-0.35, 0.2) : rand(-1.3, 1.3), z: n === 'torso' ? 0 : rand(-0.5, 0.5) }));
    if (head && !this.heavy && Math.random() < 0.65) {
      // headshot: the head goes first
      this.root.updateMatrixWorld(true);
      const at = this.parts.head.getWorldPosition(new THREE.Vector3());
      this.parts.head.visible = false;
      this.noHead = true;
      this.life += 0.22;
      game.fx.gibs?.head(at, this.dir, this.type, this.scale);
    }
    this.apply();
  }

  apply() {
    this.root.quaternion.copy(_fall.setFromAxisAngle(this.axis, this.angle)).multiply(this.base);
    this.root.position.set(this.pos.x, this.pos.y + Math.sin(this.angle) * 0.24 * this.scale, this.pos.z);
  }

  update(game, dt) {
    this.age += dt;
    if (this.age >= this.life) { this.shatter(game); return false; }
    this.spin += (1.5 + Math.sin(this.angle) * 9) * dt;
    this.angle = Math.min(1.4, this.angle + this.spin * dt);
    this.pos.addScaledVector(this.vel, dt);
    game.world.collision.resolve(this.pos, 0.3);
    const k = 1 - Math.exp(-9 * dt);
    for (const f of this.flail) {
      f.part.rotation.x += (f.x - f.part.rotation.x) * k;
      f.part.rotation.z += (f.z - f.part.rotation.z) * k;
    }
    if (Math.random() < dt * 20) game.fx.sparks(this.root.localToWorld(_chest.set(0, 1.4, 0)), UP, [0.7, 2, 5], 4, 3, 0.05);
    this.apply();
    return true;
  }

  shatter(game) {
    this.root.updateMatrixWorld(true);
    const center = this.parts.torso.localToWorld(new THREE.Vector3(0, 0.4, 0));
    this.remove(game);
    game.fx.gibs?.burst(center, _out.copy(this.dir), this.type, this.scale, { heavy: this.heavy, head: !this.noHead });
    game.fx.explosion(center, this.heavy ? 1.8 : this.violent ? 0.8 : 0.5);
    if (this.violent) {
      game.quake(this.pos, this.heavy ? 0.85 : 0.45, this.heavy ? 18 : 9);
      if (this.pos.y < 0.1 && this.pos.z < 40) game.world.battle?.crater(this.pos.x, this.pos.z, this.heavy ? 0.95 : 0.6);
    }
    game.audio.play('explosion', this.pos, this.heavy ? 1.2 : 0.4);
  }

  remove(game) { game.scene.remove(this.root); }
}
