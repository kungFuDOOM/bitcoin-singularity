import * as THREE from 'three';
import { Builder, rbox, cyl, sphere, torus, limb } from './builder.js';
import { damp, rand, clamp, lerp } from '../core/utils.js';
import { RELOAD } from '../entities/player.js';

const HIP = new THREE.Vector3(0.18, -0.147, -0.67);
const SIGHT = new THREE.Vector3(0, -0.113, -0.34);
const MAG_AT = new THREE.Vector3(0, -0.09, -0.075);
// support-hand offsets (from the handguard) used while reloading
const AT_MAG = new THREE.Vector3(0.01, -0.12, 0.17);
const BELOW = new THREE.Vector3(-0.1, -0.36, 0.22);
const AT_CHARGE = new THREE.Vector3(-0.02, 0.085, 0.33);
// camera-space headings from each wrist to its elbow: steeply down, so the arms leave by the bottom edge
const SUPPORT_ELBOW = new THREE.Vector3(-0.2, -0.8, 0.56).normalize();
const TRIGGER_ELBOW = new THREE.Vector3(0.16, -0.85, 0.5).normalize();
const FORWARD = new THREE.Vector3(0, 0, 1);
const REST = new THREE.Vector3(); // the support hand's resting offset; never written to
const _undo = new THREE.Quaternion();

const ramp = (v, a, b) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };

