// Guest side: turns the local Game into a mirror of the host's. Nothing here decides
// anything: machines, teammates, pickups and the match come from snapshots (drawn a moment
// in the past and interpolated), effects and sounds from events. Only this player's own
// movement, look and rifle are predicted, so they feel instant, and then eased back onto
// the host's version.
import * as THREE from 'three';
import { Teammate } from '../entities/teammate.js';
import { animateCoin } from '../entities/coinModel.js';
import { Enemy } from '../entities/enemy.js';
import { idleCommand } from '../core/input.js';
import { animateQubit } from '../entities/quantum.js';
import { CYAN } from '../render/quantumTextures.js';
import { angleDamp, damp, rand } from '../core/utils.js';
import { poseHuman } from './remotePlayer.js';
import { musicLevel } from '../game/waves.js';

const DELAY = 0.1;      // how far behind the newest snapshot others are drawn (s)
const SNAP = 2.5;       // errors in our own position larger than this jump straight there (m)
const SEND = 1 / 30;    // command rate
const NEW_ENEMIES_PER_SEC = 40, NEW_PICKUPS_PER_SEC = 60;
const HOST_DEF = { name: 'HOST', accent: 0xf2f2f2, tracer: 0xffc266, slot: [0, 0] };

const vec = (a) => new THREE.Vector3(a[0], a[1], a[2]);
const lerp = (a, b, k) => a + (b - a) * k;
const lerpAngle = (a, b, k) => a + Math.atan2(Math.sin(b - a), Math.cos(b - a)) * k;

export class Mirror {
  /** `slot` is the teammate place this guest has taken. */
  constructor(game, slot, name) {
    this.g = game;
    this.slot = slot;
    this.ai = game.teammates;
    this.names = this.ai.map((t) => t.name);
    this.hostCoin = new Teammate(game.scene, game.M, HOST_DEF);
    this.hostCoin.human = true;
    this.others = [this.hostCoin, ...this.ai.filter((_, i) => i !== slot)];
    this.own = this.ai[slot];
    this.playerName = game.player.name;
    game.player.name = name;
    this.match = null;
    this.snaps = [];
    this.pending = []; // world events waiting for the time they happened to be drawn
    this.enemies = new Map();
    this.pickups = new Map();
    this.dead = new Set();
    this.budget = { t: 0, e: 0, p: 0 };
    this.seq = 0; this.sendT = 0; this.clock = 0;
    this.history = []; // where we predicted ourselves to be
    this.sent = new Map();
    this.edges = { jump: false, reload: false, firePressed: false, crouchPressed: false };
    this.renderT = 0;
    this.me = null;
    this.endShown = false;
    game.mirror = this;
  }

  /** Puts the local Game back the way it was. */
  dispose() {
    const g = this.g;
    g.mirror = null;
    g.teammates = this.ai;
    g.player.name = this.playerName;
    this.ai.forEach((t, i) => {
      t.name = this.names[i]; t.human = false; t.maxHp = 150;
      t.model.root.visible = true; t.model.root.scale.setScalar(1.02); t.model.root.rotation.set(0, Math.PI, 0);
    });
    g.scene.remove(this.hostCoin.model.root);
    g.reset();
    g.audio.hold(false);
  }

  /** A new match on the host (or the first we've seen). */
  begin(s) {
    const g = this.g;
    g.reset();
    g.teammates = this.others;
    this.own.model.root.visible = false;
    this.match = s.m;
    this.snaps = []; this.pending = []; this.history = []; this.sent.clear();
    this.enemies.clear(); this.pickups.clear(); this.dead.clear();
    this.renderT = s.tm;
    this.respawns = null;
    this.phase = null;
    this.endShown = false;
    g.music.setIntensity(1, { calm: true });
    if (s.ph === 'wave') g.music.waveStart(musicLevel(s.w));
    else if (s.ph === 'core') g.music.core();
  }

