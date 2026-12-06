import * as THREE from 'three';
import { Actor } from './actor.js';
import { clamp, damp, lerp, rand } from '../core/utils.js';
import { OVERCHARGE } from './quantum.js';

const MAG = 30;
export const FIRE_INTERVAL = 0.098;
export const ADS_TIME = 0.2;
export const SPRINT_OUT = 0.15;
export const SLIDE_TIME = 0.68;
// reload durations and the moments (0..1) where each step lands
export const RELOAD = {
  tactical: { time: 1.6 / 1.5, out: 0.2, in: 0.64 },
  empty: { time: 2.35 / 1.5, out: 0.14, in: 0.5, charge: 0.78 },
};

const smooth = (t) => t * t * (3 - 2 * t);

export class Player extends Actor {
  /** How hard the quakes land: less on phones and for those who ask for less motion (main.js). */
  quakeScale = 1;

  constructor() {
    super('player', 'coin', 100, 0.38);
    this.reset();
  }

  reset() {
    this.hp = this.maxHp;
    this.pos.set(0, 0, 40); this.vel.set(0, 0, 0); this.vy = 0;
    this.yaw = 0; this.pitch = 0.04;
    this.ammo = MAG; this.reserve = 180; this.magSize = MAG;
    this.reloadT = 0; this.reloadKind = 'tactical'; this.seated = false;
    this.fireT = 0; this.fireBuffer = 0; this.sinceHit = 99; this.sinceShot = 9; this.burstShots = 0;
    this.eye = 1.5; this.bobPhase = 0; this.moveAmount = 0;
    this.spread = 0; this.bloom = 0; this.ads = 0; this.adsT = 0; this.shake = 0;
    this.quake = 0; // from shells, nests and machines blowing up close by (HASH BEACH)
    // recoil: the target is what shots add to, the view chases it
    this.kickP = 0; this.kickY = 0; this.recP = 0; this.recY = 0; this.punch = 0;
    this.sprinting = false; this.sprintOut = 0; this.sprintLock = false; this.lockMoved = false; this.sprintBlock = false; this.wantedSprint = false;
    this.crouched = false; this.crouching = false; this.slideT = 0; this.slideCool = 0; this.slide = 0;
    this.slideDir = new THREE.Vector2();
    this.grounded = true; this.dip = 0; this.dipView = 0; this.sprintFov = 0; this.deadT = 0;
    this.god = this.god || false;
    this.dryT = 0;
    this.overT = 0;
    this.downT = 0; // seconds until an online revive
    this.tally = { kills: 0, waves: 0 }; // this human's own, for player stats
  }

  get reloading() { return this.reloadT > 0; }
  get overcharged() { return this.overT > 0; }
  get reloadProgress() { return this.reloadT > 0 ? clamp(1 - this.reloadT / RELOAD[this.reloadKind].time, 0, 1) : 0; }
  /** Where the gun actually points, including recoil. */
  get aimYaw() { return this.yaw + this.recY; }
  get aimPitch() { return clamp(this.pitch + this.recP, -1.5, 1.5); }

  eyePos(out = new THREE.Vector3()) { return out.set(this.pos.x, this.pos.y + this.eye, this.pos.z); }
  center(out = new THREE.Vector3()) { return out.set(this.pos.x, this.pos.y + this.eye * 0.68, this.pos.z); }

  forward(out = new THREE.Vector3()) {
    const c = Math.cos(this.aimPitch);
    return out.set(-Math.sin(this.aimYaw) * c, Math.sin(this.aimPitch), -Math.cos(this.aimYaw) * c);
  }

  look(game, cmd) {
    const scale = lerp(1, 0.6, this.ads);
    let dx = cmd.lookX || 0, dy = cmd.lookY || 0;
    if (cmd.padX || cmd.padY) {
      // sticks are slower down the sights, and drag a little while over a target
      const k = lerp(1, 0.75, this.ads) * game.aimFriction();
      dx += cmd.padX * k; dy += cmd.padY * k;
    }
    dx *= scale; dy *= scale;
    // pulling down against recoil spends the recoil first, so recovery never overshoots
    if (dy > 0 && this.kickP > 0) {
      const used = Math.min(dy, this.kickP, this.recP > 0 ? this.recP : 0);
      this.kickP -= used; this.recP -= used; dy -= used;
    }
    this.yaw -= dx;
    this.pitch = clamp(this.pitch - dy, -1.45, 1.45);
  }

