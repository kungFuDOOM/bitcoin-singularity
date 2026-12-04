import * as THREE from 'three';
import { Player } from '../entities/player.js';
import { Teammate, SQUAD } from '../entities/teammate.js';
import { Enemy } from '../entities/enemy.js';
import { SingularityCore } from '../entities/core.js';
import { Nav } from '../world/nav.js';
import { SPAWNS } from '../world/world.js';
import { AREAS, AREA_RADIUS, AreaMarker, CrateTag } from '../world/areas.js';
import { rbox } from '../render/builder.js';
import { OVERCHARGE, createQubit, animateQubit } from '../entities/quantum.js';
import { CYAN, VIOLET } from '../render/quantumTextures.js';
import { rand, pick, raySphere } from '../core/utils.js';

export const WAVES = [
  { grunt: 6, sentinel: 0, alive: 5 },
  { grunt: 9, sentinel: 0, alive: 6 },
  { grunt: 7, phase: 3, sentinel: 1, alive: 7 },
  { grunt: 8, phase: 4, sentinel: 2, alive: 8 },
  { grunt: 8, phase: 5, sentinel: 3, alive: 9 },
];
const WAVE_NOTES = ['The Singularity is decrypting Bitcoin', 'Qubit relays are feeding the core', 'Phase Drones detected', 'Entangled swarm — Sentinels shimmering', 'Quantum decryption surging'];
const NAMES = { grunt: 'Grunt', phase: 'Phase Drone', sentinel: 'Sentinel' };
/** Seconds between waves: time to run to the next area and grab ammo. */
export const BREAK = 18;

/**
 * The core's progress at cracking Bitcoin, in percent. It climbs all match, faster
 * with the shield up and machines alive; kills and core damage push it back.
 */
export const DECRYPT = {
  start: 12,
  intermission: 0.08,
  breakScale: 7 / BREAK, // a break between waves adds as much in total as a 7 s one at the rate above
  wave: [0.19, 0.019], // base %/s, plus per living machine
  core: [0.22, 0.008],
  kill: { grunt: 0.3, phase: 0.5, sentinel: 1.5 },
  waveClear: 2,
  coreDamage: 20, // total pushed back by chewing through the whole core
  warnings: [[50, 'SATOSHI', 'Decryption past 50%. Keep dropping them!'], [75, 'HODL', '75% decrypted! Stop that core!'], [90, 'LASER EYES', 'It\'s about to crack Bitcoin! MOVE!']],
};

export class Game {
  rumble() {} // replaced by the input layer when a controller is in use