  /** A checked snapshot with its checked events. */
  receive(s, events) {
    const g = this.g;
    if (s.st === 'title') return;
    if (s.m !== this.match) this.begin(s);
    const last = this.snaps[this.snaps.length - 1];
    if (last && s.tm < last.tm) return;
    s.byId = new Map(s.E.map((e) => [e.id, e]));
    this.snaps.push(s);
    while (this.snaps.length > 30) this.snaps.shift();

    // the match itself is taken as it stands
    g.wave = s.w; g.phase = s.ph; g.timer = s.tr; g.queue.length = s.q;
    g.kills = s.k; g.score = s.sc; g.headshots = s.hd; g.decrypt = s.dc; g.reached = s.re;
    if (g.core.alive && s.co[0] <= 0) g.core.destroy();
    g.core.hp = s.co[0]; g.core.shielded = !!s.co[1];
    g.hud.objective(s.ob);
    this.reconcile(s.me);

    for (const e of events) {
      if (['dmg', 'mark', 'popup', 'hurt', 'snd', 'kill', 'banner', 'toast'].includes(e[0])) this.apply(e);
      else if (this.pending.length < 600) this.pending.push([s.tm, e]);
    }
  }

  /** Our own state from the host: health and the like as given, position eased into place. */
  reconcile(me) {
    const g = this.g, p = g.player;
    const hostPos = new THREE.Vector3(me.x, me.y, me.z);
    const wasAlive = p.alive;
    p.hp = me.hp; p.downT = me.downT;
    p.tally = { kills: me.kills, waves: me.waves };
    if (!wasAlive && p.alive) { p.deadT = 0; p.reloadT = 0; }
    if (Math.abs(me.overT - p.overT) > 0.5 || (me.overT === 0 && p.overT > 0.5)) p.overT = me.overT;
    // the rifle is predicted; the host's counts take over once things are quiet
    if (!me.reloading && !p.reloading && p.sinceShot > 0.6) { p.ammo = me.ammo; p.reserve = me.reserve; }
    else if (me.reserve > p.reserve + 30) p.reserve = me.reserve;

    if (this.respawns !== me.respawns || !p.alive) {
      this.respawns = me.respawns;
      p.pos.copy(hostPos); p.vel.set(0, 0, 0); p.vy = 0;
      this.history = [];
      return;
    }
    // compare with where we thought we were when the host's version was made
    const sentAt = this.sent.get(me.seq);
    if (sentAt === undefined || !this.history.length) return;
    const when = sentAt + me.age;
    let then = this.history[0];
    for (const h of this.history) { if (h.t > when) break; then = h; }
    const error = hostPos.sub(then.pos);
    const size = error.length();
    if (size < 0.05) return;
    if (size < SNAP) error.multiplyScalar(0.15);
    p.pos.add(error);
    for (const h of this.history) h.pos.add(error);
  }

  /** One frame on the guest, in place of Game.update. Returns the command packet to send, if due. */
  update(dt, cmd, pack) {
    const g = this.g, p = g.player;
    if (!this.snaps.length) return null;
    this.clock += dt;
    g.time += dt;
    const newest = this.snaps[this.snaps.length - 1];

    // draw others a little in the past, gently keeping pace with the host's clock
    const target = newest.tm - DELAY;
    this.renderT += dt;
    if (Math.abs(target - this.renderT) > 0.5) this.renderT = target;
    else this.renderT += (target - this.renderT) * Math.min(1, dt * 2);
    this.renderT = Math.min(this.renderT, newest.tm);

    const playing = newest.st === 'playing';
    const input = p.alive && playing ? cmd : idleCommand();
    const wasSliding = p.slideT > 0;
    if (p.alive) p.update(g, input, dt);
    else p.sinceHit += dt;
    g.world.collision.resolve(p.pos, p.radius);
    p.applyCamera(g.camera, g.time, dt);
    g.viewmodel.update(dt, p, p.alive ? input : null, g.time);
    this.history.push({ t: this.clock, pos: p.pos.clone() });
    while (this.history.length && this.history[0].t < this.clock - 2.5) this.history.shift();

    this.edges.jump ||= !!input.jump;
    this.edges.reload ||= !!input.reload;
    this.edges.firePressed ||= !!input.firePressed;
    this.edges.crouchPressed ||= wasSliding !== p.slideT > 0 && (!wasSliding || input.crouchPressed || input.crouchToggle);

    this.draw(dt);

    const wins = g.phase === 'victory';
    if (wins && Math.random() < dt * 7) {
      const at = g.core.aimPoint.clone().add(new THREE.Vector3(rand(-4, 4), rand(-3, 4), rand(-4, 4)));
      g.fx.explosion(at, rand(0.8, 1.8));
      g.audio.play('explosion', at, 0.8);
    }
    if (g.phase === 'intermission' && playing) g.music.countdown(musicLevel(g.wave + 1), g.timer);
    g.marker.update(g.phase === 'intermission' && g.wave > 0 ? g.area : null, p, g.time);
    g.corpses = g.corpses.filter((c) => c.update(g, dt));
    g.ghosts = g.ghosts.filter((a) => a.update(dt, g.time));
    g.updateBolts(dt);
    g.world.assault?.update(g, dt);
    g.muzzleT = Math.max(0, (g.muzzleT || 0) - dt);
    g.muzzleLight.intensity = g.muzzleT > 0 ? 30 : 0;

    this.sendT -= dt;
    if (this.sendT > 0) return null;
    this.sendT = Math.max(0, this.sendT + SEND);
    const n = ++this.seq;
    this.sent.set(n, this.clock);
    this.sent.delete(n - 120);
    const sliding = p.slideT > 0;
    const effective = {
      forward: input.forward, strafe: input.strafe, fire: input.fire, ads: input.ads,
      // toggles are resolved here, so the host only needs to know the stance
      sprint: p.alive && (input.sprint || p.sprintLock), crouch: !sliding && p.crouching,
    };
    const packet = pack(n, effective, this.edges, p.aimYaw, p.aimPitch, this.renderT);
    for (const k of Object.keys(this.edges)) this.edges[k] = false;
    return packet;
  }