  /** Sprint, crouch and slide state from the command. */
  stance(game, cmd, dt) {
    if (cmd.sprintToggle) { this.sprintLock = !this.sprintLock; this.lockMoved = false; if (this.sprintLock) this.crouched = false; }
    if (cmd.fire || cmd.ads) this.sprintLock = false;
    if (this.sprintLock) {
      if (cmd.forward > 0.5) this.lockMoved = true;
      else if (this.lockMoved) this.sprintLock = false;
    }
    const want = (cmd.sprint || this.sprintLock) && cmd.forward > 0.5;
    const fresh = want && !this.wantedSprint;
    this.wantedSprint = want;
    if (fresh) {
      this.crouched = false;
      this.sprintBlock = false;
      if (this.reloading && !cmd.ads && !cmd.fire) this.cancelReload();
    }
    if (!this.reloading) this.sprintBlock = false;

    this.slideCool -= dt;
    const press = cmd.crouchPressed || cmd.crouchToggle;
    if (this.slideT > 0) {
      this.slideT -= dt;
      if (press || cmd.jump) { this.slideT = 0; this.crouched = false; }
      if (this.slideT <= 0) { this.slideT = 0; this.slideCool = 0.35; }
    } else if (press && this.sprinting && this.grounded && this.slideCool <= 0) {
      const v = Math.hypot(this.vel.x, this.vel.z) || 1;
      this.slideDir.set(this.vel.x / v, this.vel.z / v);
      this.slideT = SLIDE_TIME;
      this.sprintLock = false; this.crouched = false;
      game.audio.play('slide');
    } else if (cmd.crouchToggle) this.crouched = !this.crouched;
    if (cmd.jump) this.crouched = false;

    const sliding = this.slideT > 0;
    this.crouching = !sliding && (cmd.crouch || this.crouched);
    this.sprinting = want && !sliding && !this.crouching && !cmd.ads && !cmd.fire && this.fireBuffer <= 0 && !this.reloading && !this.sprintBlock;
    this.sprintOut = this.sprinting ? SPRINT_OUT : Math.max(0, this.sprintOut - dt);
  }

  update(game, cmd, dt) {
    this.look(game, cmd);
    if (cmd.firePressed) this.fireBuffer = 0.25;
    this.stance(game, cmd, dt);

    const sliding = this.slideT > 0;
    const speed = this.crouching ? 2.7 : this.sprinting ? 8.4 : this.adsT > 0.5 ? 3.1 : 5.2;
    let f = cmd.forward, s = cmd.strafe;
    const len = Math.max(1, Math.hypot(f, s));
    f /= len; s /= len;
    const sy = Math.sin(this.yaw), cy = Math.cos(this.yaw);
    let wx = (-sy * f + cy * s) * speed, wz = (-cy * f - sy * s) * speed;
    if (sliding) {
      const v = lerp(4, 11.5, this.slideT / SLIDE_TIME);
      wx = this.slideDir.x * v; wz = this.slideDir.y * v;
    }
    if (cmd.jump && this.grounded) this.vy = 5.8;
    const wasAir = !this.grounded, falling = -this.vy;
    this.move(game, wx, wz, dt, this.vy === 0 ? (sliding ? 16 : 12) : 3);
    this.grounded = this.vy === 0;
    if (wasAir && this.grounded && falling > 2) {
      this.dip = Math.min(1, falling / 7);
      game.audio.play('land', null, this.dip);
    }
    this.separate(game.enemies, dt);
    game.world.collision.resolve(this.pos, this.radius);

    const hs = Math.hypot(this.vel.x, this.vel.z);
    this.moveAmount = damp(this.moveAmount, this.grounded && !sliding ? Math.min(1, hs / 5.2) : 0, 10, dt);
    const before = Math.floor(this.bobPhase / Math.PI);
    if (!sliding) this.bobPhase += hs * dt * (this.sprinting ? 1.35 : 1.55);
    if (this.grounded && !sliding && hs > 1.5 && Math.floor(this.bobPhase / Math.PI) !== before) game.audio.play('step', null, this.sprinting ? 0.8 : 0.5);

    this.eye = damp(this.eye, sliding ? 0.72 : this.crouching ? 1.0 : 1.5, sliding ? 15 : 12, dt);
    this.slide = damp(this.slide, sliding ? 1 : 0, 12, dt);
    const aiming = cmd.ads && !this.reloading;
    this.adsT = clamp(this.adsT + (aiming ? dt / ADS_TIME : -dt / 0.17), 0, 1);
    this.ads = smooth(this.adsT);
    this.shake = Math.max(0, this.shake - dt * 2.5);

    this.sinceHit += dt;
    const regen = game.ease?.regen ?? game.map?.hard?.regen;
    if (this.sinceHit > (regen?.delay ?? 4.5) && this.hp < this.maxHp) this.hp = Math.min(this.maxHp, this.hp + (regen?.rate ?? 24) * dt);

    if (this.overT > 0) {
      this.overT = Math.max(0, this.overT - dt);
      if (this.overT === 0) game.audio.play('overend');
    }
    this.weapon(game, cmd, dt);

    this.spread = damp(this.spread, this.moveAmount * 0.55 + (this.grounded ? 0 : 0.8) + (this.crouching ? -0.12 : 0) + (sliding ? 0.3 : 0), 8, dt);
  }

