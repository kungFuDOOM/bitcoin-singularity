import * as THREE from 'three';
import { Player } from '../entities/player.js';
import { Teammate, SQUAD } from '../entities/teammate.js';
import { Enemy } from '../entities/enemy.js';
import { SingularityCore } from '../entities/core.js';
import { Nav } from '../world/nav.js';
import { SPAWNS } from '../world/world.js';
import { rbox } from '../render/builder.js';
import { rand, pick, raySphere } from '../core/utils.js';

export const WAVES = [
  { grunt: 6, sentinel: 0, alive: 5 },
  { grunt: 9, sentinel: 0, alive: 6 },
  { grunt: 10, sentinel: 1, alive: 7 },
  { grunt: 12, sentinel: 2, alive: 8 },
  { grunt: 13, sentinel: 3, alive: 9 },
];

export class Game {
  rumble() {} // replaced by the input layer when a controller is in use

  constructor({ scene, camera, world, fx, audio, hud, viewmodel, materials }) {
    Object.assign(this, { scene, camera, world, fx, audio, hud, viewmodel, M: materials });
    this.core = new SingularityCore(scene, world, materials);
    this.nav = new Nav(world.collision);
    this.player = new Player();
    this.teammates = SQUAD.map((d) => new Teammate(scene, materials, d));
    this.enemies = [];
    this.corpses = [];
    this.bolts = [];
    this.pickups = [];
    this.boltGeo = new THREE.CylinderGeometry(0.045, 0.045, 0.95, 6).rotateX(Math.PI / 2);
    this.boltMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(7, 0.35, 0.2) });
    this.pickupGeo = rbox(0.42, 0.26, 0.28, 0.05);
    this.pickupMat = new THREE.MeshStandardMaterial({ color: 0xf7931a, emissive: 0xf7931a, emissiveIntensity: 0.9, metalness: 0.5, roughness: 0.4 });
    this.muzzleLight = new THREE.PointLight(0xffa850, 0, 14, 1.7);
    scene.add(this.muzzleLight);
    this.state = 'title';
    this.reset();
  }

  reset() {
    this.clearMachines();
    for (const b of this.bolts) this.scene.remove(b.mesh);
    for (const p of this.pickups) this.scene.remove(p.mesh);
    this.bolts.length = 0; this.pickups.length = 0;
    this.fx.clear();
    this.viewmodel.reset();
    this.shieldHint = false; this.reinforce = 0; this.muzzleT = 0;
    this.core.reset();
    this.player.reset();
    for (const t of this.teammates) t.reset(this.player.pos);
    this.wave = 0; this.phase = 'intermission'; this.timer = 4;
    this.queue = []; this.spawnT = 0; this.kills = 0; this.score = 0; this.headshots = 0;
    this.endT = 0; this.time = 0;
    this.hud.reset();
    this.hud.objective('Hold position. The machines are coming.');
  }

  startWave(n) {
    this.wave = n;
    this.phase = 'wave';
    const w = WAVES[n - 1];
    this.queue = Array(w.grunt).fill('grunt');
    for (let i = 0; i < w.sentinel; i++) this.queue.splice(Math.floor(w.grunt * (0.4 + (0.5 * i) / w.sentinel)) + i, 0, 'sentinel');
    this.spawnT = 0.2;
    this.hud.banner(`WAVE ${n}`, w.sentinel ? 'Sentinel class detected' : 'Singularity drones inbound');
    this.audio.play('wave');
  }

  startCorePhase() {
    this.wave = WAVES.length + 1;
    this.phase = 'core';
    this.core.shielded = false;
    this.queue = []; this.spawnT = 3;
    this.player.reserve = 270;
    this.hud.banner('SHIELD DOWN', 'Destroy the Singularity Core');
    this.hud.objective('Destroy the SINGULARITY CORE at the centre of the plaza');
    this.hud.toast('SATOSHI', 'The shield\'s down! Light up that core!');
    this.audio.play('wave'); this.audio.play('explosion', this.core.pos, 1);
  }

  clearMachines() {
    for (const e of this.enemies) this.scene.remove(e.model.root);
    for (const c of this.corpses) c.remove(this);
    this.enemies.length = 0; this.corpses.length = 0;
  }

  /** Look-speed multiplier for sticks: slows slightly while the crosshair is over a visible machine. */
  aimFriction() {
    const p = this.player, eye = p.eyePos(), dir = p.forward(), to = new THREE.Vector3();
    let k = 1;
    for (const e of this.enemies) {
      const s = e.T.scale;
      to.set(e.pos.x, e.pos.y + 1.45 * s, e.pos.z).sub(eye);
      const d = to.length();
      if (d > 45 || d < 0.5) continue;
      const off = Math.acos(Math.min(1, to.dot(dir) / d)), size = Math.atan2(0.75 * s, d);
      if (off > size * 1.6 || !this.world.collision.visible(eye, e.center())) continue;
      k = Math.min(k, 0.58 + 0.42 * Math.max(0, Math.min(1, (off - size * 0.6) / size)));
    }
    return k;
  }

  skipToWave(n) {
    this.clearMachines();
    this.core.reset();
    if (n > WAVES.length) this.startCorePhase();
    else this.startWave(Math.max(1, n | 0));
  }

  spawnEnemy(type, at) {
    if (!at) {
      const p = this.player.pos;
      const far = SPAWNS.filter(([x, z]) => Math.hypot(x - p.x, z - p.z) > 24);
      const [x, z] = pick(far.length ? far : SPAWNS);
      at = new THREE.Vector3(x + rand(-1.2, 1.2), 0, z + rand(-1.2, 1.2));
    }
    const e = new Enemy(this.scene, this.M, type, at, 1 + Math.max(0, this.wave - 1) * 0.04);
    this.world.collision.resolve(e.pos, e.radius);
    this.enemies.push(e);
    const c = e.center();
    this.fx.flash(c, [3, 0.2, 0.12], 0.45, 0.18);
    this.fx.sparks(c, { x: 0, y: 1, z: 0 }, [5, 0.5, 0.3], 16, 5, 0.09);
    this.audio.play('spawn', at, 0.5);
    return e;
  }

  playerShot(origin, dir) {
    const wall = this.world.collision.raycast(origin, dir, 160);
    let t = wall?.t ?? 160, enemy = null, part = null, core = null;
    for (const e of this.enemies) {
      const h = e.hitTest(origin, dir);
      if (h && h.t < t) { t = h.t; enemy = e; part = h.part; }
    }
    if (this.core.alive) {
      const r = this.core.shielded ? this.core.shieldRadius : this.core.hitRadius;
      const ct = raySphere(origin, dir, this.core.aimPoint, r);
      if (ct < t) { t = ct; core = this.core; enemy = null; }
    }
    const end = origin.clone().addScaledVector(dir, t);
    this.viewmodel.fire();
    const muzzle = this.viewmodel.muzzleWorld(this.camera);
    this.fx.tracer(muzzle.clone().addScaledVector(dir, 0.6), end, 0xffc266, 0.007, 0.06);
    this.muzzleLight.position.copy(origin).addScaledVector(dir, 1.1);
    this.muzzleT = 0.055;
    const right = new THREE.Vector3(1, 0, 0).applyQuaternion(this.camera.quaternion);
    const eject = this.viewmodel.muzzleWorld(this.camera, new THREE.Vector3(0.05, 0.01, -0.05));
    this.fx.shell(eject, right.multiplyScalar(rand(1.6, 2.4)).add(new THREE.Vector3(0, rand(1, 1.8), 0)).add(this.player.vel));
    this.audio.play('rifle', null, 0.6);
    this.rumble(0.12, 0.35, 70);

    if (enemy) {
      const head = part === 'head';
      const dmg = Math.round((head ? 56 : part === 'limb' ? 19 : 25) * rand(0.92, 1.08));
      this.hud.damageNumber(end, dmg, head);
      const killed = this.damageEnemy(enemy, dmg, { point: end, dir, head, source: this.player });
      this.hud.hitmarker(killed, head);
      this.audio.play(head ? 'headshot' : 'hit');
      if (killed) this.audio.play('kill');
      this.rumble(killed ? 0.5 : 0.2, head ? 0.8 : 0.4, killed ? 160 : 80);
    } else if (core) {
      if (core.shielded) {
        core.shieldFlash = 1;
        this.fx.sparks(end, dir.clone().negate(), [0.6, 1.8, 5], 8, 4, 0.08);
        this.audio.play('shield', end, 0.8);
        if (!this.shieldHint) { this.shieldHint = true; this.hud.toast('LASER EYES', 'Core\'s shielded! Clear the waves first.'); }
      } else {
        this.hud.damageNumber(end, 24, false);
        this.hud.hitmarker(false, false);
        this.damageCore(24, end, this.player);
        this.audio.play('hit');
      }
    } else if (wall) {
      this.fx.impact(wall);
      if (Math.random() < 0.35) this.audio.play('ricochet', wall.point, 0.7);
    }
  }

  damageEnemy(e, amount, { point, dir, head = false, source }) {
    if (!e.alive) return false;
    e.hp -= amount;
    e.react(this, point, dir, head);
    this.audio.play('clank', e.pos, 0.55);
    if (e.alive) return false;
    e.hp = 0;
    e.die(this, dir, head);
    const mine = source === this.player;
    const name = e.kind === 'sentinel' ? 'Sentinel' : 'Grunt';
    this.hud.kill(mine ? 'You' : source.name, name, { head, ally: !mine });
    if (mine) {
      const points = e.T.score + (head ? 50 : 0);
      this.kills++;
      this.score += points;
      if (head) this.headshots++;
      this.hud.popup(points, head ? 'HEADSHOT' : e.kind === 'sentinel' ? 'SENTINEL DOWN' : '');
    } else {
      this.score += Math.round(e.T.score * 0.25);
      if (Math.random() < 0.25) this.hud.callout(source.name, pick(['Got one!', 'Scrap metal!', 'To the moon!', 'Few understand.']));
    }
    if (e.kind === 'sentinel' || Math.random() < 0.42) this.dropAmmo(e.pos);
    return true;
  }

  damageCore(amount, point, source) {
    const c = this.core;
    if (!c.vulnerable) return;
    const before = c.hp;
    c.hp = Math.max(0, c.hp - amount * (source === this.player ? 1 : 0.6));
    c.hitFlash = 1;
    this.score += source === this.player ? 5 : 0;
    const n = point.clone().sub(c.aimPoint).normalize();
    this.fx.sparks(point, n, [5, 1.2, 0.4], 7, 7, 0.1);
    if (before > c.maxHp / 2 && c.hp <= c.maxHp / 2) this.hud.toast('HODL', 'Core at half! Keep pushing!');
    if (c.hp <= 0) this.winSequence();
  }

  winSequence() {
    this.phase = 'victory';
    this.endT = 3.4;
    this.score += 5000;
    this.core.destroy();
    for (const e of this.enemies) { e.hp = 0; e.die(this, new THREE.Vector3(e.pos.x, 0, e.pos.z).normalize()); }
    this.enemies.length = 0;
    for (const b of this.bolts) this.scene.remove(b.mesh);
    this.bolts.length = 0;
    this.fx.explosion(this.core.aimPoint, 4);
    this.audio.play('explosion', null, 1.2);
    this.hud.banner('CORE DESTROYED', 'The Singularity is offline');
  }

  spawnBolt(pos, dir, speed, damage, owner) {
    const mesh = new THREE.Mesh(this.boltGeo, this.boltMat);
    mesh.position.copy(pos);
    mesh.lookAt(pos.clone().add(dir));
    this.scene.add(mesh);
    this.bolts.push({ mesh, dir: dir.clone(), speed, damage, source: owner.pos.clone(), life: 2.5 });
    this.fx.flash(pos, [5, 0.4, 0.2], 0.55, 0.09);
    this.audio.play('laser', pos, 0.65);
  }

  updateBolts(dt) {
    const p = this.player;
    this.bolts = this.bolts.filter((b) => {
      const step = b.speed * dt, o = b.mesh.position;
      const wall = this.world.collision.raycast(o, b.dir, step);
      let t = wall?.t ?? step, victim = null;
      for (const a of [p, ...this.teammates]) {
        if (!a.alive) continue;
        const c = a.center();
        let h = raySphere(o, b.dir, c, a === p ? 0.46 : 0.52);
        c.y -= 0.55;
        h = Math.min(h, raySphere(o, b.dir, c, 0.3));
        if (h <= t) { t = h; victim = a; }
      }
      b.life -= dt;
      if (victim) {
        const point = o.clone().addScaledVector(b.dir, t);
        if (victim === p) this.hurtPlayer(b.damage, b.source);
        else { victim.damage(this, b.damage); this.fx.sparks(point, b.dir.clone().negate(), [5, 2, 0.4], 8, 4, 0.08); }
      } else if (wall) {
        this.fx.sparks(wall.point, wall.normal, [5, 0.5, 0.2], 9, 4, 0.08);
        this.fx.decal(wall.point, wall.normal);
        this.fx.flash(wall.point, [4, 0.4, 0.2], 0.5, 0.1);
      } else {
        o.addScaledVector(b.dir, step);
        this.fx.glow.emit({ x: o.x, y: o.y, z: o.z, life: 0.07, s0: 0.42, s1: 0.15, a: 0.8, r: 4, g: 0.25, b: 0.15 });
        if (b.life > 0) return true;
      }
      this.scene.remove(b.mesh);
      return false;
    });
  }

  hurtPlayer(amount, from) {
    const p = this.player;
    if (!p.alive || this.phase === 'victory') return;
    this.hud.hurt(from);
    this.audio.play('hurt');
    this.rumble(0.7, 0.4, 180);
    p.shake = Math.min(1, p.shake + 0.45);
    if (p.god) return;
    p.hp = Math.max(0, p.hp - amount);
    p.sinceHit = 0;
    if (!p.alive) { this.phase = 'defeat'; this.endT = 1.8; this.audio.play('lose'); }
  }

  dropAmmo(pos) {
    const mesh = new THREE.Mesh(this.pickupGeo, this.pickupMat);
    mesh.position.set(pos.x, 0.5, pos.z);
    this.scene.add(mesh);
    this.pickups.push({ mesh, life: 30 });
  }

  updatePickups(dt) {
    const p = this.player;
    this.pickups = this.pickups.filter((k) => {
      k.life -= dt;
      k.mesh.rotation.y += dt * 2;
      k.mesh.position.y = 0.5 + Math.sin(this.time * 3 + k.life) * 0.1;
      const near = Math.hypot(k.mesh.position.x - p.pos.x, k.mesh.position.z - p.pos.z) < 1.3 && p.alive && p.reserve < 270;
      if (near) {
        p.reserve = Math.min(270, p.reserve + 60);
        this.audio.play('pickup');
        this.hud.popup('+60', 'AMMO', 'ammo');
      }
      if (near || k.life <= 0) { this.scene.remove(k.mesh); return false; }
      return true;
    });
  }

  updateWaves(dt) {
    const living = this.enemies.length;
    if (this.phase === 'intermission') {
      this.timer -= dt;
      this.hud.objective(this.wave === 0 ? `First contact in ${Math.ceil(this.timer)}…` : `Regroup. Next wave in ${Math.ceil(this.timer)}…`);
      if (this.timer <= 0) this.startWave(this.wave + 1);
    } else if (this.phase === 'wave') {
      const w = WAVES[this.wave - 1];
      this.spawnT -= dt;
      if (this.queue.length && living < w.alive && this.spawnT <= 0) { this.spawnT = rand(0.6, 1.5); this.spawnEnemy(this.queue.shift()); }
      this.hud.objective(`Destroy the Singularity machines — ${this.queue.length + living} remaining`);
      if (!this.queue.length && !living) {
        this.score += 500 * this.wave;
        this.hud.popup(500 * this.wave, 'WAVE BONUS');
        this.player.reserve = Math.max(this.player.reserve, 180);
        this.player.hp = this.player.maxHp;
        for (const t of this.teammates) { if (!t.alive) t.revive(this); t.hp = t.maxHp; }
        if (this.wave >= WAVES.length) this.startCorePhase();
        else {
          this.phase = 'intermission'; this.timer = 7;
          this.hud.banner('WAVE CLEARED', 'Ammo and health restored');
        }
      }
    } else if (this.phase === 'core') {
      this.spawnT -= dt;
      if (this.spawnT <= 0 && living < 8) {
        this.spawnT = 3.2;
        this.reinforce = (this.reinforce || 0) + 1;
        this.spawnEnemy(this.reinforce % 8 === 0 ? 'sentinel' : 'grunt');
      }
    }
  }

  update(dt, cmd) {
    this.time += dt;
    const p = this.player;
    if (p.alive) p.update(this, cmd, dt);
    else p.sinceHit += dt;
    p.applyCamera(this.camera, this.time, dt);
    this.viewmodel.update(dt, p, p.alive ? cmd : null, this.time);
    if (this.phase === 'victory' || this.phase === 'defeat') {
      this.endT -= dt;
      if (this.phase === 'victory' && Math.random() < dt * 7) {
        const at = this.core.aimPoint.clone().add(new THREE.Vector3(rand(-4, 4), rand(-3, 4), rand(-4, 4)));
        this.fx.explosion(at, rand(0.8, 1.8));
        this.audio.play('explosion', at, 0.8);
      }
      if (this.endT <= 0) this.onEnd(this.phase === 'victory');
    } else this.updateWaves(dt);
    for (const t of this.teammates) t.update(this, dt, this.time);
    for (const e of this.enemies) e.update(this, dt, this.time);
    this.enemies = this.enemies.filter((e) => e.alive);
    this.corpses = this.corpses.filter((c) => c.update(this, dt));
    this.updateBolts(dt);
    this.updatePickups(dt);
    this.muzzleT = Math.max(0, (this.muzzleT || 0) - dt);
    this.muzzleLight.intensity = this.muzzleT > 0 ? 30 : 0;
  }
}
