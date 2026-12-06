import * as THREE from 'three';
import { Player } from '../entities/player.js';
import { Teammate, SQUAD } from '../entities/teammate.js';
import { Enemy } from '../entities/enemy.js';
import { SingularityCore } from '../entities/core.js';
import { Nav } from '../world/nav.js';
import { AREA_RADIUS, AreaMarker, CrateTag } from '../world/areas.js';
import { BOUNDS } from '../world/layout.js';
import { WAVES, musicLevel } from './waves.js';
import { rbox } from '../render/builder.js';
import { OVERCHARGE, createQubit, animateQubit } from '../entities/quantum.js';
import { CYAN, VIOLET } from '../render/quantumTextures.js';
import { rand, pick, raySphere, retain } from '../core/utils.js';

export { WAVES };
const NAMES = { grunt: 'Grunt', phase: 'Phase Drone', sentinel: 'Sentinel', elite: 'Warden' };
/** Machines get this much tougher with every wave. */
const HP_PER_WAVE = 0.025;
/** Seconds a downed player waits online before coming back (the same as a teammate). */
export const REVIVE = 18;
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
  wave: [0.125, 0.0125], // base %/s, plus per living machine; eased for a ten-wave match
  core: [0.22, 0.008],
  kill: { grunt: 0.3, phase: 0.5, sentinel: 1.5, elite: 3 },
  waveClear: 3,
  coreDamage: 20, // total pushed back by chewing through the whole core
  warnings: [[50, 'SATOSHI', 'Decryption past 50%. Keep dropping them!'], [75, 'HODL', '75% decrypted! Stop that core!'], [90, 'LASER EYES', 'It\'s about to crack Bitcoin! MOVE!']],
};

// scratch vectors for per-frame and per-shot paths; nothing may keep a reference to one
const _eye = new THREE.Vector3(), _dir = new THREE.Vector3(), _to = new THREE.Vector3(), _center = new THREE.Vector3();
const _muzzle = new THREE.Vector3(), _start = new THREE.Vector3(), _eject = new THREE.Vector3(), _vel = new THREE.Vector3();
const _back = new THREE.Vector3(), _point = new THREE.Vector3(), _look = new THREE.Vector3();
const _tail = new THREE.Vector3(), _head = new THREE.Vector3(), _jitter = new THREE.Vector3();
const EJECT_AT = new THREE.Vector3(0.05, 0.01, -0.05);
const jitter = (v) => v.add(_jitter.set(rand(-0.09, 0.09), rand(-0.09, 0.09), rand(-0.09, 0.09)));

export class Game {
  rumble() {} // replaced by the input layer when a controller is in use
  invalidateShadows() {} // replaced by the renderer: the view has jumped, or the scene has changed wholesale
  /** Online play (src/net/): `net` is set while hosting, `mirror` while this is a guest's copy. Both stay empty solo. */
  net = null;
  mirror = null;
  match = 0;