  /** Everything that isn't us, as of renderT. */
  draw(dt) {
    const g = this.g, t = this.renderT;
    while (this.pending.length && this.pending[0][0] <= t) this.apply(this.pending.shift()[1]);
    let i = 0;
    while (i + 1 < this.snaps.length && this.snaps[i + 1].tm <= t) i++;
    const a = this.snaps[i], b = this.snaps[i + 1] || a;
    if (i > 2) this.snaps.splice(0, i - 2);
    const k = b.tm > a.tm ? Math.min(1, Math.max(0, (t - a.tm) / (b.tm - a.tm))) : 0;

    const place = (actor, from, to) => {
      const jump = Math.hypot(to.x - from.x, to.z - from.z) > 4; // teleports and revives aren't smoothed
      const x = jump ? from.x : lerp(from.x, to.x, k), y = jump ? from.y : lerp(from.y, to.y, k), z = jump ? from.z : lerp(from.z, to.z, k);
      if (dt > 0 && Math.hypot(x - actor.pos.x, z - actor.pos.z) < 2) actor.vel.set((x - actor.pos.x) / dt, 0, (z - actor.pos.z) / dt);
      else actor.vel.set(0, 0, 0);
      actor.pos.set(x, y, z);
      return lerpAngle(from.yaw, to.yaw, k);
    };

    // the host, then the other two slots
    const rows = [[this.hostCoin, a.H, b.H], ...this.ai.map((c, n) => [c, a.T[n], b.T[n]]).filter(([c]) => c !== this.own)];
    for (const [c, from, to] of rows) {
      const yaw = place(c, from, to);
      const isHost = c === this.hostCoin, human = isHost || from.human;
      c.human = human;
      c.name = from.name;
      c.maxHp = human ? 100 : 150;
      c.hp = from.hp; c.downT = from.downT;
      c.model.root.visible = true;
      if (human) {
        c.yaw = yaw; c.crouching = !!(from.flags & 1); c.sliding = !!(from.flags & 2);
        poseHuman(c, dt, g.time);
      } else {
        c.yaw = yaw;
        const hs = Math.hypot(c.vel.x, c.vel.z);
        c.fall = damp(c.fall, c.alive ? 0 : 1, 7, dt);
        c.amount = damp(c.amount, c.alive ? Math.min(1, hs / 3.5) : 0, 8, dt);
        c.phase += dt * (3 + hs * 2) * (hs > 0.2 ? 1 : 0);
        c.model.root.position.set(c.pos.x, c.pos.y + c.fall * 0.2, c.pos.z);
        c.model.root.rotation.set(-c.fall * 1.5, c.yaw, 0, 'YXZ');
        c.model.root.scale.setScalar(1.02);
        poseCoin(c, g.time);
      }
    }

    const now = performance.now();
    if (now - this.budget.t > 1000) this.budget = { t: now, e: 0, p: 0 };
    const seen = new Set();
    for (const row of a.E) {
      if (this.dead.has(row.id)) continue;
      let e = this.enemies.get(row.id);
      if (e && e.kind !== row.type) { g.scene.remove(e.model.root); this.enemies.delete(row.id); e = null; }
      if (!e) {
        if (this.budget.e >= NEW_ENEMIES_PER_SEC) continue;
        this.budget.e++;
        e = this.spawn(row);
      }
      seen.add(row.id);
      const next = b.byId.get(row.id) || row;
      const yaw = place(e, row, next);
      e.yaw = yaw; e.hp = row.hp; e.maxHp = row.maxHp; e.spawnT = row.spawnT > 0 ? Math.max(0, row.spawnT - (t - a.tm)) : 0;
      const hs = Math.hypot(e.vel.x, e.vel.z);
      e.amount = damp(e.amount, Math.min(1, hs / 2.5), 8, dt);
      e.phase += hs * dt * (3 / e.T.scale);
      e.flinch = damp(e.flinch, 0, 8, dt);
      e.headSnap = damp(e.headSnap, 0, 9, dt);
      e.pingT = Math.max(0, e.pingT - dt);
      e.phaseT = Infinity; // only the host jumps drones
      if (e.spawnT <= 0) e.quantum(g, dt);
      e.sync(g.time);
    }
    for (const [id, e] of this.enemies) if (!seen.has(id)) { g.scene.remove(e.model.root); this.enemies.delete(id); }
    g.enemies = [...this.enemies.values()];

    this.drawPickups(dt, this.snaps[this.snaps.length - 1]);
  }

