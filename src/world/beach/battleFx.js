// The battle round the squad on HASH BEACH, for show only: nothing here can hurt anyone
// (the fire that can is in assault.js, which borrows the shell bursts and craters).
// Machine-gun streams from the bunker slits, shells throwing up sand and leaving craters,
// smoke columns and sparking stumps. Everything is pooled; nothing is made per frame.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { BOUNDS } from '../layout.js';
import { rand, TAU } from '../../core/utils.js';

const ROUNDS = 96, CRATERS = 48;
const SPEED = 85, STREAK = 2.8;
// distant smoke columns: [x, y, z]
const COLUMNS = [[-68, 6, -30], [70, 15, -150], [-58, 14, -196], [26, 1, 94], [-52, 1, 68], [62, 12, -96], [-12, 24, -266], [-54, 12, 4], [55, 12, -36], [-23, 1, 55], [24, 1, 54], [-55, 13, -78], [53, 12, 24]];
const _up = new THREE.Vector3(0, 1, 0), _forward = new THREE.Vector3(), _to = new THREE.Vector3(), _at = new THREE.Vector3();
const _z = new THREE.Vector3(0, 0, 1);
/** Which way the dawn lies on the ground plane (see sky.js). */
const DAWN = new THREE.Vector3(0.42, 0, -0.9).normalize();
const _dummy = new THREE.Object3D();
const _gone = new THREE.Matrix4().makeScale(0, 0, 0);