/** First-person rifle and gloved coin hands, drawn in its own scene on top. */
export class Viewmodel {
  constructor(M, envMap) {
    this.scene = new THREE.Scene();
    this.scene.environment = envMap;
    this.scene.environmentIntensity = 0.7;
    this.camera = new THREE.PerspectiveCamera(55, 1, 0.01, 10);
    this.scene.add(new THREE.HemisphereLight(0xb4c0da, 0x503a28, 1.15));
    const key = new THREE.DirectionalLight(0xffac66, 2.4); key.position.set(-1.5, 2, 1);
    const rim = new THREE.DirectionalLight(0x6cb0ec, 1.5); rim.position.set(2, 0.5, -1);
    this.scene.add(key, rim);

    const gun = (this.gun = new THREE.Group());
    const b = new Builder();
    const D = M.gunMetal, P = M.gunPoly;
    // receiver, rail
    b.add(D, rbox(0.072, 0.092, 0.27, 0.012), 0, 0, 0);
    b.add(P, rbox(0.076, 0.045, 0.2, 0.012), 0, -0.052, 0.02);
    for (let i = 0; i < 24; i++) b.add(D, rbox(0.036, 0.012, 0.011, 0.002, 1), 0, 0.053, 0.12 - i * 0.022);
    b.add(P, rbox(0.006, 0.032, 0.085, 0.002, 1), 0.037, 0.008, -0.02);
    b.add(M.brass, cyl(0.006, 0.006, 0.07, 8), 0.039, 0.004, -0.02, Math.PI / 2, 0, 0);
    for (const z of [0.09, -0.1]) b.add(M.brass, cyl(0.008, 0.008, 0.08, 8), 0, -0.012, z, 0, 0, Math.PI / 2);
    // handguard
    b.add(P, rbox(0.064, 0.072, 0.25, 0.022), 0, -0.002, -0.265);
    for (let i = 0; i < 5; i++) for (const s of [-1, 1]) b.add(D, rbox(0.006, 0.02, 0.028, 0.004, 1), s * 0.033, 0.006, -0.17 - i * 0.045);
    b.add(D, rbox(0.03, 0.012, 0.25, 0.003, 1), 0, 0.042, -0.265);
    // barrel + muzzle brake
    b.add(D, cyl(0.013, 0.013, 0.2, 12), 0, 0.008, -0.48, Math.PI / 2, 0, 0);
    b.add(D, cyl(0.023, 0.023, 0.07, 12), 0, 0.008, -0.595, Math.PI / 2, 0, 0);
    for (let i = 0; i < 3; i++) b.add(M.brass, torus(0.0235, 0.002, 4, 16), 0, 0.008, -0.575 - i * 0.02);
    b.add(D, rbox(0.014, 0.065, 0.018, 0.003, 1), 0, 0.055, -0.375);
    // grip, trigger guard, stock (the magazine is its own group so it can drop out)
    const mb = new Builder();
    for (let i = 0; i < 4; i++) mb.add(D, rbox(0.046, 0.055, 0.075, 0.008), 0, -i * 0.043, -i * i * 0.006, 0.09 * i, 0, 0);
    mb.add(M.paint, rbox(0.049, 0.016, 0.078, 0.004, 1), 0, -0.11, -0.055, 0.27, 0, 0, 1, 1, 1, 0xf7931a);
    mb.add(M.brass, rbox(0.022, 0.012, 0.05, 0.004, 1), 0, 0.031, 0);
    this.mag = mb.build(new THREE.Group());
    this.mag.position.copy(MAG_AT);
    const cb = new Builder();
    cb.add(D, rbox(0.03, 0.016, 0.022, 0.004, 1), -0.047, 0.026, 0.085);
    cb.add(M.brass, rbox(0.01, 0.02, 0.026, 0.003, 1), -0.062, 0.026, 0.085);
    this.charge = cb.build(new THREE.Group());
    b.add(P, rbox(0.042, 0.13, 0.055, 0.016), 0, -0.115, 0.095, 0.34, 0, 0);
    b.add(D, torus(0.032, 0.005, 6, 18), 0, -0.078, 0.035, 0, Math.PI / 2, 0);
    b.add(D, cyl(0.016, 0.016, 0.13, 10), 0, -0.008, 0.195, Math.PI / 2, 0, 0);
    b.add(P, rbox(0.04, 0.052, 0.11, 0.014), 0, -0.022, 0.25);
    b.add(P, rbox(0.044, 0.095, 0.028, 0.01), 0, -0.038, 0.315);
    // red dot optic
    b.add(D, rbox(0.036, 0.026, 0.08, 0.006), 0, 0.07, 0.0);
    for (const s of [-1, 1]) b.add(D, rbox(0.006, 0.048, 0.036, 0.002, 1), s * 0.025, 0.11, 0);
    b.add(D, rbox(0.056, 0.007, 0.036, 0.002, 1), 0, 0.136, 0);
    b.add(D, rbox(0.056, 0.01, 0.036, 0.002, 1), 0, 0.085, 0);
    // bitcoin-orange cheek decal
    b.add(M.paint, rbox(0.003, 0.016, 0.1, 0.001, 1), -0.0375, 0.02, 0.01, 0, 0, 0, 1, 1, 1, 0xf7931a);

    // hands: cartoon gloves on short, thin coin-gold wrists
    const G = M.glove;
    const finger = (to, pts, r) => {
      for (let i = 0; i < pts.length - 1; i++) limb(to, G, pts[i], pts[i + 1], r);
      for (const p of pts) to.add(G, sphere(r, 10, 8), ...p);
    };
    // satin gold: the shared character gold is far too glossy this close to the camera
    const gold = M.gold.clone();
    gold.setValues({ color: 0xd98f14, metalness: 0.45, roughness: 0.62, emissive: 0x1c0e00 });
    // glove cuff and wrist, built along +Z from the wrist joint; update() aims it off screen
    const arm = (wrist) => {
      const a = new Builder();
      a.add(G, sphere(0.029, 14, 10), 0, 0, 0);
      limb(a, G, [0, 0, 0], [0, 0, 0.082], 0.029, 0.039);
      a.add(G, torus(0.037, 0.01, 8, 22), 0, 0, 0.084);
      limb(a, gold, [0, 0, 0.082], [0, 0, 0.45], 0.025, 0.031);
      const group = a.build(new THREE.Group());
      group.position.set(...wrist);
      return group;
    };
    // support hand cups the handguard, knuckles up the near side
    const lb = new Builder();
    lb.add(G, sphere(0.043, 16, 12), -0.027, -0.058, -0.255, 0, 0, 0.5, 1, 0.82, 1.35);
    for (let i = 0; i < 4; i++) {
      const z = -0.304 + i * 0.032;
      finger(lb, [[-0.025, -0.064, z], [-0.05, -0.034, z], [-0.044, 0.008, z]], 0.0145);
      finger(lb, [[-0.02, -0.062, z], [0.024, -0.05, z]], 0.0135);
    }
    finger(lb, [[-0.045, -0.045, -0.215], [-0.043, 0.0, -0.225], [-0.033, 0.034, -0.25]], 0.016);
    this.support = lb.build(new THREE.Group());
    this.supportArm = arm([-0.044, -0.078, -0.24]);
    this.support.add(this.supportArm);
    // trigger hand wraps the pistol grip: palm behind, thumb and knuckles on the near side
    b.add(G, sphere(0.043, 16, 12), 0.012, -0.108, 0.128, 0.34, 0, 0, 1.05, 1.25, 1.05);
    b.add(G, sphere(0.033, 14, 10), -0.022, -0.09, 0.127, 0.34, 0, 0, 0.9, 1.1, 1.15);
    for (let i = 0; i < 3; i++) {
      const y = -0.104 - i * 0.027, z = 0.058 + i * 0.01;
      finger(b, [[0.032, y, z + 0.035], [0.006, y - 0.002, z - 0.012], [-0.031, y, z + 0.002], [-0.038, y + 0.003, z + 0.032]], 0.0138);
    }
    finger(b, [[0.028, -0.074, 0.105], [0.03, -0.064, 0.055], [0.006, -0.07, 0.024]], 0.0125);
    finger(b, [[-0.012, -0.067, 0.138], [-0.044, -0.054, 0.105], [-0.044, -0.05, 0.064]], 0.0155);
    b.build(gun);
    this.triggerArm = arm([0.022, -0.14, 0.158]);
    gun.add(this.mag, this.charge, this.support, this.triggerArm);
    gun.traverse((m) => { m.castShadow = false; m.receiveShadow = false; });
    this.dropped = this.mag.clone();
    this.dropped.visible = false;
    this.dropV = new THREE.Vector3();
    this.scene.add(this.dropped);

    const lens = new THREE.Mesh(new THREE.PlaneGeometry(0.046, 0.044), new THREE.MeshBasicMaterial({ color: 0x66aacc, transparent: true, opacity: 0.09, depthWrite: false }));
    lens.position.set(0, 0.112, -0.015);
    const dot = new THREE.Mesh(sphere(0.0018, 8, 6), new THREE.MeshBasicMaterial({ color: new THREE.Color(8, 0.5, 0.2) }));
    dot.position.set(0, 0.113, -0.015);
    gun.add(lens, dot);

    const flashMat = new THREE.SpriteMaterial({ map: M.glowTex, color: new THREE.Color(7, 3.6, 1.1), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true });
    this.flash = new THREE.Group();
    this.flashCore = new THREE.Sprite(flashMat);
    this.flashCore.scale.setScalar(0.15);
    this.flash.add(this.flashCore);
    const petal = new THREE.MeshBasicMaterial({ map: M.glowTex, color: new THREE.Color(6, 2.8, 0.7), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, side: THREE.DoubleSide });
    for (let i = 0; i < 4; i++) {
      const p = new THREE.Mesh(new THREE.PlaneGeometry(0.26, 0.035), petal);
      p.rotation.z = (i * Math.PI) / 4;
      this.flash.add(p);
    }
    this.flash.position.set(0, 0.008, -0.66);
    this.flash.visible = false;
    gun.add(this.flash);
    this.light = new THREE.PointLight(0xffa040, 0, 3, 1.5);
    this.light.position.set(0.05, 0.08, -0.62);
    gun.add(this.light);
    this.muzzleLocal = new THREE.Vector3(0, 0.008, -0.64);
    this.flashMats = [[flashMat, flashMat.color.clone(), new THREE.Color(1.2, 4.2, 8)], [petal, petal.color.clone(), new THREE.Color(3.4, 1.2, 7)]];
    this.buildAura(gun, M.glowTex);
    this.scene.add(gun);
    this.flashT = 0; this.kick = 0; this.roll = 0; this.swayX = 0; this.swayY = 0; this.sprint = 0; this.lastReload = 0;
  }

