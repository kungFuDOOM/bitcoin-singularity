// The fire that is real on HASH BEACH: machine-gun nests on the bluffs and pillboxes that
// sweep lanes across the sand, and shell barrages. Both are always announced (a marked lane
// and a glaring muzzle; a whistle and a red ring), a nest's rounds are stopped by anything
// solid, and neither ever counts as anyone's kill: they only hurt the squad. The host runs
// the timing and the damage; an online guest is told what is coming and draws the same.
import * as THREE from 'three';
import { BOUNDS } from '../layout.js';
import { rand, pick, clamp, TAU } from '../../core/utils.js';

const LANES = 6, SHELLS = 14, BOLTS = 72;
/** A nest only picks on ground within this range of it. */
const NEAR = 10, FAR = 92;
const _from = new THREE.Vector3(), _aim = new THREE.Vector3(), _dir = new THREE.Vector3(), _end = new THREE.Vector3();
const _eye = new THREE.Vector3(), _body = new THREE.Vector3(), _at = new THREE.Vector3();
const _up = new THREE.Vector3(0, 1, 0);
const _o = new THREE.Object3D();
const _gone = new THREE.Matrix4().makeScale(0, 0, 0);

const flat = (color, opacity) => new THREE.MeshBasicMaterial({ color, transparent: true, opacity, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -5, side: THREE.DoubleSide });

function pool(parent, geometry, material, count) {
  const mesh = new THREE.InstancedMesh(geometry, material, count);
  mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  mesh.frustumCulled = false;
  mesh.renderOrder = 1;
  mesh.visible = false;
  for (let i = 0; i < count; i++) mesh.setMatrixAt(i, _gone);
  parent.add(mesh);
  return mesh;
}

function place(mesh, i, x, y, z, ry, sx, sz) {
  _o.position.set(x, y, z);
  _o.rotation.set(0, ry, 0);
  _o.scale.set(sx, 1, sz);
  _o.updateMatrix();
  mesh.setMatrixAt(i, _o.matrix);
}

/** Where a fighter can be hit: low on the body, so that cover as high as sandbags does its job. */
const exposed = (a, out) => out.set(a.pos.x, a.pos.y + (a.kind === 'player' ? a.eye * 0.56 : 0.8), a.pos.z);

export class Assault {
  constructor(parent, collision, nests) {
    this.collision = collision;
    this.nests = nests;
    this.rings = pool(parent, new THREE.RingGeometry(0.86, 1, 44).rotateX(-Math.PI / 2), flat(new THREE.Color(3.2, 0.12, 0.05), 0.95), SHELLS);
    this.discs = pool(parent, new THREE.CircleGeometry(1, 32).rotateX(-Math.PI / 2), flat(new THREE.Color(1.6, 0.08, 0.03), 0.42), SHELLS);
    // the lane a nest is about to sweep: a dashed strip a metre of length, along x
    const dashes = new THREE.PlaneGeometry(1, 1, 24, 1).rotateX(-Math.PI / 2).toNonIndexed();
    const p = dashes.attributes.position, keep = [];
    for (let i = 0; i < p.count; i += 3) {
      const mid = (p.getX(i) + p.getX(i + 1) + p.getX(i + 2)) / 3;
      if (Math.floor((mid + 0.5) * 24) % 2 === 0) for (let k = 0; k < 3; k++) keep.push(p.getX(i + k), p.getY(i + k), p.getZ(i + k));
    }
    dashes.dispose();
    const strip = new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(keep, 3));
    this.strips = pool(parent, strip, flat(new THREE.Color(3.4, 0.55, 0.05), 0.85), LANES);
    // the machines' bolts, drawn together: with this many guns firing they add up
    this.bolts = new THREE.InstancedMesh(new THREE.BufferGeometry(), new THREE.MeshBasicMaterial(), BOLTS);
    this.bolts.visible = false;
    this.bolts.frustumCulled = false;
    this.bolts.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.ownBoltParts = [this.bolts.geometry, this.bolts.material];
    parent.add(this.bolts);