export class BattleFx {
  constructor(parent, collision, nests, stumps) {
    this.collision = collision;
    this.stumps = stumps;
    /** 1 on High; less on cheaper tiers, which fire less often and throw less about. */
    this.level = 1;
    this.nests = nests.map((n) => ({ at: new THREE.Vector3(n.x, n.y, n.z), aim: new THREE.Vector3(), wait: rand(0.5, 5), left: 0, gap: 0 }));

    const geo = new THREE.CylinderGeometry(0.035, 0.035, 1, 4, 1, true).rotateX(Math.PI / 2);
    this.tracers = new THREE.InstancedMesh(geo, new THREE.MeshBasicMaterial({ color: new THREE.Color(4.2, 2.1, 0.6), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }), ROUNDS);
    this.tracers.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.rounds = Array.from({ length: ROUNDS }, (_, i) => {
      this.tracers.setMatrixAt(i, _gone);
      return { live: false, from: new THREE.Vector3(), dir: new THREE.Vector3(), turn: new THREE.Quaternion(), length: 0, gone: 0 };
    });
    this.next = 0; this.flying = 0;
    this.tracers.frustumCulled = false;
    this.tracers.visible = false;

    this.craters = new THREE.InstancedMesh(craterGeometry(), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, flatShading: true, polygonOffset: true, polygonOffsetFactor: -3 }), CRATERS);
    this.craters.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.craters.frustumCulled = false;
    this.craters.receiveShadow = true;
    this.craters.count = 0;
    this.craterAt = 0;
    parent.add(this.tracers, this.craters);

    this.shellT = 1.5; this.smokeT = 0; this.column = 0; this.sparkT = 0; this.shaftT = 0.5;
  }

  update(dt, camera, fx, audio, game) {
    const eye = camera.position;
    this.guns(dt, eye, fx, audio);
    this.fly(dt, fx);
    this.shellT -= dt;
    if (this.shellT <= 0) {
      this.shellT = rand(0.6, 1.7) / (0.3 + 0.7 * this.level);
      this.shell(camera, fx, audio, game);
    }
    this.smokeT -= dt;
    if (this.smokeT <= 0) {
      this.smokeT = 0.05 / Math.max(0.3, this.level);
      const [x, y, z] = COLUMNS[this.column++ % COLUMNS.length];
      if (Math.abs(z - eye.z) < 170) {
        fx.smoke.emit({ x: x + rand(-1, 1), y, z: z + rand(-1, 1), vx: rand(0.8, 1.8), vy: rand(1.8, 2.8), vz: rand(-0.3, 0.3), life: rand(8, 11), s0: 3, s1: rand(9, 13), a: 0.55, fadeIn: 0.12, spin: rand(-0.2, 0.2), r: 0.085, g: 0.085, b: 0.095 });
      }
    }
    this.shaftT -= dt;
    if (this.shaftT <= 0) {
      this.shaftT = rand(0.8, 1.5) / Math.max(0.3, this.level);
      if (this.level > 0.5) this.shaft(camera, fx);
    }
    this.sparkT -= dt;
    if (this.sparkT <= 0) {
      this.sparkT = rand(0.15, 0.5) / Math.max(0.3, this.level);
      const s = this.stumps[(Math.random() * this.stumps.length) | 0];
      if (s && s.distanceToSquared(eye) < 22 * 22) fx.sparks(s, _up, [4, 2.2, 0.7], 3, 1.5, 0.035);
    }
  }

  /** A slow shaft of the dawn light through the smoke ahead: a tall, soft, warm streak (only when looking towards the sun, and not on the cheaper tiers). */
  shaft(camera, fx) {
    camera.getWorldDirection(_forward);
    _forward.y = 0;
    if (_forward.normalize().dot(DAWN) < 0.2) return;
    const ahead = rand(34, 95), side = rand(-0.55, 0.55) * ahead;
    const s = rand(1.6, 3.2);
    fx.glow.emit({
      x: camera.position.x + _forward.x * ahead - _forward.z * side, y: rand(5, 15), z: camera.position.z + _forward.z * ahead + _forward.x * side,
      vx: rand(0.2, 0.6), life: rand(6, 10), s0: s, s1: s * 1.35, asp: rand(8, 15), rot: rand(-0.34, -0.12), fadeIn: 0.3, a: rand(0.05, 0.085), r: 1.5, g: 0.98, b: 0.58,
    });
  }

  /** Bursts from whichever slits are near enough to matter. */
  guns(dt, eye, fx, audio) {
    let firing = 0;
    for (const n of this.nests) if (n.left > 0) firing++;
    const most = Math.ceil(8 * this.level);
    for (const n of this.nests) {
      if (n.left <= 0) {
        n.wait -= dt;
        if (n.wait > 0 || firing >= most) continue;
        n.wait = rand(1, 4.5) / (0.4 + 0.6 * this.level);
        if (Math.abs(n.at.z - eye.z) > 120) continue;
        // down the beach, towards the sea: past the squad's heads as often as short of them
        n.aim.set(n.at.x * 0.35 + rand(-24, 24), 0.1, Math.min(BOUNDS.maxZ, n.at.z + rand(18, 62)));
        n.left = 5 + ((Math.random() * 8) | 0);
        n.gap = 0;
        firing++;
        if (n.at.distanceToSquared(eye) < 55 * 55) audio.play('mg', n.at, 0.55);
      }
      n.gap -= dt;
      if (n.gap > 0) continue;
      n.gap = 0.085;
      n.left--;
      n.aim.x += rand(0.2, 0.9);
      _to.set(n.aim.x + rand(-0.7, 0.7), n.aim.y, n.aim.z + rand(-1.5, 1.5));
      this.fire(n.at, _to);
      fx.glow.emit({ x: n.at.x, y: n.at.y, z: n.at.z, life: 0.06, s0: 1.1, s1: 1.4, fadeIn: 0.01, r: 4, g: 2, b: 0.6 });
    }
  }

  fire(from, to) {
    const i = this.next++ % ROUNDS, p = this.rounds[i];
    if (!p.live) this.flying++;
    p.live = true;
    p.from.copy(from);
    p.dir.subVectors(to, from);
    p.length = p.dir.length();
    p.dir.divideScalar(p.length || 1);
    p.turn.setFromUnitVectors(_z, p.dir);
    p.gone = 0;
    this.tracers.visible = true;
  }

  fly(dt, fx) {
    if (!this.tracers.visible) return;
    for (let i = 0; i < ROUNDS; i++) {
      const p = this.rounds[i];
      if (!p.live) continue;
      p.gone += SPEED * dt;
      if (p.gone >= p.length) {
        p.live = false; this.flying--;
        this.tracers.setMatrixAt(i, _gone);
        if (Math.random() < 0.55 * this.level) {
          _at.copy(p.from).addScaledVector(p.dir, p.length);
          fx.smoke.emit({ x: _at.x, y: 0.15, z: _at.z, vy: rand(1, 2.4), life: rand(0.4, 0.8), s0: 0.2, s1: 0.9, a: 0.7, drag: 2.5, r: 0.48, g: 0.42, b: 0.33 });
        }
        continue;
      }
      const length = Math.min(STREAK, p.gone);
      _dummy.position.copy(p.from).addScaledVector(p.dir, p.gone - length / 2);
      _dummy.quaternion.copy(p.turn);
      _dummy.scale.set(1, 1, length);
      _dummy.updateMatrix();
      this.tracers.setMatrixAt(i, _dummy.matrix);
    }
    this.tracers.instanceMatrix.needsUpdate = true;
    this.tracers.visible = this.flying > 0;
  }

  /** A shell lands somewhere in view, never right on top of the player. */
  shell(camera, fx, audio, game) {
    camera.getWorldDirection(_forward);
    _forward.y = 0;
    _forward.normalize();
    const ahead = rand(9, 40), side = rand(-0.75, 0.75) * ahead + (Math.random() < 0.5 ? -4 : 4);
    const x = Math.max(BOUNDS.minX + 2, Math.min(BOUNDS.maxX - 2, camera.position.x + _forward.x * ahead - _forward.z * side));
    const z = Math.max(BOUNDS.minZ + 4, Math.min(BOUNDS.maxZ + 14, camera.position.z + _forward.z * ahead + _forward.x * side));
    if (Math.hypot(x - camera.position.x, z - camera.position.z) < 8) return;
    this.blast(x, z, fx, audio, rand(0.8, 1.35));
    game?.quake(_at, 0.55, 24);
  }

  /** A shell bursting: `real` ones (assault.js) are the big ones. */
  blast(x, z, fx, audio, scale = 1, real = false) {
    const sea = z > 40, k = this.level * fx.density;
    const y = sea ? 0.1 : this.collision.floorAt(x, z, 0.1, 0.1);
    _at.set(x, y + 0.5, z);
    fx.flash(_at, [6, 3.2, 1.2], 3.4 * scale, 0.14);
    if (Math.random() < 0.5) fx.flashLight(_at, 0xff9a40, 90 * scale, 0.3);
    const [r, g, b] = sea ? [0.7, 0.76, 0.8] : [0.46, 0.38, 0.27];
    // the plume: a column straight up, and clods raining out of it
    for (let i = 0; i < 20 * scale * k; i++) {
      fx.smoke.emit({ x: x + rand(-0.4, 0.4), y: y + 0.2, z: z + rand(-0.4, 0.4), vx: rand(-1.5, 1.5), vy: rand(3, 11) * scale, vz: rand(-1.5, 1.5), grav: 8, drag: 1.1, life: rand(0.9, 1.8), s0: 0.45 * scale, s1: rand(1.4, 2.8) * scale, a: 0.92, spin: rand(-1, 1), r, g, b });
    }
    for (let i = 0; i < 22 * scale * k; i++) {
      fx.smoke.emit({ x, y: y + 0.3, z, vx: rand(-5, 5), vy: rand(3, 9), vz: rand(-5, 5), grav: 13, drag: 0.4, life: rand(0.7, 1.4), s0: 0.17, s1: 0.1, a: 1, r: r * 0.55, g: g * 0.55, b: b * 0.55 });
    }
    if (real) {
      // a second, taller spout and a ring of sand racing out along the ground
      for (let i = 0; i < 26 * k; i++) {
        fx.smoke.emit({ x: x + rand(-0.7, 0.7), y: y + 0.4, z: z + rand(-0.7, 0.7), vx: rand(-0.9, 0.9), vy: rand(9, 19), vz: rand(-0.9, 0.9), grav: 11, drag: 0.9, life: rand(1.2, 2.2), s0: 0.7, s1: rand(2.2, 3.4), a: 0.95, spin: rand(-1, 1), r: r * 0.8, g: g * 0.8, b: b * 0.8 });
      }
      for (let i = 0; i < 20 * k; i++) {
        const a = (i / 20) * TAU, v = rand(7, 11);
        fx.smoke.emit({ x, y: y + 0.25, z, vx: Math.cos(a) * v, vy: rand(0.2, 1), vz: Math.sin(a) * v, drag: 2.6, life: rand(0.6, 1.2), s0: 0.5, s1: 2.2, a: 0.7, r, g, b });
      }
    }
    if (!sea) {
      fx.gibs?.clods(_at, real ? 22 : 7, real ? 1.1 : 0.8);
      for (let i = 0; i < 5 * k; i++) {
        fx.smoke.emit({ x: x + rand(-1, 1), y: y + 0.4, z: z + rand(-1, 1), vx: rand(-0.2, 0.9), vy: rand(0.4, 1.3), life: rand(2.5, 4.5), s0: 1, s1: rand(3, 4.5), a: 0.5, drag: 0.6, spin: rand(-0.4, 0.4), r: 0.14, g: 0.12, b: 0.11 });
      }
      fx.sparks(_at, _up, [5, 2.4, 0.6], 18 * this.level, 8, 0.09);
      if (y < 0.05) this.crater(x, z, real ? scale * 1.15 : scale);
    }
    audio.play('shell', _at, scale);
  }

  crater(x, z, scale) {
    const i = this.craterAt++ % CRATERS;
    _dummy.position.set(x, 0.012 + (i % 7) * 0.0012, z);
    _dummy.rotation.set(0, rand(TAU), 0);
    _dummy.scale.setScalar(1.15 * scale);
    _dummy.updateMatrix();
    this.craters.setMatrixAt(i, _dummy.matrix);
    this.craters.count = Math.min(CRATERS, Math.max(this.craters.count, i + 1));
    this.craters.instanceMatrix.needsUpdate = true;
  }

  /** A new match: nothing in flight, and the beach as it was. */
  clear() {
    for (let i = 0; i < ROUNDS; i++) { this.rounds[i].live = false; this.tracers.setMatrixAt(i, _gone); }
    for (const n of this.nests) n.left = 0;
    this.flying = 0;
    this.tracers.visible = false;
    this.tracers.instanceMatrix.needsUpdate = true;
    this.craters.count = this.craterAt = 0;
  }
}