  weapon(game, cmd, dt) {
    this.fireT -= dt;
    this.sinceShot += dt;
    if (this.reloading) {
      const R = RELOAD[this.reloadKind];
      const a = this.reloadProgress;
      this.reloadT = Math.max(0, this.reloadT - dt);
      const b = this.reloadT > 0 ? this.reloadProgress : 1;
      const crossed = (m) => m !== undefined && a < m && b >= m;
      if (crossed(R.out)) game.audio.play('magout');
      if (crossed(R.in)) { this.fill(); game.audio.play('magin'); }
      if (crossed(R.charge)) game.audio.play('charge');
    }
    if (cmd.reload) this.reload(game);

    const wants = cmd.fire || this.fireBuffer > 0;
    if (wants && !this.reloading && this.fireT <= 0 && this.sprintOut <= 0) {
      if (this.ammo > 0) { this.shoot(game); this.fireBuffer = 0; }
      else if (this.reserve > 0) this.reload(game);
      else { this.fireT = 0.35; this.fireBuffer = 0; game.audio.play('empty'); }
    }
    this.fireBuffer = this.reloading ? 0 : Math.max(0, this.fireBuffer - dt);

    // recoil recovers slowly mid-spray and snaps back once the trigger is released
    const resting = this.sinceShot > FIRE_INTERVAL * 1.6;
    if (resting) this.burstShots = 0;
    this.kickP = damp(this.kickP, 0, resting ? 8 : 1.1, dt);
    this.kickY = damp(this.kickY, 0, resting ? 8 : 1.1, dt);
    this.recP = damp(this.recP, this.kickP, 28, dt);
    this.recY = damp(this.recY, this.kickY, 28, dt);
    this.bloom = damp(this.bloom, 0, resting ? 9 : 0.8, dt);
    this.punch = damp(this.punch, 0, 16, dt);

    // emergency resupply so a run can never soft-lock
    const scarce = game.map?.hard?.ammo;
    this.dryT = this.reserve === 0 && this.ammo < 10 ? this.dryT + dt : 0;
    if (this.dryT > (scarce?.emergencyWait ?? 4)) { this.reserve = scarce?.emergency ?? 90; this.dryT = 0; game.hud.toast('HODL', 'Catch! Fresh mags.'); game.audio.play('pickup'); }
  }

  reload() {
    if (this.reloading || this.ammo >= this.magSize || this.reserve <= 0) return;
    this.reloadKind = this.ammo === 0 ? 'empty' : 'tactical';
    this.reloadT = RELOAD[this.reloadKind].time;
    this.seated = false;
    // sprint already held when the reload starts waits until it finishes
    if (this.wantedSprint) { this.sprintBlock = true; this.sprinting = false; }
  }