  constructor({ scene, camera, world, fx, audio, music, hud, viewmodel, materials }) {
    Object.assign(this, { scene, camera, world, fx, audio, music, hud, viewmodel, M: materials });
    this.core = new SingularityCore(scene, world, materials);
    this.nav = new Nav(world.collision);
    this.player = new Player();
    this.teammates = SQUAD.map((d) => new Teammate(scene, materials, d));
    this.enemies = [];
    this.corpses = [];
    this.ghosts = [];
    this.bolts = [];
    this.pickups = [];
    this.boltGeo = new THREE.CylinderGeometry(0.045, 0.045, 0.95, 6).rotateX(Math.PI / 2);
    this.boltMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(7, 0.35, 0.2) });
    this.pickupGeo = rbox(0.42, 0.26, 0.28, 0.05);
    this.pickupMat = new THREE.MeshStandardMaterial({ color: 0xf7931a, emissive: 0xf7931a, emissiveIntensity: 0.9, metalness: 0.5, roughness: 0.4 });
    this.beamGeo = new THREE.CylinderGeometry(0.032, 0.032, 1.5, 6).rotateX(Math.PI / 2);
    this.beamShellGeo = new THREE.CylinderGeometry(0.085, 0.085, 1.15, 8, 1, true).rotateX(Math.PI / 2);
    this.beamMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.4, 4.4, 5.5) });
    this.beamShellMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.3, 0.2, 2.8), transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false });
    this.muzzleLight = new THREE.PointLight(0xffa850, 0, 14, 1.7);
    this.qubitLight = new THREE.PointLight(0x6a8cff, 0, 9, 1.7);
    scene.add(this.muzzleLight, this.qubitLight);
    this.marker = new AreaMarker(scene);
    this.crateTag = new CrateTag();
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
    this.reached = true; // the match opens in the first area
    this.marker.update(null);
    this.decrypt = DECRYPT.start; this.warned = 0;
    this.hud.reset();
    this.hud.objective('STOP THE QUANTUM DECRYPTION');
  }

  /** The area of the current wave, or of the coming one during a break. Null in the core fight. */
  get area() {
    if (this.phase === 'intermission') return AREAS[this.wave] || null;
    return this.phase === 'wave' ? AREAS[this.wave - 1] : null;
  }

  startWave(n) {
    this.wave = n;
    this.phase = 'wave';
    const w = WAVES[n - 1];
    this.queue = Array(w.grunt).fill('grunt');
    const phased = w.phase || 0;
    // the first Phase Drone arrives early so the new threat is met straight away
    for (let i = 0; i < phased; i++) this.queue.splice(1 + Math.floor((i * this.queue.length) / phased), 0, 'phase');
    const regular = this.queue.length;
    for (let i = 0; i < w.sentinel; i++) this.queue.splice(Math.floor(regular * (0.4 + (0.5 * i) / w.sentinel)) + i, 0, 'sentinel');
    this.spawnT = 0.2;
    this.hud.banner(`WAVE ${n}`, WAVE_NOTES[n - 1]);
    this.audio.play('wave');
    this.music.waveStart(n);
    if (n === 3) {
      this.dropQubit(this.spotAhead(7), 45);
      this.audio.play('qdrop');
      this.hud.toast('SATOSHI', 'Quantum cell dead ahead. Grab it and overcharge!');
    }
  }

  startCorePhase() {
    this.wave = WAVES.length + 1;
    this.phase = 'core';
    this.core.shielded = false;
    this.queue = []; this.spawnT = 3;
    this.player.reserve = 270;
    this.hud.banner('QUANTUM SHIELD DOWN', 'Destroy the core');
    this.hud.objective('QUANTUM SHIELD DOWN — DESTROY THE CORE');
    this.hud.toast('SATOSHI', 'The shield\'s down! Light up that quantum core!');
    this.music.core();
    this.audio.play('wave'); this.audio.play('explosion', this.core.pos, 1);
  }

  clearMachines() {
    for (const e of this.enemies) this.scene.remove(e.model.root);
    for (const c of this.corpses) c.remove(this);
    for (const g of this.ghosts) g.remove();
    this.enemies.length = 0; this.corpses.length = 0; this.ghosts.length = 0;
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
    this.removePickups((k) => k.type === 'qubit');
    if (this.decrypt >= 100) { this.decrypt = DECRYPT.start; this.warned = 0; }
    this.reached = false;
    if (n > WAVES.length) this.startCorePhase();
    else this.startWave(Math.max(1, n | 0));
  }

  spawnEnemy(type, at) {
    if (!at) {
      const p = this.player.pos;
      const gap = ([x, z]) => Math.hypot(x - p.x, z - p.z);
      const clear = (s) => gap(s) > 24;
      // waves arrive from the spawn points round their area; the core calls in from everywhere
      let pool = this.phase === 'wave' ? AREAS[this.wave - 1].spawns.filter(clear) : [];
      if (!pool.length) pool = SPAWNS.filter(clear);
      const spot = pool.length ? pick(pool) : SPAWNS.reduce((a, b) => (gap(b) > gap(a) ? b : a));
      at = new THREE.Vector3(spot[0] + rand(-1.2, 1.2), 0, spot[1] + rand(-1.2, 1.2));
      // the scatter must not carry a machine back inside the safe distance
      if (Math.hypot(at.x - p.x, at.z - p.z) <= 24) at.set(spot[0], 0, spot[1]);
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

  /** The player's hitscan. Only the world, machines and the core stop it: it passes through teammates. */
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
    const charged = this.player.overcharged, boost = charged ? OVERCHARGE.damage : 1;
    this.viewmodel.fire();
    const muzzle = this.viewmodel.muzzleWorld(this.camera);
    const start = muzzle.clone().addScaledVector(dir, 0.6);
    if (charged) {
      this.zapFlip = !this.zapFlip;
      this.fx.tracer(start, end, this.zapFlip ? 0x35d6ff : 0xa050ff, 0.017, 0.11);
      this.fx.sparks(end, dir.clone().negate(), this.zapFlip ? CYAN : VIOLET, 5, 4, 0.08);
      this.audio.play('zap', null, 0.7);
    } else this.fx.tracer(start, end, 0xffc266, 0.007, 0.06);
    this.muzzleLight.color.set(charged ? 0x6aa0ff : 0xffa850);
    this.muzzleLight.position.copy(origin).addScaledVector(dir, 1.1);
    this.muzzleT = 0.055;
    const right = new THREE.Vector3(1, 0, 0).applyQuaternion(this.camera.quaternion);
    const eject = this.viewmodel.muzzleWorld(this.camera, new THREE.Vector3(0.05, 0.01, -0.05));
    this.fx.shell(eject, right.multiplyScalar(rand(1.6, 2.4)).add(new THREE.Vector3(0, rand(1, 1.8), 0)).add(this.player.vel));
    this.audio.play('rifle', null, 0.6);
    this.rumble(0.12, 0.35, 70);

    if (enemy) {
      const head = part === 'head';
      const dmg = Math.round((head ? 56 : part === 'limb' ? 19 : 25) * boost * rand(0.92, 1.08));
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
        const dmg = Math.round(24 * boost);
        this.hud.damageNumber(end, dmg, false);
        this.hud.hitmarker(false, false);
        this.damageCore(dmg, end, this.player);
        this.audio.play('hit');
        this.music.duck(0.12);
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
    const name = NAMES[e.kind];
    this.pushDecryption(DECRYPT.kill[e.kind]);
    this.hud.kill(mine ? 'You' : source.name, name, { head, ally: !mine });
    if (mine) {
      const points = e.T.score + (head ? 50 : 0);
      this.kills++;
      this.score += points;
      if (head) this.headshots++;
      this.hud.popup(points, head ? 'HEADSHOT' : e.kind === 'grunt' ? '' : `${name.toUpperCase()} DOWN`);
    } else {
      this.score += Math.round(e.T.score * 0.25);
      if (Math.random() < 0.25) this.hud.callout(source.name, pick(['Got one!', 'Scrap metal!', 'To the moon!', 'Few understand.']));
    }
    if (e.kind === 'sentinel' || Math.random() < 0.42) this.dropAmmo(e.pos);
    if (this.phase !== 'victory' && Math.random() < OVERCHARGE.dropChance) this.dropQubit(new THREE.Vector3(e.pos.x + 0.7, e.pos.y, e.pos.z));
    return true;
  }

  damageCore(amount, point, source) {
    const c = this.core;
    if (!c.vulnerable || this.phase === 'cracked' || this.phase === 'defeat') return;
    const before = c.hp;
    c.hp = Math.max(0, c.hp - amount * (source === this.player ? 1 : 0.6));
    this.pushDecryption(((before - c.hp) / c.maxHp) * DECRYPT.coreDamage);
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
    this.music.win();
    for (const e of this.enemies) { e.hp = 0; e.die(this, new THREE.Vector3(e.pos.x, 0, e.pos.z).normalize()); }
    this.enemies.length = 0;
    for (const b of this.bolts) this.scene.remove(b.mesh);
    this.bolts.length = 0;
    this.fx.explosion(this.core.aimPoint, 4);
    this.audio.play('explosion', null, 1.2);
    this.hud.banner('CORE DESTROYED', 'Decryption stopped — Bitcoin is safe');
    this.hud.objective('DECRYPTION STOPPED');
  }

  spawnBolt(pos, dir, speed, damage, owner) {
    const beam = owner.kind === 'phase';
    const mesh = new THREE.Mesh(beam ? this.beamGeo : this.boltGeo, beam ? this.beamMat : this.boltMat);
    if (beam) mesh.add(new THREE.Mesh(this.beamShellGeo, this.beamShellMat));
    mesh.position.copy(pos);
    mesh.lookAt(pos.clone().add(dir));
    this.scene.add(mesh);
    this.bolts.push({ mesh, dir: dir.clone(), speed, damage, source: owner.pos.clone(), life: 2.5, beam, codeT: 0 });
    this.fx.flash(pos, beam ? [0.8, 2.4, 4.5] : [5, 0.4, 0.2], 0.55, 0.09);
    this.audio.play(beam ? 'decrypt' : 'laser', pos, 0.65);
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
        if (b.beam) for (let i = 0; i < 6; i++) this.fx.glyph({ x: point.x, y: point.y, z: point.z, vx: rand(-1.5, 1.5), vy: rand(-0.5, 1.5), vz: rand(-1.5, 1.5), drag: 3, life: 0.45 });
      } else if (wall) {
        this.fx.sparks(wall.point, wall.normal, b.beam ? CYAN : [5, 0.5, 0.2], 9, 4, 0.08);
        this.fx.decal(wall.point, wall.normal);
        this.fx.flash(wall.point, b.beam ? [0.9, 1.4, 4] : [4, 0.4, 0.2], 0.5, 0.1);
        if (b.beam) for (let i = 0; i < 6; i++) this.fx.glyph({ x: wall.point.x, y: wall.point.y, z: wall.point.z, vx: wall.normal.x * rand(0.5, 2) + rand(-1, 1), vy: rand(-0.3, 1.4), vz: wall.normal.z * rand(0.5, 2) + rand(-1, 1), drag: 3, life: 0.5 });
      } else {
        o.addScaledVector(b.dir, step);
        if (b.beam) this.beamTrail(b, dt, step);
        else this.fx.glow.emit({ x: o.x, y: o.y, z: o.z, life: 0.07, s0: 0.42, s1: 0.15, a: 0.8, r: 4, g: 0.25, b: 0.15 });
        if (b.life > 0) return true;
      }
      this.scene.remove(b.mesh);
      return false;
    });
  }

  /** Glitching filament and a wake of code behind a Phase Drone's decryption beam. */
  beamTrail(b, dt, step) {
    const o = b.mesh.position;
    const jitter = () => new THREE.Vector3(rand(-0.09, 0.09), rand(-0.09, 0.09), rand(-0.09, 0.09));
    const tail = o.clone().addScaledVector(b.dir, -Math.max(0.7, step * 1.4)).add(jitter());
    this.fx.tracer(tail, o.clone().add(jitter()), Math.random() < 0.5 ? 0x30e0ff : 0x9a48ff, 0.016, 0.14);
    b.mesh.scale.x = b.mesh.scale.y = rand(0.65, 1.45);
    this.fx.glow.emit({ x: o.x, y: o.y, z: o.z, life: 0.07, s0: 0.45, s1: 0.15, a: 0.75, r: 0.4, g: 1.6, b: 4 });
    b.codeT -= dt;
    if (b.codeT <= 0) {
      b.codeT = 0.028;
      this.fx.glyph({ x: tail.x + rand(-0.12, 0.12), y: tail.y + rand(-0.12, 0.12), z: tail.z + rand(-0.12, 0.12), vy: rand(-0.5, 0.2), life: rand(0.25, 0.5), s0: rand(0.12, 0.2), s1: 0.07 });
    }
  }

  hurtPlayer(amount, from) {
    const p = this.player;
    if (!p.alive || this.phase === 'victory' || this.phase === 'cracked') return;
    this.hud.hurt(from);
    this.audio.play('hurt');
    this.rumble(0.7, 0.4, 180);
    p.shake = Math.min(1, p.shake + 0.45);
    if (p.god) return;
    p.hp = Math.max(0, p.hp - amount);
    p.sinceHit = 0;
    if (!p.alive) { this.phase = 'defeat'; this.endT = 1.8; this.audio.play('lose'); this.music.lose('death'); }
  }

  dropAmmo(pos, life = 30) {
    const mesh = new THREE.Mesh(this.pickupGeo, this.pickupMat);
    mesh.position.set(pos.x, 0.5, pos.z);
    this.scene.add(mesh);
    const k = { type: 'ammo', mesh, life };
    this.pickups.push(k);
    return k;
  }

  /** The pause between waves: point the squad at the next area and stock it with ammo. */
  startBreak() {
    this.phase = 'intermission'; this.timer = BREAK;
    this.reached = false;
    const next = this.area;
    // these last through the break and well into the wave
    for (const [x, z] of next.ammo) {
      const { mesh } = this.dropAmmo({ x, z }, BREAK + 30);
      mesh.scale.setScalar(1.35);
      mesh.add(this.crateTag.create());
    }
    this.music.intermission();
    this.hud.banner('WAVE CLEARED', `NEXT: ${next.name} — ammo and health restored`);
  }

  /** A walkable, visible point in front of the player. */
  spotAhead(distance) {
    const p = this.player, eye = p.eyePos();
    for (let d = distance; d >= 2.5; d -= 0.75) {
      for (const turn of [0, 0.35, -0.35, 0.8, -0.8, 1.6, -1.6, Math.PI]) {
        const x = p.pos.x - Math.sin(p.yaw + turn) * d, z = p.pos.z - Math.cos(p.yaw + turn) * d;
        if (Math.abs(x) < 47 && Math.abs(z) < 47 && this.nav.isFree(x, z) && this.world.collision.visible(eye, new THREE.Vector3(x, 0.9, z))) return new THREE.Vector3(x, 0, z);
      }
    }
    return this.nav.cellCenter(this.nav.nearestFree(this.nav.cell(p.pos.x), this.nav.cell(p.pos.z - 3)));
  }

  dropQubit(pos, life = 25) {
    const q = createQubit(this.M.glowTex);
    q.root.position.set(pos.x, 0, pos.z);
    this.world.collision.resolve(q.root.position, 0.5);
    q.root.position.y = this.world.collision.floorAt(q.root.position.x, q.root.position.z, pos.y, 0.3);
    animateQubit(q, 0, 0.85);
    this.scene.add(q.root);
    const k = { type: 'qubit', mesh: q.root, q, life };
    this.pickups.push(k);
    this.fx.glitch(q.root.position.clone().setY(q.root.position.y + 0.9), 0.6, 10);
    return k;
  }

  setOvercharge(on = true) {
    const p = this.player;
    p.overT = on ? OVERCHARGE.time : 0;
    if (!on) return;
    this.audio.play('overcharge');
    this.rumble(0.5, 0.8, 260);
    this.hud.popup('×1.6', 'QUANTUM OVERCHARGE', 'quantum');
  }

  removePickups(match) {
    this.pickups = this.pickups.filter((k) => {
      if (!match(k)) return true;
      this.scene.remove(k.mesh);
      return false;
    });
  }

  updatePickups(dt) {
    const p = this.player;
    let lit = null;
    this.pickups = this.pickups.filter((k) => {
      k.life -= dt;
      const reach = Math.hypot(k.mesh.position.x - p.pos.x, k.mesh.position.z - p.pos.z);
      if (k.type === 'qubit') {
        // only the player can absorb a qubit
        animateQubit(k.q, this.time + k.mesh.position.x, 0.85);
        k.mesh.visible = k.life > 5 || Math.sin(k.life * 18) > -0.4;
        if (Math.random() < dt * 7) this.fx.glyph({ x: k.mesh.position.x + rand(-0.4, 0.4), y: k.mesh.position.y + rand(0.2, 0.9), z: k.mesh.position.z + rand(-0.4, 0.4), vy: rand(0.4, 0.9), life: 0.8, s0: 0.11, s1: 0.06 });
        if (reach < 1.4 && p.alive) {
          this.fx.glitch(k.mesh.position.clone().setY(k.mesh.position.y + 0.8), 0.7, 16);
          this.setOvercharge(true);
        } else if (k.life > 0) {
          if (!lit || reach < lit.reach) lit = { k, reach };
          return true;
        }
        this.scene.remove(k.mesh);
        return false;
      }
      k.mesh.rotation.y += dt * 2;
      k.mesh.position.y = 0.5 + Math.sin(this.time * 3 + k.life) * 0.1;
      const near = reach < 1.3 && p.alive && p.reserve < 270;
      if (near) {
        p.reserve = Math.min(270, p.reserve + 60);
        this.audio.play('pickup');
        this.hud.popup('+60', 'AMMO', 'ammo');
      }
      if (near || k.life <= 0) { this.scene.remove(k.mesh); return false; }
      return true;
    });
    // one shared light follows the nearest qubit; adding lights mid-game would recompile shaders
    this.qubitLight.intensity = lit ? 14 + Math.sin(this.time * 9) * 3 : 0;
    if (lit) this.qubitLight.position.copy(lit.k.mesh.position).setY(lit.k.mesh.position.y + 1.1);
  }

  pushDecryption(amount) { this.decrypt = Math.max(0, this.decrypt - amount); }

  updateDecryption(dt) {
    // the opening countdown keeps the full rate; only the longer breaks between waves are scaled
    const idle = DECRYPT.intermission * (this.wave === 0 ? 1 : DECRYPT.breakScale);
    const [base, each] = this.phase === 'wave' ? DECRYPT.wave : this.phase === 'core' ? DECRYPT.core : [idle, 0];
    this.decrypt = Math.min(100, this.decrypt + (base + each * Math.min(9, this.enemies.length)) * dt);
    // warnings re-arm once the meter has been pushed well back down
    while (this.warned > 0 && this.decrypt < DECRYPT.warnings[this.warned - 1][0] - 10) this.warned--;
    const next = DECRYPT.warnings[this.warned];
    if (next && this.decrypt >= next[0] && this.decrypt < 100) {
      this.warned++;
      this.hud.toast(next[1], next[2], true);
      this.audio.play('alarm');
    }
    if (this.decrypt >= 100) {
      this.phase = 'cracked';
      this.endT = 2.4;
      this.hud.banner('BITCOIN CRACKED', 'Quantum decryption complete');
      this.hud.objective('DECRYPTION COMPLETE');
      this.core.shieldFlash = 1;
      this.fx.glitch(this.core.aimPoint, 5, 140);
      this.music.lose('cracked');
      this.audio.play('lose'); this.audio.play('glitch', null, 1.2);
    }
  }

  updateWaves(dt) {
    const living = this.enemies.length;
    const area = this.area, p = this.player.pos;
    if (area && Math.hypot(p.x - area.at[0], p.z - area.at[1]) < AREA_RADIUS) this.reached = true;
    if (this.phase === 'intermission') {
      this.timer -= dt;
      this.music.countdown(this.wave + 1, this.timer);
      const lead = this.wave === 0 ? 'STOP THE QUANTUM DECRYPTION — first contact' : `${this.reached ? 'HOLD' : 'MOVE TO'} ${area.name} — next wave`;
      this.hud.objective(`${lead} in ${Math.max(0, Math.ceil(this.timer))}…`);
      if (this.timer <= 0) this.startWave(this.wave + 1);
    } else if (this.phase === 'wave') {
      const w = WAVES[this.wave - 1];
      this.spawnT -= dt;
      if (this.queue.length && living < w.alive && this.spawnT <= 0) { this.spawnT = rand(0.6, 1.5); this.spawnEnemy(this.queue.shift()); }
      const left = this.queue.length + living;
      this.hud.objective(`STOP THE QUANTUM DECRYPTION — ${left} ${left === 1 ? 'machine' : 'machines'} remaining`);
      if (!this.queue.length && !living) {
        this.score += 500 * this.wave;
        this.pushDecryption(DECRYPT.waveClear);
        this.hud.popup(500 * this.wave, 'WAVE BONUS');
        this.player.reserve = Math.max(this.player.reserve, 180);
        this.player.hp = this.player.maxHp;
        for (const t of this.teammates) { if (!t.alive) t.revive(this); t.hp = t.maxHp; }
        if (this.wave >= WAVES.length) this.startCorePhase();
        else this.startBreak();
      }
    } else if (this.phase === 'core') {
      this.spawnT -= dt;
      if (this.spawnT <= 0 && living < 8) {
        this.spawnT = 3.2;
        this.reinforce = (this.reinforce || 0) + 1;
        this.spawnEnemy(this.reinforce % 8 === 0 ? 'sentinel' : this.reinforce % 3 === 0 ? 'phase' : 'grunt');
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
    if (this.phase !== 'victory' && this.phase !== 'defeat' && this.phase !== 'cracked') this.updateDecryption(dt);
    if (this.phase === 'victory' || this.phase === 'defeat' || this.phase === 'cracked') {
      this.endT -= dt;
      if (this.phase === 'victory' && Math.random() < dt * 7) {
        const at = this.core.aimPoint.clone().add(new THREE.Vector3(rand(-4, 4), rand(-3, 4), rand(-4, 4)));
        this.fx.explosion(at, rand(0.8, 1.8));
        this.audio.play('explosion', at, 0.8);
      }
      if (this.endT <= 0) this.onEnd(this.phase === 'victory');
    } else this.updateWaves(dt);
    this.marker.update(this.phase === 'intermission' && this.wave > 0 ? this.area : null, p, this.time);
    for (const t of this.teammates) t.update(this, dt, this.time);
    for (const e of this.enemies) e.update(this, dt, this.time);
    this.enemies = this.enemies.filter((e) => e.alive);
    this.corpses = this.corpses.filter((c) => c.update(this, dt));
    this.ghosts = this.ghosts.filter((g) => g.update(dt, this.time));
    this.updateBolts(dt);
    this.updatePickups(dt);
    this.muzzleT = Math.max(0, (this.muzzleT || 0) - dt);
    this.muzzleLight.intensity = this.muzzleT > 0 ? 30 : 0;
  }
}