/** A scorched dish with a broken rim of thrown-up sand, one metre across the bowl. */
function craterGeometry() {
  const paint = (g, hex) => {
    const out = g.index ? g.toNonIndexed() : g;
    out.deleteAttribute('uv');
    const c = new THREE.Color(hex), colors = new Float32Array(out.attributes.position.count * 3);
    for (let i = 0; i < colors.length; i += 3) c.toArray(colors, i);
    out.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    return out;
  };
  const parts = [
    paint(new THREE.CircleGeometry(0.78, 16).rotateX(-Math.PI / 2).translate(0, 0.014, 0), 0x2a2119),
    paint(new THREE.RingGeometry(0.76, 1.3, 16).rotateX(-Math.PI / 2).translate(0, 0.01, 0), 0x5c4c3a),
  ];
  for (let i = 0; i < 11; i++) {
    const a = (i / 11) * TAU + (i % 3) * 0.12, d = 0.9 + (i % 4) * 0.07, s = 0.12 + ((i * 7) % 5) * 0.026;
    parts.push(paint(new THREE.DodecahedronGeometry(s, 0).scale(1.4, 0.55, 1).rotateY(-a).translate(Math.cos(a) * d, 0.03, Math.sin(a) * d), i % 2 ? 0x8f7c60 : 0x6e5d46));
  }
  return mergeGeometries(parts);
}