  /** `map` is an entry of MAPS (world/maps.js) and `world` the one built for it. */
  constructor({ scene, camera, world, map, fx, audio, music, hud, viewmodel, materials }) {
    Object.assign(this, { scene, camera, world, map, fx, audio, music, hud, viewmodel, M: materials });
    this.core = new SingularityCore(world.container, world, materials);
    this.tuneCore();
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

  /** Numbered waves on this map; the core fight comes after the last. */
  /** HARD.ease while the gentle opening applies (waves 1-2 and the break leading into wave 2), else null. */
  get ease() {
    const hard = this.map.hard;
    if (!hard) return null;
    const n = hard.ease.waves;
    return (this.phase === 'wave' ? this.wave <= n : this.phase === 'intermission' && this.wave < n) ? hard.ease : null;
  }

  get waveCount() { return this.map.waves.length; }

  /** Moves the match to another map, whose world is already built. The old world must be disposed. */
  setMap(world, map) {
    this.world = world;
    this.map = map;
    this.core = new SingularityCore(world.container, world, this.M);
    this.tuneCore();
    this.nav = new Nav(world.collision);
    this.reset();
  }

  /** A brutal map's core takes more breaking. */
  tuneCore() {
    if (this.map.hard) this.core.maxHp = this.map.hard.core.hp;
  }

  /** Shakes this screen's camera for something violent at `at`, fading to nothing at `range` metres. */
  quake(at, strength, range) {
    const p = this.player, d = Math.hypot(at.x - p.pos.x, at.z - p.pos.z);
    if (d < range) p.quake = Math.min(1, Math.max(p.quake, strength * (1 - d / range)));
  }

  /** Whether any human stands within `radius` of a spot on the ground. */
  humanNear(x, z, radius) {
    const near = (h) => Math.hypot(h.pos.x - x, h.pos.z - z) < radius;
    return near(this.player) || this.teammates.some((t) => t.kind === 'player' && near(t));
  }

  /** The human players: only the local one solo; online guests sit in teammate slots. */
  humans() {
    // asked many times a frame, so the same (read-only) list is handed out until it changes
    const last = this.crew;
    let n = 1, same = !!last && last[0] === this.player;
    for (const t of this.teammates) {
      if (t.kind !== 'player' || t === this.player) continue;
      if (same && last[n] !== t) same = false;
      n++;
    }
    if (same && last.length === n) return last;
    return (this.crew = [this.player, ...this.teammates.filter((t) => t.kind === 'player' && t !== this.player)]);
  }

  /** Whom the AI squad follows: the local player, or another human while they are down. */
  get leader() { return this.player.alive ? this.player : this.humans().find((h) => h.alive) || this.player; }

  /** HUD and sound feedback for one human: this screen's, or relayed to an online guest. */
  hudFor(who) { return who === this.player ? this.hud : who.feed.hud; }
  audioFor(who) { return who === this.player ? this.audio : who.feed.audio; }
  rumbleFor(who, strong, weak, ms) { if (who === this.player) this.rumble(strong, weak, ms); }

  /** Tells online guests about something that happened. */
  emit(...event) { this.net?.event(event); }

  reset() {
    this.onReset?.(); // the mission being thrown away is recorded first (player stats)
    this.match++;
    this.clearMachines();
    for (const b of this.bolts) this.scene.remove(b.mesh);
    for (const p of this.pickups) this.scene.remove(p.mesh);
    this.bolts.length = 0; this.pickups.length = 0;
    this.fx.clear();
    this.viewmodel.reset();
    this.shieldHint = false; this.reinforce = 0; this.muzzleT = 0;
    this.core.reset();
    this.player.reset();
    const start = this.map.start;
    if (start) this.player.pos.set(start.x, 0, start.z);
    this.teammates.forEach((t, i) => {
      t.reset(this.player.pos);
      if (start) t.pos.set(start.squad[i][0], 0, start.squad[i][1]);
    });
    this.world.battle?.clear();
    this.world.assault?.reset();
    this.wave = 0; this.phase = 'intermission'; this.timer = 4;
    this.queue = []; this.spawnT = 0; this.kills = 0; this.score = 0; this.headshots = 0;
    this.endT = 0; this.time = 0;
    this.reached = true; // the match opens in the first area
    this.marker.update(null);
    this.decrypt = DECRYPT.start; this.warned = 0;
    this.hud.reset();
    this.hud.objective('STOP THE QUANTUM DECRYPTION');
    this.invalidateShadows();
  }

  /** The area of the current wave, or of the coming one during a break. Null in the core fight. */
  get area() {
    if (this.phase === 'intermission') return this.map.areas[this.wave] || null;
    return this.phase === 'wave' ? this.map.areas[this.wave - 1] : null;
  }

  startWave(n) {
    this.invalidateShadows();
    this.wave = n;
    this.phase = 'wave';
    const w = this.map.waves[n - 1];
    this.queue = Array(w.grunt).fill('grunt');
    const phased = w.phase || 0;
    // the first Phase Drone arrives early so the new threat is met straight away
    for (let i = 0; i < phased; i++) this.queue.splice(1 + Math.floor((i * this.queue.length) / phased), 0, 'phase');
    const regular = this.queue.length;
    for (let i = 0; i < w.sentinel; i++) this.queue.splice(Math.floor(regular * (0.4 + (0.5 * i) / w.sentinel)) + i, 0, 'sentinel');
    // the Warden walks in once the wave is under way
    for (let i = 0; i < (w.elite || 0); i++) this.queue.splice(Math.floor(this.queue.length * 0.35), 0, 'elite');
    if (this.map.hard) this.armour(w.armored || 0);
    this.spawnT = 0.2;
    this.hud.banner(`WAVE ${n}`, this.map.notes[n - 1]);
    if (n === 1 && this.map.intro) this.hud.toast(...this.map.intro);
    this.audio.play('wave');
    this.music.waveStart(musicLevel(n));
    this.emit('wave', n);
    if (w.elite) this.hud.toast('LASER EYES', 'A Warden is coming. Focus fire!', true);
    if (n === 3) {
      this.dropQubit(this.spotAhead(7), 45);
      this.audio.play('qdrop');
      this.hud.toast('SATOSHI', 'Quantum cell dead ahead. Grab it and overcharge!');
    }
  }

  /** Turns `count` of the queued ordinary machines into veterans ('+'), spread through the wave. */
  armour(count) {
    const open = this.queue.flatMap((type, i) => (type === 'elite' ? [] : [i]));
    const n = Math.min(count, open.length);
    for (let k = 0; k < n; k++) this.queue[open[Math.floor(((k + 0.7) * open.length) / n)]] += '+';
  }

  startCorePhase() {
    this.wave = this.waveCount + 1;
    this.phase = 'core';
    this.core.shielded = false;
    const hard = this.map.hard;
    this.queue = []; this.spawnT = hard ? hard.core.first : 3;
    this.reinforce = 0;
    for (const h of this.humans()) h.reserve = hard ? hard.ammo.core : 270;
    this.emit('stage', 'core');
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
    const p = this.player, eye = p.eyePos(_eye), dir = p.forward(_dir), to = _to;
    let k = 1;
    for (const e of this.enemies) {
      const s = e.T.scale;
      to.set(e.pos.x, e.pos.y + 1.45 * s, e.pos.z).sub(eye);
      const d = to.length();
      if (d > 45 || d < 0.5) continue;
      const off = Math.acos(Math.min(1, to.dot(dir) / d)), size = Math.atan2(0.75 * s, d);
      if (off > size * 1.6 || !this.world.collision.visible(eye, e.center(_center))) continue;
      k = Math.min(k, 0.58 + 0.42 * Math.max(0, Math.min(1, (off - size * 0.6) / size)));
    }
    return k;
  }

  skipToWave(n) {
    this.clearMachines();
    this.core.reset();
    this.removePickups((k) => k.type === 'qubit');
    if (this.decrypt >= 100) { this.decrypt = DECRYPT.start; this.warned = 0; }
    for (const b of this.bolts) this.scene.remove(b.mesh);
    this.bolts.length = 0;
    this.world.assault?.reset();
    const count = this.waveCount, wave = Math.max(1, Math.min(count + 1, n | 0));
    this.teleport(this.map.areas[Math.min(wave, count) - 1]);
    if (wave > count) this.startCorePhase();
    else this.startWave(wave);
  }

  /** Stands the whole squad in a district, facing north up the route (debug and test hooks). */
  teleport(area) {
    const [x, z] = area.at;
    const put = (a, dx, dz) => {
      a.pos.set(x + dx, 0, z + dz); a.vel.set(0, 0, 0); a.vy = 0; a.path = [];
      this.world.collision.resolve(a.pos, a.radius);
    };
    this.humans().forEach((h, i) => {
      put(h, i * 1.4, 4);
      h.yaw = 0; h.pitch = 0.04;
      if (h !== this.player) h.respawns++; // tells an online guest this was a teleport
    });
    this.teammates.forEach((t, i) => {
      if (t.kind === 'player') return;
      put(t, [-3, 3.2, 4.2][i], [2, 3.5, 1][i]);
      t.model.root.position.copy(t.pos);
    });
    this.reached = true;
    this.invalidateShadows();
  }

  /** `kind` is a type of machine, with a '+' for a veteran of it. */
  spawnEnemy(kind, at) {
    const armored = kind.endsWith('+'), type = armored ? kind.slice(0, -1) : kind;
    if (!at) {
      const near = this.humans().filter((h) => h.alive);
      if (!near.length) near.push(this.player);
      const gap = ([x, z]) => Math.min(...near.map((h) => Math.hypot(x - h.pos.x, z - h.pos.z)));
      const clear = (s) => gap(s) > 24;
      // waves arrive from the spawn points round their area; the core calls in from round its arena
      const { areas, spawns, coreSpawns } = this.map;
      const area = this.phase === 'wave' ? areas[this.wave - 1] : null;
      let pool = (area ? area.spawns : this.phase === 'core' ? coreSpawns : spawns).filter(clear);
      if (!pool.length) {
        // somewhere else that is allowed, but never from the far end of the map
        const from = area ? area.at : [near[0].pos.x, near[0].pos.z];
        pool = spawns.filter((s) => clear(s) && Math.hypot(s[0] - from[0], s[1] - from[1]) < 70);
      }
      const spot = pool.length ? pick(pool) : spawns.reduce((a, b) => (gap(b) > gap(a) ? b : a));
      at = new THREE.Vector3(spot[0] + rand(-1.2, 1.2), 0, spot[1] + rand(-1.2, 1.2));
      // the scatter must not carry a machine back inside the safe distance
      if (gap([at.x, at.z]) <= 24) at.set(spot[0], 0, spot[1]);
    }
    const toughness = 1 + Math.max(0, this.wave - 1) * HP_PER_WAVE;
    const e = new Enemy(this.scene, this.M, type, at, toughness * (type === 'elite' ? this.map.waves[this.wave - 1]?.eliteHp || 1 : 1), { hard: this.map.hard, armored, field: this.map.id === 'beach', eased: !!this.ease });
    this.world.robots?.add(e.model);
    this.world.collision.resolve(e.pos, e.radius);
    this.enemies.push(e);
    const c = e.center();
    this.fx.flash(c, [3, 0.2, 0.12], 0.45, 0.18);
    this.fx.sparks(c, { x: 0, y: 1, z: 0 }, [5, 0.5, 0.3], 16, 5, 0.09);
    this.audio.play('spawn', at, 0.5);
    return e;
  }

  /** A human's hitscan. Only the world, machines and the core stop it: it passes through teammates. */
  playerShot(origin, dir, who = this.player) {
    const local = who === this.player;
    const hud = this.hudFor(who), audio = this.audioFor(who);
    const wall = this.world.collision.raycast(origin, dir, 160);
    let t = wall?.t ?? 160, enemy = null, part = null, core = null;
    // for an online guest, test against where the machines were on their screen
    const restore = local ? null : this.net?.rewind(who);
    for (const e of this.enemies) {
      const h = e.hitTest(origin, dir);
      if (h && h.t < t) { t = h.t; enemy = e; part = h.part; }
    }
    restore?.();
    if (this.core.alive) {
      const r = this.core.shielded ? this.core.shieldRadius : this.core.hitRadius;
      const ct = raySphere(origin, dir, this.core.aimPoint, r);
      if (ct < t) { t = ct; core = this.core; enemy = null; }
    }
    const end = origin.clone().addScaledVector(dir, t);
    const charged = who.overcharged, boost = charged ? OVERCHARGE.damage : 1;
    if (local) this.ownShotEffects(origin, dir, end, charged);
    else this.shotEffects(who, origin.clone().addScaledVector(dir, 0.9).setY(origin.y - 0.45), end, charged);

    if (this.mirror) { // a guest's own shot is only for show: the host decides what it hit
      if (!enemy && !core && wall) this.fx.impact(wall);
      return;
    }
    if (this.net) this.net.shot(who, end, charged, !enemy && !core && wall);

    if (enemy) {
      const head = part === 'head';
      const dmg = Math.round((head ? 56 : part === 'limb' ? 19 : 25) * boost * rand(0.92, 1.08));
      hud.damageNumber(end, dmg, head);
      const killed = this.damageEnemy(enemy, dmg, { point: end, dir, head, source: who });
      hud.hitmarker(killed, head);
      audio.play(head ? 'headshot' : 'hit');
      if (killed) audio.play('kill');
      this.rumbleFor(who, killed ? 0.5 : 0.2, head ? 0.8 : 0.4, killed ? 160 : 80);
    } else if (core) {
      if (core.shielded) {
        core.shieldFlash = 1;
        this.fx.sparks(end, dir.clone().negate(), [0.6, 1.8, 5], 8, 4, 0.08);
        this.audio.play('shield', end, 0.8);
        this.emit('shield', end, dir);
        if (!this.shieldHint) { this.shieldHint = true; this.hud.toast('LASER EYES', 'Core\'s shielded! Clear the waves first.'); }
      } else {
        const dmg = Math.round(24 * boost);
        hud.damageNumber(end, dmg, false);
        hud.hitmarker(false, false);
        this.damageCore(dmg, end, who);
        audio.play('hit');
        if (local) this.music.duck(0.12);
      }
    } else if (wall) {
      this.fx.impact(wall);
      if (Math.random() < 0.35) this.audio.play('ricochet', wall.point, 0.7);
    }
  }

  /** Muzzle flash, tracer, casing and report of the local player's rifle. */
  ownShotEffects(origin, dir, end, charged) {
    this.viewmodel.fire();
    const muzzle = this.viewmodel.muzzleWorld(this.camera, undefined, _muzzle);
    const start = _start.copy(muzzle).addScaledVector(dir, 0.6);
    if (charged) {
      this.zapFlip = !this.zapFlip;
      this.fx.tracer(start, end, this.zapFlip ? 0x35d6ff : 0xa050ff, 0.017, 0.11);
      this.fx.sparks(end, _back.copy(dir).negate(), this.zapFlip ? CYAN : VIOLET, 5, 4, 0.08);
      this.audio.play('zap', null, 0.7);
    } else this.fx.tracer(start, end, 0xffc266, 0.007, 0.06);
    this.muzzleLight.color.set(charged ? 0x6aa0ff : 0xffa850);
    this.muzzleLight.position.copy(origin).addScaledVector(dir, 1.1);
    this.muzzleT = 0.055;
    const eject = this.viewmodel.muzzleWorld(this.camera, EJECT_AT, _eject);
    const toss = _vel.set(1, 0, 0).applyQuaternion(this.camera.quaternion).multiplyScalar(rand(1.6, 2.4));
    toss.y += rand(1, 1.8);
    this.fx.shell(eject, toss.add(this.player.vel));
    this.audio.play('rifle', null, 0.6);
    this.rumble(0.12, 0.35, 70);
  }

  /** Someone else's rifle, seen from outside. */
  shotEffects(who, start, end, charged) {
    this.fx.tracer(start, end, charged ? 0x35d6ff : who.def?.tracer || 0xffc266, charged ? 0.017 : 0.014, 0.08);
    this.fx.flash(start, charged ? [1, 2.6, 5] : [4, 2.2, 0.6], 0.42, 0.06);
    this.audio.play('rifle_far', who.pos, 0.45);
  }

  damageEnemy(e, amount, { point, dir, head = false, source }) {
    if (!e.alive) return false;
    e.hp -= amount;
    e.react(this, point, dir, head);
    this.audio.play('clank', e.pos, 0.55);
    this.emit('react', e.id, point, dir, head);
    if (e.alive) return false;
    e.hp = 0;
    e.die(this, dir, head);
    this.emit('die', e.id, dir, head);
    const mine = source === this.player, human = source.kind === 'player';
    const name = NAMES[e.kind];
    this.pushDecryption(DECRYPT.kill[e.kind]);
    this.hud.kill(mine ? 'You' : source.name, name, { head, ally: !mine });
    this.net?.kill(source, name, head);
    if (human) {
      source.tally.kills++;
      const points = e.T.score + (head ? 50 : 0);
      this.kills++;
      this.score += points;
      if (head) this.headshots++;
      this.hudFor(source).popup(points, head ? 'HEADSHOT' : e.kind === 'grunt' ? '' : `${name.toUpperCase()} DOWN`);
    } else {
      this.score += Math.round(e.T.score * 0.25);
      if (Math.random() < 0.25) this.hud.callout(source.name, pick(['Got one!', 'Scrap metal!', 'To the moon!', 'Few understand.']));
    }
    const scarce = this.map.hard?.ammo;
    if (e.T.heavy ? !scarce || Math.random() < scarce.heavyDrop : Math.random() < (scarce ? scarce.drop : 0.42)) this.dropAmmo(e.pos);
    if (this.phase !== 'victory' && Math.random() < OVERCHARGE.dropChance) this.dropQubit(new THREE.Vector3(e.pos.x + 0.7, e.pos.y, e.pos.z));
    return true;
  }

  damageCore(amount, point, source) {
    const c = this.core;
    if (!c.vulnerable || this.phase === 'cracked' || this.phase === 'defeat') return;
    const before = c.hp, human = source.kind === 'player';
    c.hp = Math.max(0, c.hp - amount * (human ? 1 : 0.6));
    this.pushDecryption(((before - c.hp) / c.maxHp) * DECRYPT.coreDamage);
    c.hitFlash = 1;
    this.score += human ? 5 : 0;
    const n = point.clone().sub(c.aimPoint).normalize();
    this.fx.sparks(point, n, [5, 1.2, 0.4], 7, 7, 0.1);
    this.emit('core', point);
    if (before > c.maxHp / 2 && c.hp <= c.maxHp / 2) this.hud.toast('HODL', 'Core at half! Keep pushing!');
    if (c.hp <= 0) this.winSequence();
  }

  winSequence() {
    this.phase = 'victory';
    this.endT = 3.4;
    this.score += 5000;
    this.core.destroy();
    this.music.win();
    this.emit('stage', 'victory');
    for (const e of this.enemies) {
      const away = new THREE.Vector3(e.pos.x - this.core.pos.x, 0, e.pos.z - this.core.pos.z).normalize();
      e.hp = 0; e.die(this, away);
      this.emit('die', e.id, away, false);
    }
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
    mesh.lookAt(_look.copy(pos).add(dir));
    this.scene.add(mesh);
    this.bolts.push({ mesh, dir: dir.clone(), speed, damage, source: owner.pos.clone(), life: 2.5, beam, codeT: 0 });
    this.fx.flash(pos, beam ? [0.8, 2.4, 4.5] : [5, 0.4, 0.2], 0.55, 0.09);
    this.audio.play(beam ? 'decrypt' : 'laser', pos, 0.65);
    this.emit('bolt', pos, dir, speed, beam);
  }

  updateBolts(dt) {
    if (!this.bolts.length) return;
    const p = this.player, targets = (this.targets ||= []);
    targets.length = 0;
    targets.push(p);
    for (const t of this.teammates) targets.push(t);
    retain(this.bolts, (b) => {
      const step = b.speed * dt, o = b.mesh.position;
      const wall = this.world.collision.raycast(o, b.dir, step);
      let t = wall?.t ?? step, victim = null;
      for (const a of targets) {
        if (!a.alive) continue;
        const c = a.center(_center);
        let h = raySphere(o, b.dir, c, a.kind === 'player' ? 0.46 : 0.52);
        c.y -= 0.55;
        h = Math.min(h, raySphere(o, b.dir, c, 0.3));
        if (h <= t) { t = h; victim = a; }
      }
      b.life -= dt;
      if (victim) {
        const point = _point.copy(o).addScaledVector(b.dir, t);
        if (victim !== p) this.fx.sparks(point, _back.copy(b.dir).negate(), [5, 2, 0.4], 8, 4, 0.08);
        if (this.mirror) { /* the host decides who was hurt */ }
        else if (victim.kind === 'player') this.hurtPlayer(b.damage, b.source, victim);
        else victim.damage(this, b.damage);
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
    const tail = jitter(_tail.copy(o).addScaledVector(b.dir, -Math.max(0.7, step * 1.4)));
    this.fx.tracer(tail, jitter(_head.copy(o)),Math.random() < 0.5 ? 0x30e0ff : 0x9a48ff, 0.016, 0.14);
    b.mesh.scale.x = b.mesh.scale.y = rand(0.65, 1.45);
    this.fx.glow.emit({ x: o.x, y: o.y, z: o.z, life: 0.07, s0: 0.45, s1: 0.15, a: 0.75, r: 0.4, g: 1.6, b: 4 });
    b.codeT -= dt;
    if (b.codeT <= 0) {
      b.codeT = 0.028;
      this.fx.glyph({ x: tail.x + rand(-0.12, 0.12), y: tail.y + rand(-0.12, 0.12), z: tail.z + rand(-0.12, 0.12), vy: rand(-0.5, 0.2), life: rand(0.25, 0.5), s0: rand(0.12, 0.2), s1: 0.07 });
    }
  }

  /** `heavy`: a machine-gun nest or a shell, which is felt far more than a bolt. */
  hurtPlayer(amount, from, p = this.player, heavy = false) {
    if (!p.alive || this.phase === 'victory' || this.phase === 'cracked') return;
    this.hudFor(p).hurt(from, heavy);
    this.audioFor(p).play('hurt');
    this.rumbleFor(p, 0.7, 0.4, 180);
    p.shake = Math.min(1, p.shake + (heavy ? 0.7 : 0.45));
    if (heavy && p === this.player) p.quake = Math.max(p.quake, 0.45);
    if (p.god) return;
    p.hp = Math.max(0, p.hp - amount);
    p.sinceHit = 0;
    if (!p.alive) this.humanDown(p);
  }

  /** Solo, going down ends the match. Online it only does once every human is down. */
  humanDown(p) {
    if (this.checkSquadDown()) return;
    p.downT = REVIVE;
    this.hud.toast(p.name, 'is down!', true);
  }

  checkSquadDown() {
    if (this.humans().some((h) => h.alive) || ['victory', 'defeat', 'cracked'].includes(this.phase)) return false;
    this.phase = 'defeat'; this.endT = 1.8; this.audio.play('lose'); this.music.lose('death');
    this.emit('stage', 'defeat');
    return true;
  }

  /** Brings a downed online player back beside someone still standing. */
  reviveHuman(p) {
    const base = (this.humans().find((h) => h !== p && h.alive) || p).pos;
    const j = this.nav.nearestFree(base.x + rand(-3, 3), base.z + rand(2, 4));
    const at = this.nav.cellCenter(j);
    p.pos.set(at.x, 0, at.z); p.vel.set(0, 0, 0); p.vy = 0;
    p.hp = p.maxHp; p.downT = 0; p.deadT = 0; p.sinceHit = 99;
    p.ammo = p.magSize; p.reloadT = 0; p.reserve = Math.max(p.reserve, 90);
    p.respawns = (p.respawns || 0) + 1; // tells an online guest this was a teleport
    if (p === this.player) this.invalidateShadows();
    this.fx.flash(p.center(), [3, 1.7, 0.3], 2.4, 0.4);
    this.emit('revive', p.center());
  }

  updateDowned(dt) {
    if (this.phase === 'victory' || this.phase === 'defeat' || this.phase === 'cracked') return;
    this.countDown(this.player, dt);
    for (const t of this.teammates) if (t.kind === 'player' && t !== this.player) this.countDown(t, dt);
  }

  countDown(h, dt) {
    if (h.alive || !(h.downT > 0)) return;
    h.downT -= dt;
    if (h.downT <= 0) this.reviveHuman(h);
  }

  dropAmmo(pos, life = 30) {
    const mesh = new THREE.Mesh(this.pickupGeo, this.pickupMat);
    mesh.position.set(pos.x, 0.5, pos.z);
    this.scene.add(mesh);
    const k = { type: 'ammo', mesh, life, box: this.map.hard ? (this.ease?.ammo.box ?? this.map.hard.ammo.box) : 60 };
    this.pickups.push(k);
    return k;
  }

  /** The pause between waves: point the squad at the next area and stock it with ammo. */
  startBreak() {
    this.phase = 'intermission'; this.timer = BREAK;
    this.reached = false;
    const next = this.area;
    // these last through the break and well into the wave
    const hard = this.map.hard;
    for (const [x, z] of hard ? next.ammo.slice(0, this.ease?.ammo.crates ?? hard.ammo.crates) : next.ammo) {
      const { mesh } = this.dropAmmo({ x, z }, BREAK + 30);
      mesh.scale.setScalar(1.35);
      mesh.add(this.crateTag.create());
    }
    this.music.intermission();
    this.emit('stage', 'break');
    this.hud.banner('WAVE CLEARED', `NEXT: ${next.name} — ${hard ? 'patch up and move' : 'ammo and health restored'}`);
  }

  /** A walkable, visible point in front of the player. */
  spotAhead(distance) {
    const p = this.leader, eye = p.eyePos();
    for (let d = distance; d >= 2.5; d -= 0.75) {
      for (const turn of [0, 0.35, -0.35, 0.8, -0.8, 1.6, -1.6, Math.PI]) {
        const x = p.pos.x - Math.sin(p.yaw + turn) * d, z = p.pos.z - Math.cos(p.yaw + turn) * d;
        const inside = x > BOUNDS.minX + 2 && x < BOUNDS.maxX - 2 && z > BOUNDS.minZ + 2 && z < BOUNDS.maxZ - 2;
        if (inside && this.nav.isFree(x, z) && this.world.collision.visible(eye, new THREE.Vector3(x, 0.9, z))) return new THREE.Vector3(x, 0, z);
      }
    }
    return this.nav.cellCenter(this.nav.nearestFree(p.pos.x, p.pos.z - 3));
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

  setOvercharge(on = true, p = this.player) {
    p.overT = on ? OVERCHARGE.time : 0;
    if (!on) return;
    this.audioFor(p).play('overcharge');
    this.rumbleFor(p, 0.5, 0.8, 260);
    this.hudFor(p).popup('×1.6', 'QUANTUM OVERCHARGE', 'quantum');
  }

  removePickups(match) {
    this.pickups = this.pickups.filter((k) => {
      if (!match(k)) return true;
      this.scene.remove(k.mesh);
      return false;
    });
  }

  updatePickups(dt) {
    if (!this.pickups.length) { this.lightQubit(); return; }
    const p = this.player, humans = this.humans();
    let lit = null;
    retain(this.pickups, (k) => {
      k.life -= dt;
      const gap = (h) => Math.hypot(k.mesh.position.x - h.pos.x, k.mesh.position.z - h.pos.z);
      const reach = gap(p);
      if (k.type === 'qubit') {
        // only a human can absorb a qubit
        animateQubit(k.q, this.time + k.mesh.position.x, 0.85);
        k.mesh.visible = k.life > 5 || Math.sin(k.life * 18) > -0.4;
        if (Math.random() < dt * 7) this.fx.glyph({ x: k.mesh.position.x + rand(-0.4, 0.4), y: k.mesh.position.y + rand(0.2, 0.9), z: k.mesh.position.z + rand(-0.4, 0.4), vy: rand(0.4, 0.9), life: 0.8, s0: 0.11, s1: 0.06 });
        const taker = humans.find((h) => h.alive && gap(h) < 1.4);
        if (taker) {
          const at = k.mesh.position.clone().setY(k.mesh.position.y + 0.8);
          this.fx.glitch(at, 0.7, 16);
          this.emit('qget', at);
          this.setOvercharge(true, taker);
        } else if (k.life > 0) {
          if (!lit || reach < lit.reach) lit = { k, reach };
          return true;
        }
        this.scene.remove(k.mesh);
        return false;
      }
      k.mesh.rotation.y += dt * 2;
      k.mesh.position.y = 0.5 + Math.sin(this.time * 3 + k.life) * 0.1;
      const taker = humans.find((h) => h.alive && h.reserve < 270 && gap(h) < 1.3);
      if (taker) {
        const box = k.box;
        taker.reserve = Math.min(270, taker.reserve + box);
        this.audioFor(taker).play('pickup');
        this.hudFor(taker).popup(`+${box}`, 'AMMO', 'ammo');
      }
      if (taker || k.life <= 0) { this.scene.remove(k.mesh); return false; }
      return true;
    });
    this.lightQubit(lit?.k);
  }

  /** One shared light follows the nearest qubit; adding lights mid-game would recompile shaders. */
  lightQubit(k) {
    this.qubitLight.intensity = k ? 14 + Math.sin(this.time * 9) * 3 : 0;
    if (k) this.qubitLight.position.copy(k.mesh.position).setY(k.mesh.position.y + 1.1);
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
      this.emit('stage', 'cracked');
      this.audio.play('lose'); this.audio.play('glitch', null, 1.2);
    }
  }

  /** The line under OBJECTIVE during a wave or the wait for one. */
  objectiveText() {
    const area = this.area;
    if (this.phase === 'wave') {
      const left = this.queue.length + this.enemies.length;
      // a brutal map names the ground being fought for
      const lead = this.map.hard && area ? `${this.reached ? 'HOLD' : 'MOVE TO'} ${area.name}` : 'STOP THE QUANTUM DECRYPTION';
      return `${lead} — ${left} ${left === 1 ? 'machine' : 'machines'} remaining`;
    }
    const lead = this.wave === 0 ? 'STOP THE QUANTUM DECRYPTION — first contact' : `${this.reached ? 'HOLD' : 'MOVE TO'} ${area.name}`;
    // a countdown only for a real break: tests and set pieces hold the game with a huge timer
    if (!(this.timer <= BREAK)) return lead;
    return `${lead}${this.wave === 0 ? '' : ' — next wave'} in ${Math.max(0, Math.ceil(this.timer))}…`;
  }

  updateWaves(dt) {
    const living = this.enemies.length;
    const area = this.area, hard = this.map.hard;
    if (area && this.humanNear(area.at[0], area.at[1], AREA_RADIUS)) this.reached = true;
    if (this.phase === 'intermission') {
      this.timer -= dt;
      this.music.countdown(musicLevel(this.wave + 1), this.timer);
      this.hud.objective(this.objectiveText());
      if (this.timer <= 0) this.startWave(this.wave + 1);
    } else if (this.phase === 'wave') {
      const w = this.map.waves[this.wave - 1];
      this.spawnT -= dt;
      if (this.queue.length && living < w.alive && this.spawnT <= 0) { this.spawnT = rand(...(hard ? hard.spawnGap : [0.6, 1.5])); this.spawnEnemy(this.queue.shift()); }
      this.hud.objective(this.objectiveText());
      // (the brutal map also counts one that stood up this very frame)
      if (!this.queue.length && !(hard ? this.enemies.length : living)) {
        this.score += 500 * this.wave;
        for (const h of this.humans()) h.tally.waves++;
        this.pushDecryption(DECRYPT.waveClear);
        this.hud.popup(500 * this.wave, 'WAVE BONUS');
        if (!this.player.alive) this.reviveHuman(this.player);
        const rounds = hard ? (this.ease?.ammo.clear ?? hard.ammo.clear) : 180;
        this.player.reserve = Math.max(this.player.reserve, rounds);
        this.player.hp = hard ? Math.min(this.player.maxHp, this.player.hp + (this.ease?.waveHeal ?? hard.waveHeal)) : this.player.maxHp;
        for (const t of this.teammates) {
          if (!t.alive) t.revive(this);
          const human = t.kind === 'player';
          t.hp = hard && human ? Math.min(t.maxHp, t.hp + (this.ease?.waveHeal ?? hard.waveHeal)) : t.maxHp;
          if (human) t.reserve = Math.max(t.reserve, rounds);
        }
        if (this.wave >= this.waveCount) this.startCorePhase();
        else this.startBreak();
      }
    } else if (this.phase === 'core') {
      this.spawnT -= dt;
      if (this.spawnT <= 0 && living < (hard ? hard.core.alive : 8)) {
        this.reinforce = (this.reinforce || 0) + 1;
        const n = this.reinforce;
        if (hard) {
          this.spawnT = hard.core.cadence[(n - 1) % hard.core.cadence.length];
          this.spawnEnemy(this.reinforcement(n));
        } else {
          this.spawnT = 3.2;
          this.spawnEnemy(n % 8 === 0 ? 'sentinel' : n % 3 === 0 ? 'phase' : 'grunt');
        }
      }
    }
  }

  /** The `n`th machine a brutal map sends into its core fight. */
  reinforcement(n) {
    const core = this.map.hard.core;
    if ((n - 1) % core.wardenEvery === 0 && this.enemies.filter((e) => e.kind === 'elite').length < core.wardens) {
      this.hud.toast('LASER EYES', 'Warden on the core! Break it!', true);
      return 'elite';
    }
    if (n % 5 === 0) return 'sentinel';
    const type = n % 3 === 0 ? 'phase' : 'grunt';
    return n % 2 === 0 ? `${type}+` : type;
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
    this.world.assault?.update(this, dt);
    this.marker.update(this.phase === 'intermission' && this.wave > 0 ? this.area : null, p, this.time);
    for (const t of this.teammates) t.update(this, dt, this.time);
    for (const e of this.enemies) e.update(this, dt, this.time);
    retain(this.enemies, (e) => e.alive);
    retain(this.corpses, (c) => c.update(this, dt));
    retain(this.ghosts, (g) => g.update(dt, this.time));
    this.updateBolts(dt);
    this.updatePickups(dt);
    this.updateDowned(dt);
    this.muzzleT = Math.max(0, (this.muzzleT || 0) - dt);
    this.muzzleLight.intensity = this.muzzleT > 0 ? 30 : 0;
  }
}