  /** Quantum Overcharge dressing: two energy strands wound round the rifle, with sparks running along them. */
  buildAura(gun, glowTex) {
    const aura = (this.aura = new THREE.Group());
    const additive = (r, g, b) => new THREE.MeshBasicMaterial({ color: new THREE.Color(r, g, b), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false });
    const strand = (offset, i) => {
      const t = i / 90, a = offset + t * Math.PI * 7, r = 0.058 + Math.sin(i * 2.7 + offset) * 0.006;
      return new THREE.Vector3(Math.cos(a) * r, 0.008 + Math.sin(a) * r * 1.15, 0.07 - t * 0.69);
    };
    this.auraMats = [additive(0.12, 1.35, 2.1), additive(1.15, 0.22, 2.3)];
    this.strands = this.auraMats.map((mat, k) => {
      const curve = new THREE.CatmullRomCurve3(Array.from({ length: 91 }, (_, i) => strand(k * Math.PI, i)));
      const mesh = new THREE.Mesh(new THREE.TubeGeometry(curve, 220, 0.0017, 4), mat);
      aura.add(mesh);
      return { mesh, curve };
    });
    const rails = new THREE.Group();
    for (const s of [-1, 1]) {
      const line = new THREE.Mesh(new THREE.BoxGeometry(0.003, 0.004, 0.46), this.auraMats[s > 0 ? 0 : 1]);
      line.position.set(s * 0.0395, 0.027, -0.17);
      rails.add(line);
    }
    aura.add(rails);
    this.motes = Array.from({ length: 8 }, (_, i) => {
      const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: i % 2 ? new THREE.Color(1.5, 0.45, 3.2) : new THREE.Color(0.3, 2.1, 3.2), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }));
      aura.add(m);
      return m;
    });
    aura.visible = false;
    gun.add(aura);
    this.auraLight = new THREE.PointLight(0x58b8ff, 0, 1.6, 1.5);
    this.auraLight.position.set(-0.12, 0.12, -0.2);
    gun.add(this.auraLight);
  }

  updateAura(player, time) {
    const on = player.overT > 0 && player.alive;
    for (const [mat, normal, charged] of this.flashMats) mat.color.copy(on ? charged : normal);
    this.aura.visible = on;
    this.auraLight.intensity = on ? 0.32 + Math.sin(time * 23) * 0.08 : 0;
    if (!on) return;
    // flickers as the charge runs out, and thins down the sights so the dot stays clear
    const fading = player.overT < 2 && Math.sin(time * 28) < 0;
    const k = (1 - player.ads * 0.8) * (fading ? 0.3 : 1);
    this.auraMats.forEach((m, i) => (m.opacity = k * (0.6 + 0.3 * Math.sin(time * 17 + i * 2.4))));
    this.strands.forEach((s, i) => {
      const wobble = 1 + Math.sin(time * 31 + i * 3) * 0.045;
      s.mesh.scale.set(wobble, wobble, 1);
    });
    this.motes.forEach((m, i) => {
      const u = (((time * (0.75 + (i % 3) * 0.2) + i / 8) % 1) + 1) % 1;
      this.strands[i % 2].curve.getPoint(u, m.position);
      m.scale.setScalar((0.019 + Math.sin(time * 19 + i * 5) * 0.007) * k);
    });
  }

  fire() {
    this.flashT = 0.05;
    this.kick = Math.min(1.5, this.kick + 0.75);
    this.roll = rand(-1, 1);
    this.flash.rotation.z = rand(6.3);
    this.flash.scale.setScalar(rand(0.8, 1.3));
  }

  /** Keeps both wrists heading for the bottom edge however the gun is turned. */
  aimArms() {
    const undo = _undo.copy(this.gun.quaternion).invert();
    this.supportArm.quaternion.setFromUnitVectors(FORWARD, SUPPORT_ELBOW).premultiply(undo);
    this.triggerArm.quaternion.setFromUnitVectors(FORWARD, TRIGGER_ELBOW).premultiply(undo);
  }

  /** World-space position that visually matches the muzzle in the main camera. */
  muzzleWorld(mainCamera, local = this.muzzleLocal, out = new THREE.Vector3()) {
    this.gun.updateMatrixWorld(true);
    const p = this.gun.localToWorld(out.copy(local));
    const k = Math.tan((mainCamera.fov * Math.PI) / 360) / Math.tan((this.camera.fov * Math.PI) / 360);
    p.x *= k; p.y *= k;
    return p.applyMatrix4(mainCamera.matrixWorld);
  }

  /** Mag out, fresh mag in, and a charging-handle slap on empty. Returns the gun pose offsets. */
  reload(player, dt) {
    const hand = this.support.position.set(0, 0, 0);
    const mag = this.mag.position.copy(MAG_AT);
    this.mag.visible = true;
    this.charge.position.z = 0;
    const r = player.reloadProgress;
    const out = (this.pose ||= { tilt: 0, jolt: 0, rack: 0 }); // reused every frame
    out.tilt = out.jolt = out.rack = 0;
    if (player.reloading) {
      const R = RELOAD[player.reloadKind], empty = player.reloadKind === 'empty';
      out.tilt = ramp(r, 0, 0.14) * (1 - ramp(r, empty ? 0.86 : 0.82, 1));
      const bump = (at, w) => Math.max(0, 1 - Math.abs(r - at) / w);
      out.jolt = bump(R.in + 0.025, 0.05) - bump(R.out, 0.05) * 0.4;
      const grab = ramp(r, 0.02, R.out), fetch = ramp(r, R.out, R.out + 0.16), seat = ramp(r, R.out + 0.2, R.in);
      if (r < R.out) {
        hand.lerpVectors(hand, AT_MAG, grab);
        mag.y -= ramp(r, R.out - 0.06, R.out) * 0.04;
      } else if (r < R.in) {
        // the hand dips out of view and returns carrying the new magazine
        hand.lerpVectors(AT_MAG, BELOW, fetch).lerp(AT_MAG, seat);
        this.mag.visible = r > R.out + 0.16;
        mag.add(hand).sub(AT_MAG);
        mag.y -= (1 - seat) * 0.05;
      } else if (empty) {
        const reach = ramp(r, R.in + 0.06, R.charge - 0.1), pull = ramp(r, R.charge - 0.1, R.charge - 0.025), back = ramp(r, R.charge + 0.04, 0.97);
        hand.lerpVectors(AT_MAG, AT_CHARGE, reach);
        hand.z += pull * 0.06;
        const snap = r < R.charge ? pull : Math.max(0, 1 - (r - R.charge) / 0.025);
        this.charge.position.z = snap * 0.06;
        hand.lerp(REST, back);
        out.rack = reach * (1 - back);
        out.jolt += bump(R.charge + 0.02, 0.05) * 1.2;
      } else hand.lerpVectors(AT_MAG, REST, ramp(r, R.in + 0.05, R.in + 0.26));
      if (this.lastReload < R.out && r >= R.out) {
        // the spent magazine falls away on its own
        this.gun.updateMatrixWorld(true);
        this.gun.localToWorld(this.dropped.position.copy(MAG_AT));
        this.dropped.quaternion.copy(this.gun.quaternion);
        this.dropped.visible = true;
        this.dropV.set(-0.12, -0.25, 0.05);
      }
    }
    this.lastReload = r;
    if (this.dropped.visible) {
      this.dropV.y -= 3.6 * dt;
      this.dropped.position.addScaledVector(this.dropV, dt);
      this.dropped.rotation.x += dt * 4; this.dropped.rotation.z += dt * 2.5;
      if (this.dropped.position.y < -1.2) this.dropped.visible = false;
    }
    return out;
  }

  reset() { this.dropped.visible = false; this.lastReload = 0; this.kick = this.sprint = 0; }

  update(dt, player, cmd, time) {
    const lx = (cmd?.lookX || 0) + (cmd?.padX || 0), ly = (cmd?.lookY || 0) + (cmd?.padY || 0);
    this.swayX = damp(this.swayX, clamp(-lx * 1.2, -0.05, 0.05), 11, dt);
    this.swayY = damp(this.swayY, clamp(ly * 1.2, -0.045, 0.045), 11, dt);
    this.kick = damp(this.kick, 0, 13, dt);
    this.sprint = damp(this.sprint, player.sprinting ? 1 : 0, player.sprinting ? 10 : 19, dt);
    const a = player.ads, free = 1 - a * 0.88, sp = this.sprint, sl = player.slide;
    const bob = player.moveAmount * free * (1 + sp * 1.1);
    const rl = this.reload(player, dt);
    const k = this.kick;
    const g = this.gun;
    g.position.lerpVectors(HIP, SIGHT, a);
    g.position.x += Math.cos(player.bobPhase) * lerp(0.011, 0.028, sp) * bob + this.swayX * free - sp * 0.075 - rl.tilt * 0.045 - sl * 0.03 * free;
    g.position.y += -Math.abs(Math.sin(player.bobPhase)) * lerp(0.015, 0.026, sp) * bob + this.swayY * free + Math.sin(time * 1.7) * 0.0025 * free
      - sp * 0.05 + rl.tilt * 0.02 + rl.jolt * 0.018 - player.dipView * 0.05 * free + k * 0.006 * free - sl * 0.025 * free - player.deadT * 0.6;
    g.position.z += k * lerp(0.062, 0.032, a) + rl.jolt * 0.008;
    g.rotation.set(
      k * lerp(0.085, 0.012, a) + this.swayY * 0.8 * free + rl.tilt * 0.2 + rl.jolt * 0.06 - sp * 0.3 - player.dipView * 0.08 * free,
      0.055 * (1 - a) + this.swayX * 1.2 * free + sp * 0.82 + rl.tilt * 0.12 - rl.rack * 0.1 + this.roll * k * 0.012,
      rl.tilt * 0.5 - rl.rack * 0.62 + sp * 0.34 + this.swayX * 0.8 * free + this.roll * k * lerp(0.05, 0.012, a) + sl * 0.3 * free,
    );
    this.aimArms();
    this.updateAura(player, time);
    this.flashT -= dt;
    this.flash.visible = this.flashT > 0;
    this.light.intensity = this.flashT > 0 ? 3.2 : 0;
    this.light.color.set(player.overT > 0 ? 0x70b0ff : 0xffa040);
  }
}
