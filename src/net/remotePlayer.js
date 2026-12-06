// Host side: an online guest's coin. It is a Player (same movement, weapon, regen and
// revive rules as the host) sitting in a teammate slot, driven by the guest's commands and
// wearing that slot's coin model.
import { Player } from '../entities/player.js';
import { SQUAD } from '../entities/teammate.js';
import { animateCoin } from '../entities/coinModel.js';
import { idleCommand } from '../core/input.js';
import { damp } from '../core/utils.js';
import { wire } from './netstate.js';

const silent = { play() {} };
const mute = { toast() {} };

/** Animates a human's coin from the outside. `a.yaw` is the camera yaw: the coin faces the other way. */
export function poseHuman(a, dt, time) {
  const M = a.model;
  const hs = a.alive ? Math.hypot(a.vel.x, a.vel.z) : 0;
  a.fall = damp(a.fall || 0, a.alive ? 0 : 1, 7, dt);
  a.walk = damp(a.walk || 0, Math.min(1, hs / 3.5), 8, dt);
  a.step = (a.step || 0) + dt * (3 + hs * 2) * (hs > 0.2 ? 1 : 0);
  a.low = damp(a.low || 0, a.sliding ? 0.38 : a.crouching ? 0.28 : 0, 12, dt);
  M.root.visible = true;
  M.root.position.set(a.pos.x, a.pos.y + a.fall * 0.2, a.pos.z);
  M.root.rotation.set(-a.fall * 1.5, a.yaw + Math.PI, 0, 'YXZ');
  M.root.scale.set(1.02, 1.02 * (1 - a.low), 1.02);
  animateCoin(M, a.step, a.walk, a.alive ? time + a.id : 0);
}

export class RemotePlayer extends Player {
  constructor(game, slot, name, ai) {
    super();
    this.slot = slot;
    this.ai = ai; // the teammate whose place this is; it comes back if the guest leaves
    this.def = SQUAD[slot];
    this.model = ai.model;
    this.name = name;
    this.human = true;
    this.input = null;
    this.edges = { jump: false, reload: false, firePressed: false, crouchPressed: false };
    this.heardAt = 0; this.seq = 0;
    this.respawns = 0; // lets the guest tell a teleport from drift
    this.out = []; // feedback events for this guest only
    const send = (...e) => { if (this.out.length < 60) this.out.push(wire(e)); };
    this.feed = {
      hud: {
        damageNumber: (point, amount, head) => send('dmg', point, amount, head),
        hitmarker: (kill, head) => send('mark', kill, head),
        popup: (points, label = '', cls = '') => send('popup', points, label, cls),
        hurt: (from, heavy = false) => send('hurt', from, heavy),
      },
      audio: { play: (sound, pos = null, vol = 1) => send('snd', sound, pos, vol) },
    };
    // Player's own update, seen through a view of the game where its sounds and chatter are
    // silent (the guest's browser predicts and plays those itself) and its shots are its own
    this.view = Object.create(game, {
      audio: { value: silent },
      hud: { value: mute },
      aimFriction: { value: () => 1 },
      playerShot: { value: (origin, dir) => game.playerShot(origin, dir, this) },
    });
  }

  /** Called by Player's constructor with nothing, and by Game.reset() with the host's position. */
  reset(near) {
    super.reset();
    this.fall = 0;
    if (!near) return;
    const [sx, sz] = this.def.slot;
    this.pos.set(near.x + sx, 0, near.z - sz);
    this.respawns++;
    if (this.edges) for (const k of Object.keys(this.edges)) this.edges[k] = false;
  }

  get sliding() { return this.slideT > 0; }

  /** A command that passed the host's checks (see netstate.js cleanInput). */
  receive(m, now) {
    this.input = m;
    this.seq = m.n;
    this.heardAt = now;
    for (const k of Object.keys(this.edges)) this.edges[k] ||= m.edges[k];
  }

  command(now) {
    const cmd = idleCommand(), m = this.input;
    if (!m || now - this.heardAt > 600) return cmd; // silent guest: stand still
    Object.assign(cmd, { forward: m.f, strafe: m.s, sprint: m.sprint, crouch: m.crouch, fire: m.fire, ads: m.ads }, this.edges);
    return cmd;
  }

  update(game, dt, time) {
    const m = this.input;
    if (this.alive) {
      if (m) { this.yaw = m.y; this.pitch = m.p; }
      const cmd = this.command(performance.now());
      Player.prototype.update.call(this, this.view, cmd, dt);
    } else this.sinceHit += dt;
    for (const k of Object.keys(this.edges)) this.edges[k] = false;
    poseHuman(this, dt, time);
  }

  /** The guest's aim already includes the recoil they see, so none is added on top here. */
  shoot(game) {
    const pitch = this.pitch;
    super.shoot(game);
    this.pitch = pitch;
    this.kickP = this.kickY = this.recP = this.recY = 0;
  }

  /** Wave clear brings downed players back. */
  revive(game) { game.reviveHuman(this); }
}