  spawn(row) {
    const g = this.g;
    const e = new Enemy(g.scene, g.M, row.type, new THREE.Vector3(row.x, row.y, row.z), 1, { hard: g.map.hard, armored: row.armored, field: g.map.id === 'beach' });
    g.world.robots?.add(e.model);
    e.hp = row.hp; e.maxHp = row.maxHp; e.spawnT = row.spawnT; e.yaw = row.yaw;
    this.enemies.set(row.id, e);
    if (row.spawnT > 0.3) {
      const c = e.center();
      g.fx.flash(c, [3, 0.2, 0.12], 0.45, 0.18);
      g.fx.sparks(c, { x: 0, y: 1, z: 0 }, [5, 0.5, 0.3], 16, 5, 0.09);
      g.audio.play('spawn', e.pos, 0.5);
    }
    return e;
  }

  drawPickups(dt, s) {
    const g = this.g, p = g.player, seen = new Set();
    let lit = null;
    for (const row of s.P) {
      let k = this.pickups.get(row.id);
      if (!k) {
        if (this.budget.p >= NEW_PICKUPS_PER_SEC) continue;
        this.budget.p++;
        const at = new THREE.Vector3(row.x, row.y, row.z);
        k = row.qubit ? g.dropQubit(at, row.life) : g.dropAmmo(at, row.life);
        if (row.crate) { k.mesh.scale.setScalar(1.35); k.mesh.add(g.crateTag.create()); }
        this.pickups.set(row.id, k);
      }
      seen.add(row.id);
      k.life = row.life;
      if (k.type === 'qubit') {
        animateQubit(k.q, g.time + k.mesh.position.x, 0.85);
        k.mesh.visible = k.life > 5 || Math.sin(k.life * 18) > -0.4;
        const reach = k.mesh.position.distanceTo(p.pos);
        if (!lit || reach < lit.reach) lit = { k, reach };
      } else {
        k.mesh.rotation.y += dt * 2;
        k.mesh.position.y = 0.5 + Math.sin(g.time * 3 + k.life) * 0.1;
      }
    }
    for (const [id, k] of this.pickups) if (!seen.has(id)) { g.scene.remove(k.mesh); this.pickups.delete(id); }
    g.pickups = [...this.pickups.values()];
    g.lightQubit(lit?.k);
  }