    this.lanes = Array.from({ length: LANES }, () => ({ on: false, nest: null, a: new THREE.Vector3(), b: new THREE.Vector3(), t: 0, shot: 0, taken: new Map() }));
    this.shells = Array.from({ length: SHELLS }, () => ({ on: false, x: 0, y: 0, z: 0, t: 0, fuse: 1 }));
    this.stage = '';
    this.mgT = 0; this.shellT = 0; this.clock = 0;
    this.queued = []; // sweeps of a volley that start a moment after the first
    /** What threatens this screen's player right now: '', 'shell' or 'mg'. */
    this.danger = '';
  }

  /** Nothing coming, as at the start of a match. */
  reset() {
    for (const l of this.lanes) l.on = false;
    for (const s of this.shells) s.on = false;
    this.queued.length = 0;
    this.stage = '';
    this.danger = '';
    for (const mesh of [this.rings, this.discs, this.strips]) {
      for (let i = 0; i < mesh.count; i++) mesh.setMatrixAt(i, _gone);
      mesh.instanceMatrix.needsUpdate = true;
      mesh.visible = false;
    }
  }

  get busy() { return this.lanes.some((l) => l.on) || this.shells.some((s) => s.on); }

  update(game, dt) {
    const hard = game.map.hard;
    const fighting = game.phase === 'wave' || game.phase === 'core';
    const stage = fighting ? `${game.match}:${game.wave}` : '';
    if (stage !== this.stage) {
      // a wave starts, or the fight stops: whatever was on its way is called off
      this.reset();
      this.stage = stage;
      this.clock = 0;
      const opening = game.wave <= 1;
      this.mgT = opening ? hard.mg.first : rand(2.5, 4.5); // still nothing in the first 7 s of wave 1
      this.shellT = opening ? (game.ease?.barrageFirst ?? hard.barrage.first) : game.ease ? rand(...hard.ease.barrageSecond) : rand(5, 8);
    }
    if (!fighting) { this.warn(game, ''); return; }
    this.clock += dt;
    if (!game.mirror) this.schedule(game, dt, Math.min(game.wave, hard.mg.guns.length) - 1);
    let danger = this.updateLanes(game, dt, hard.mg);
    if (this.updateShells(game, dt, hard.barrage)) danger = 'shell';
    this.warn(game, danger);
  }

  warn(game, danger) {
    this.danger = danger;
    game.hud.danger?.(game.player.alive ? danger : '');
  }

  fighters(game) {
    return [game.player, ...game.teammates].filter((f) => f.alive);
  }

  // ---------- timing (host only) ----------

  schedule(game, dt, i) {
    const { mg, barrage } = game.map.hard;
    this.mgT -= dt;
    if (this.mgT <= 0 && i >= 0) {
      this.mgT = mg.every[i] * rand(0.85, 1.15);
      this.volley(game, mg.guns[i]);
    }
    for (let k = this.queued.length - 1; k >= 0; k--) {
      const q = this.queued[k];
      q.wait -= dt;
      if (q.wait <= 0) { this.queued.splice(k, 1); this.aimAt(game, q.who, q.used); }
    }
    this.shellT -= dt;
    if (this.shellT <= 0 && i >= 0) {
      this.shellT = barrage.every[i] * (game.ease?.barrageEvery ?? 1) * rand(0.85, 1.15);
      this.salvo(game, barrage.shells[i]);
    }
  }

  /** Several nests, each on someone else where there are enough to go round, humans first. */
  volley(game, guns) {
    const all = this.fighters(game);
    if (!all.length) return;
    const order = all.map((f) => ({ f, k: Math.random() + (f.kind === 'player' ? 0 : 0.75) })).sort((a, b) => a.k - b.k);
    const used = new Set();
    for (let n = 0; n < guns; n++) {
      const who = order[n % order.length].f;
      if (n === 0) this.aimAt(game, who, used);
      else this.queued.push({ wait: n * 0.75, who, used });
    }
  }

  /** The nests that can bear on `who`, preferring those with a clear view; picks one and sweeps. */
  aimAt(game, who, used) {
    if (!who.alive) return;
    const low = exposed(who, _body);
    const clear = [], near = [];
    for (let i = 0; i < this.nests.length; i++) {
      const n = this.nests[i];
      if (used.has(i)) continue;
      const d = Math.hypot(n.x - who.pos.x, n.z - who.pos.z);
      // from ahead or abreast, never from behind the push
      if (d < NEAR || d > FAR || n.z > who.pos.z + 22) continue;
      near.push(i);
      if (this.collision.visible(this.muzzle(n, low, _from), low)) clear.push(i);
    }
    const from = clear.length ? clear : near;
    if (!from.length) return;
    const index = pick(from), nest = this.nests[index];
    used.add(index);
    // the lane runs across the line of fire, through where the target is heading
    const lead = rand(0.2, 1.1);
    const x = who.pos.x + who.vel.x * lead, z = who.pos.z + who.vel.z * lead;
    const dx = x - nest.x, dz = z - nest.z, d = Math.hypot(dx, dz) || 1;
    const half = (game.map.hard.mg.width / 2) * (Math.random() < 0.5 ? -1 : 1);
    const px = (-dz / d) * half, pz = (dx / d) * half;
    const a = _aim.set(x + px, 0, z + pz), b = _end.set(x - px, 0, z - pz);
    for (const p of [a, b]) { p.x = clamp(p.x, BOUNDS.minX, BOUNDS.maxX); p.z = clamp(p.z, BOUNDS.minZ, BOUNDS.maxZ); }
    this.sweep(game, index, a, b);
    game.emit('mg', index, a, b);
  }

  salvo(game, count) {
    const { fuse, radius } = game.map.hard.barrage;
    const all = this.fighters(game);
    if (!all.length) return;
    const order = all.map((f) => ({ f, k: Math.random() + (f.kind === 'player' ? 0 : 0.75) })).sort((a, b) => a.k - b.k);
    // two blasts never close enough to leave someone between them without a way out
    const apart = radius * 2 + 1.2, placed = [];
    for (let n = 0; n < count; n++) {
      for (let tries = 0; tries < 10; tries++) {
        const aimed = n < order.length;
        const f = aimed ? order[n].f : pick(all);
        const turn = rand(TAU), off = aimed ? rand(0, 2.6) : rand(apart, 18);
        const lead = aimed ? rand(0.3, 1.1) : 0;
        const x = clamp(f.pos.x + f.vel.x * lead + Math.cos(turn) * off, BOUNDS.minX + 1, BOUNDS.maxX - 1);
        const z = clamp(f.pos.z + f.vel.z * lead + Math.sin(turn) * off, BOUNDS.minZ + 1, 39);
        if (placed.some((p) => Math.hypot(p[0] - x, p[1] - z) < apart)) continue;
        // never back on the landing while the first wave is still coming ashore
        const start = game.map.start;
        if (game.wave === 1 && this.clock < 30 && start && Math.hypot(x - start.x, z - start.z) < 12) continue;
        placed.push([x, z]);
        const time = fuse + placed.length * 0.22 - 0.22;
        this.shell(game, x, z, time);
        game.emit('shell', _at.set(x, 0, z), time);
        break;
      }
    }
  }

  // ---------- what is coming (host and guests) ----------

  /** The point just outside nest `n`'s own concrete, towards `at`. */
  muzzle(n, at, out) {
    out.set(n.x, n.y, n.z);
    _dir.subVectors(at, out).normalize();
    return out.addScaledVector(_dir, 2.4);
  }

  sweep(game, index, a, b) {
    const nest = this.nests[index], l = this.lanes.find((q) => !q.on);
    if (!nest || !l) return;
    l.on = true; l.nest = nest; l.t = 0; l.shot = 0;
    l.taken.clear();
    l.a.copy(a); l.b.copy(b);
    game.audio.play('mgwarn', l.a, 0.8);
  }

  shell(game, x, z, fuse) {
    const s = this.shells.find((q) => !q.on);
    if (!s) return;
    s.on = true; s.x = x; s.z = z; s.t = 0; s.fuse = fuse;
    s.y = this.collision.floorAt(x, z, 0.1, 0.1);
    game.audio.play('whistle', _at.set(x, 1, z), 1);
  }

  updateLanes(game, dt, mg) {
    const { fx } = game, p = game.player;
    let danger = '', any = false;
    for (let i = 0; i < LANES; i++) {
      const l = this.lanes[i];
      if (!l.on) { this.strips.setMatrixAt(i, _gone); continue; }
      l.t += dt;
      if (l.t >= mg.warn + mg.sweep) { l.on = false; this.strips.setMatrixAt(i, _gone); this.strips.instanceMatrix.needsUpdate = true; continue; }
      any = true;
      const dx = l.b.x - l.a.x, dz = l.b.z - l.a.z, length = Math.hypot(dx, dz) || 1;
      const pulse = 0.5 + 0.5 * Math.sin(l.t * 22);
      const thick = l.t < mg.warn ? 0.28 + pulse * 0.3 : 0.16;
      place(this.strips, i, (l.a.x + l.b.x) / 2, 0.075 + i * 0.003, (l.a.z + l.b.z) / 2, -Math.atan2(dz, dx), length, thick);
      const n = l.nest;
      // the muzzle glares from the moment it is laid on, and flickers while it fires
      fx.glow.emit({ x: n.x, y: n.y, z: n.z, life: 0.05, s0: l.t < mg.warn ? 1.2 + pulse * 2.2 + l.t : rand(2, 3.4), s1: 1, fadeIn: 0.01, r: 6, g: l.t < mg.warn ? 0.8 : 2.6, b: 0.4 });
      // how far the player stands from the lane
      const k = clamp(((p.pos.x - l.a.x) * dx + (p.pos.z - l.a.z) * dz) / (length * length), 0, 1);
      if (Math.hypot(p.pos.x - l.a.x - dx * k, p.pos.z - l.a.z - dz * k) < 2.6) danger = 'mg';
      if (l.t < mg.warn) {
        // a thin sighting beam walking nowhere yet: from the slit to where the sweep begins
        if (Math.random() < dt * 24) fx.tracer(_from.set(n.x, n.y, n.z), _aim.set(l.a.x, 0.5, l.a.z), 0xff2a10, 0.012, 0.07);
        continue;
      }
      l.shot -= dt;
      while (l.shot <= 0) {
        l.shot += mg.gap;
        this.round(game, l, mg, clamp((l.t - mg.warn) / mg.sweep, 0, 1));
      }
    }
    this.strips.visible = any;
    if (any) this.strips.instanceMatrix.needsUpdate = true;
    return danger;
  }

  /** One round of a sweep, `k` of the way along its lane. */
  round(game, l, mg, k) {
    const { fx, audio } = game, n = l.nest;
    const x = l.a.x + (l.b.x - l.a.x) * k + rand(-0.55, 0.55), z = l.a.z + (l.b.z - l.a.z) * k + rand(-0.55, 0.55);
    this.muzzle(n, _aim.set(x, 0.55, z), _from);
    _dir.set(x, 0.55, z).sub(_from).normalize();
    const hit = this.collision.raycast(_from, _dir, 130);
    if (hit) _end.copy(hit.point); else _end.copy(_from).addScaledVector(_dir, 110);
    fx.tracer(_at.set(n.x, n.y, n.z), _end, 0xff6a1c, 0.045, 0.13);
    if (hit && Math.random() < 0.75) {
      fx.sparks(_end, hit.normal, [5, 2.2, 0.6], 4, 4, 0.07);
      fx.smoke.emit({ x: _end.x, y: _end.y + 0.1, z: _end.z, vx: rand(-0.5, 0.5), vy: rand(1.2, 3.2), vz: rand(-0.5, 0.5), grav: 6, drag: 1.6, life: rand(0.5, 1), s0: 0.22, s1: 1.1, a: 0.85, r: 0.52, g: 0.44, b: 0.32 });
    }
    if (Math.random() < 0.3) audio.play('mg', n, 0.5);
    const p = game.player;
    if (Math.hypot(p.pos.x - x, p.pos.z - z) < 4) game.quake(_end, 0.32, 8);
    if (game.mirror) return;
    for (const a of this.fighters(game)) {
      if (Math.hypot(a.pos.x - x, a.pos.z - z) > (game.ease?.mgHit ?? 1.25)) continue;
      const taken = l.taken.get(a) || 0;
      if (taken >= mg.most) continue;
      exposed(a, _body);
      // behind a hedgehog, a sandbag wall or the seawall, the round stops there
      if (!this.collision.visible(this.muzzle(n, _body, _eye), _body)) continue;
      const damage = Math.min(mg.most - taken, mg.damage * (game.ease?.mgDamage ?? 1) * rand(0.8, 1.15));
      l.taken.set(a, taken + damage);
      if (a.kind === 'player') game.hurtPlayer(damage, _at.set(n.x, n.y, n.z), a, true);
      else a.damage(game, damage);
      fx.sparks(_body, _up, [5, 2, 0.4], 8, 4, 0.08);
    }
  }

  updateShells(game, dt, barrage) {
    const { fx } = game, p = game.player;
    let danger = false, any = false;
    for (let i = 0; i < SHELLS; i++) {
      const s = this.shells[i];
      if (!s.on) { this.rings.setMatrixAt(i, _gone); this.discs.setMatrixAt(i, _gone); continue; }
      s.t += dt;
      any = true;
      if (s.t >= s.fuse) { s.on = false; this.rings.setMatrixAt(i, _gone); this.discs.setMatrixAt(i, _gone); this.impact(game, s, barrage); continue; }
      const k = s.t / s.fuse, R = barrage.radius;
      const beat = 1 + 0.09 * Math.sin(s.t * (14 + k * 30));
      place(this.rings, i, s.x, s.y + 0.1 + i * 0.002, s.z, 0, R * beat, R * beat);
      place(this.discs, i, s.x, s.y + 0.085 + i * 0.002, s.z, 0, R * k, R * k);
      // the shell itself, coming down in the last third of its fuse
      if (k > 0.62) {
        const h = ((1 - k) / 0.38) * 30;
        fx.tracer(_from.set(s.x + h * 0.12, s.y + h + 4, s.z - h * 0.2), _aim.set(s.x + h * 0.1, s.y + h, s.z - h * 0.17), 0xffa040, 0.09, 0.05);
      }
      if (Math.hypot(p.pos.x - s.x, p.pos.z - s.z) < R + 0.7) danger = true;
    }
    this.rings.visible = this.discs.visible = any;
    if (any) this.rings.instanceMatrix.needsUpdate = this.discs.instanceMatrix.needsUpdate = true;
    return danger;
  }

  impact(game, s, barrage) {
    const { fx, audio } = game;
    game.world.battle.blast(s.x, s.z, fx, audio, 1.75, true);
    _at.set(s.x, s.y + 0.9, s.z);
    fx.explosion(_at, 1.25);
    game.quake(_at, 1, 24);
    if (game.mirror) return;
    _eye.set(s.x, s.y + 1.3, s.z);
    for (const a of this.fighters(game)) {
      const d = Math.hypot(a.pos.x - s.x, a.pos.z - s.z);
      if (d >= barrage.radius || !this.collision.visible(_eye, a.center(_body))) continue;
      const damage = barrage.damage + (barrage.edge - barrage.damage) * (d / barrage.radius);
      if (a.kind === 'player') game.hurtPlayer(damage, _at.set(s.x, s.y, s.z), a, true);
      else a.damage(game, damage);
    }
  }

  /** Once a frame after the match has moved: draws the plain bolts in one call. */
  syncBolts(game) {
    const mesh = this.bolts;
    if (mesh.geometry !== game.boltGeo) {
      mesh.geometry = game.boltGeo;
      mesh.material = game.boltMat;
    }
    let n = 0;
    for (const b of game.bolts) {
      if (b.beam || n >= BOLTS) continue;
      b.mesh.visible = false;
      b.mesh.updateMatrix();
      mesh.setMatrixAt(n++, b.mesh.matrix);
    }
    mesh.count = n;
    mesh.visible = n > 0;
    if (n) mesh.instanceMatrix.needsUpdate = true;
  }

  /** Before the world is thrown away: the bolts' shape belongs to the game, which keeps it. */
  release() {
    [this.bolts.geometry, this.bolts.material] = this.ownBoltParts;
    this.bolts.dispose();
  }
}