  fill() {
    const take = Math.min(this.magSize - this.ammo, this.reserve);
    this.ammo += take; this.reserve -= take;
    this.seated = true;
  }

  cancelReload() { this.reloadT = 0; }

  /** Half-angle of the random cone, roughly in radians. */
  cone() {
    const move = Math.max(0, this.spread);
    const hip = 0.007 + move * 0.022 + this.bloom * 0.026 - (this.crouching ? 0.002 : 0);
    const sights = 0.0012 + move * 0.005 + this.bloom * 0.008;
    return lerp(hip, sights, this.ads);
  }

  shoot(game) {
    this.ammo--;
    this.fireT = FIRE_INTERVAL * (this.overcharged ? OVERCHARGE.interval : 1);
    this.sinceShot = 0;
    this.burstShots++;
    const origin = this.eyePos(), dir = this.forward();
    const cone = this.cone(), r = Math.sqrt(Math.random()) * cone, a = rand(Math.PI * 2);
    const right = new THREE.Vector3(Math.cos(this.aimYaw), 0, -Math.sin(this.aimYaw));
    const up = right.clone().cross(dir);
    dir.addScaledVector(right, Math.cos(a) * r).addScaledVector(up, Math.sin(a) * r).normalize();
    game.playerShot(origin, dir);

    const k = lerp(1, 0.62, this.ads) * (this.crouching ? 0.8 : 1) * (this.overcharged ? OVERCHARGE.recoil : 1);
    const climb = this.burstShots === 1 ? 0.013 : this.burstShots < 4 ? 0.01 : 0.0135;
    this.kickP = Math.min(0.17, this.kickP + climb * k);
    this.kickY = clamp(this.kickY + (rand(-0.0065, 0.0065) + 0.001) * k, -0.05, 0.05);
    // a sliver of the climb stays, so long sprays need to be pulled down
    this.pitch = clamp(this.pitch + 0.0012 * k, -1.45, 1.45);
    this.bloom = Math.min(1, this.bloom + (this.burstShots <= 3 ? 0.035 : 0.12));
    this.punch = rand(-1, 1) * k;
    this.shake = Math.min(0.7, this.shake + 0.1);
    if (this.ammo === 0) this.reload(game);
  }

  applyCamera(camera, time, dt) {
    const bob = this.moveAmount * (1 - this.ads * 0.85) * (this.crouching ? 0.6 : 1) * (this.sprinting ? 1.45 : 1);
    this.deadT = this.alive ? 0 : Math.min(1, this.deadT + dt * 1.4);
    const fall = this.deadT * this.deadT;
    this.dip = damp(this.dip, 0, 7, dt);
    this.dipView = damp(this.dipView, this.dip, 22, dt);
    const side = Math.cos(this.bobPhase) * 0.026 * bob;
    camera.position.set(
      this.pos.x + Math.cos(this.yaw) * side,
      this.pos.y + this.eye + Math.abs(Math.sin(this.bobPhase)) * 0.05 * bob - this.dipView * 0.2 - fall * (this.eye - 0.35),
      this.pos.z - Math.sin(this.yaw) * side,
    );
    this.quake = Math.max(0, this.quake - dt * 1.7);
    const jolt = this.quake * this.quake * this.quakeScale;
    if (jolt > 0) {
      camera.position.x += Math.sin(time * 39) * jolt * 0.09;
      camera.position.y += Math.sin(time * 57 + 1) * jolt * 0.11;
    }
    const sh = this.shake * this.shake * 0.018 + jolt * 0.04;
    camera.rotation.set(
      this.aimPitch + Math.sin(time * 61) * sh - this.dipView * 0.05,
      this.aimYaw + Math.sin(time * 47) * sh,
      fall * 0.75 + this.punch * 0.006 + this.slide * 0.065 + Math.sin(this.bobPhase) * 0.0045 * bob + Math.sin(time * 53) * sh,
      'YXZ',
    );
    this.sprintFov = damp(this.sprintFov, this.slide > 0.4 ? 9 : this.sprinting ? 7 : 0, 8, dt);
    camera.fov = lerp(76 + this.sprintFov, 48, this.ads);
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();
  }
}