  apply([name, ...a]) {
    const g = this.g, p = g.player;
    const enemy = (id) => this.enemies.get(id);
    switch (name) {
      case 'shot': {
        const [who, end, charged, normal] = a;
        if (who === this.slot + 1 || !end) return; // our own was drawn when we fired
        const from = who === 0 ? this.hostCoin : this.ai[who - 1];
        const to = vec(end), start = from.pos.clone().setY(from.pos.y + 1.05);
        start.addScaledVector(to.clone().sub(start).normalize(), 0.9);
        g.shotEffects(from, start, to, charged);
        if (normal) g.fx.impact({ point: to, normal: vec(normal) });
        return;
      }
      case 'ai': {
        const [slot, muzzle, end, color, normal] = a;
        const from = vec(muzzle), to = vec(end);
        if (normal) g.fx.impact({ point: to, normal: vec(normal) });
        g.fx.tracer(from, to, color, 0.014);
        g.fx.flash(from, [4, 2.2, 0.6], 0.42, 0.06);
        g.audio.play('rifle_far', this.ai[slot].pos, 0.35);
        return;
      }
      case 'react': {
        const [id, point, dir, head] = a, e = enemy(id);
        if (e) { e.react(g, vec(point), vec(dir), head); g.audio.play('clank', e.pos, 0.55); }
        return;
      }
      case 'die': {
        const [id, dir, head] = a, e = enemy(id);
        this.dead.add(id);
        if (!e) return;
        this.enemies.delete(id);
        g.enemies = [...this.enemies.values()];
        e.hp = 0;
        if (g.corpses.length < 40) e.die(g, vec(dir), head);
        else g.scene.remove(e.model.root);
        return;
      }
      case 'bolt': {
        const [at, dir, speed, beam] = a;
        if (g.bolts.length < 120) g.spawnBolt(vec(at), vec(dir).normalize(), speed, 0, { kind: beam ? 'phase' : 'grunt', pos: vec(at) });
        return;
      }
      case 'jump': {
        const e = enemy(a[0]);
        if (e && g.ghosts.length < 20) { e.phaseJump(g, vec(a[1])); for (const s of this.snaps) { const row = s.byId.get(a[0]); if (row && s.tm < this.renderT) Object.assign(row, { x: a[1][0], y: a[1][1], z: a[1][2] }); } }
        return;
      }
      case 'core': {
        const point = vec(a[0]);
        g.core.hitFlash = 1;
        g.fx.sparks(point, point.clone().sub(g.core.aimPoint).normalize(), [5, 1.2, 0.4], 7, 7, 0.1);
        return;
      }
      case 'shield': {
        const point = vec(a[0]);
        g.core.shieldFlash = 1;
        g.fx.sparks(point, vec(a[1]).negate(), [0.6, 1.8, 5], 8, 4, 0.08);
        g.audio.play('shield', point, 0.8);
        return;
      }
      case 'revive': g.fx.flash(vec(a[0]), [3, 1.7, 0.3], 2.4, 0.4); return;
      case 'qget': g.fx.glitch(vec(a[0]), 0.7, 16); g.fx.sparks(vec(a[0]), { x: 0, y: 1, z: 0 }, CYAN, 8, 4, 0.08); return;
      case 'kill': {
        const [who, killer, victim, head] = a, mine = who === this.slot + 1;
        g.hud.kill(mine ? 'You' : killer, victim, { head, ally: !mine });
        return;
      }
      case 'banner': g.hud.banner(a[0], a[1]); return;
      case 'toast': g.hud.toast(a[0], a[1], a[2]); return;
      case 'wave': g.music.waveStart(musicLevel(a[0])); g.audio.play('wave'); return;
      case 'stage': {
        const stage = a[0];
        if (stage === 'break') g.music.intermission();
        else if (stage === 'core') { g.music.core(); g.audio.play('wave'); g.audio.play('explosion', g.core.pos, 1); }
        else if (stage === 'victory') { g.music.win(); g.fx.explosion(g.core.aimPoint, 4); g.audio.play('explosion', null, 1.2); }
        else if (stage === 'defeat') { g.audio.play('lose'); g.music.lose('death'); }
        else if (stage === 'cracked') { g.core.shieldFlash = 1; g.fx.glitch(g.core.aimPoint, 5, 140); g.music.lose('cracked'); g.audio.play('lose'); g.audio.play('glitch', null, 1.2); }
        return;
      }
      case 'dmg': g.hud.damageNumber(vec(a[0]), a[1], a[2]); return;
      case 'mark': g.hud.hitmarker(a[0], a[1]); g.rumble(a[0] ? 0.5 : 0.2, a[1] ? 0.8 : 0.4, a[0] ? 160 : 80); return;
      case 'popup': g.hud.popup(a[0], a[1], a[2]); return;
      case 'hurt':
        g.hud.hurt(vec(a[0]), a[1]); g.rumble(0.7, 0.4, 180); p.shake = Math.min(1, p.shake + (a[1] ? 0.7 : 0.45));
        if (a[1]) p.quake = Math.max(p.quake, 0.45);
        return;
      case 'mg': g.world.assault?.sweep(g, a[0], vec(a[1]), vec(a[2])); return;
      case 'shell': g.world.assault?.shell(g, a[0][0], a[0][2], a[1]); return;
      case 'snd': g.audio.play(a[0], a[1] ? vec(a[1]) : null, a[2]); return;
    }
  }
}

function poseCoin(c, time) { animateCoin(c.model, c.phase, c.amount, c.alive ? time + c.id : 0); }
