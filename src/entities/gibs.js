// Wreckage: when a machine is destroyed it comes apart into pieces of itself that fly,
// bounce and fade, with sparks, a spray of dark oil and a few bits that go on burning.
// Every piece lives in a fixed pool, one instanced mesh a shape; nothing is made per death.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { cyl, sphere, torus } from '../render/builder.js';
import { plate, dome } from './robotModel.js';
import { rand, TAU } from '../core/utils.js';

const GRAVITY = 13, FADE = 1.1;
// pool sizes at full quality
const POOL = { head: 14, arm: 28, thigh: 28, shin: 28, torso: 14, chip: 96, rod: 40 };
const ARMOUR = 0xffffff, FRAME = 0x6a7078, CHROME = 0xdde4ee;
const TINT = { grunt: 0xaab3c2, sentinel: 0x8a626a, elite: 0xd89a30, phase: 0x8a78d0 };
const GLOW = { grunt: [2.2, 0.05, 0.02], phase: [0.1, 1.8, 2.4] };
const UP = new THREE.Vector3(0, 1, 0);
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _s = new THREE.Vector3(), _axis = new THREE.Vector3(), _at = new THREE.Vector3(), _push = new THREE.Vector3();
const _gone = new THREE.Matrix4().makeScale(0, 0, 0);

/** One bit of a shape: moved into place, coloured, and flagged if it is lit from within. */
function bit(geo, color, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, glow = 0) {
  const g = geo.index ? geo.toNonIndexed() : geo.clone();
  for (const name of Object.keys(g.attributes)) if (name !== 'position' && name !== 'normal') g.deleteAttribute(name);
  if (rx || ry || rz) g.applyQuaternion(new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)));
  g.translate(x, y, z);
  const n = g.attributes.position.count, c = new THREE.Color(color), colors = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) c.toArray(colors, i * 3);
  g.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  g.setAttribute('aGlow', new THREE.BufferAttribute(new Float32Array(n).fill(glow), 1));
  return g;
}

const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
const rod = (r, len) => cyl(r, r, len, 6);

/** The shapes, cut down from the robot's own parts, each centred on itself. */
function shapes() {
  const list = {
    head: [
      bit(sphere(0.19, 10, 8), FRAME, 0, 0, -0.02),
      bit(dome(0.21, 0.4), ARMOUR, 0, 0.04, -0.03, -0.45),
      bit(box(0.2, 0.2, 0.08), 0x30343a, 0, -0.01, 0.14),
      ...[-1, 1].map((s) => bit(box(0.07, 0.035, 0.03), ARMOUR, s * 0.055, 0.03, 0.185, 0, 0, s * 0.25, 1)),
      bit(rod(0.04, 0.16), CHROME, 0.02, -0.22, -0.03, 0.3, 0, 0.2),
    ],
    arm: [
      bit(dome(0.18, 0.55), ARMOUR, 0, 0.26, 0),
      bit(rod(0.06, 0.34), FRAME, 0, 0.1, 0),
      bit(sphere(0.07, 8, 6), FRAME, 0, -0.08, 0),
      bit(plate(0.15, 0.3, 0.15, 0.7, 1, 0.04), ARMOUR, 0, -0.24, 0.05, -0.35),
      bit(box(0.1, 0.12, 0.12), FRAME, 0, -0.42, 0.13, -0.35),
      bit(box(0.016, 0.2, 0.016), ARMOUR, 0.08, -0.23, 0.07, -0.35, 0, 0, 1),
    ],
    thigh: [
      bit(sphere(0.1, 8, 6), FRAME, 0, 0.27, 0),
      bit(plate(0.23, 0.4, 0.24, 0.7, 1.04, 0.08), ARMOUR, 0, 0.02, 0),
      bit(box(0.014, 0.2, 0.016), ARMOUR, 0.11, 0.04, 0, 0, 0, 0.1, 1),
      bit(rod(0.045, 0.2), CHROME, 0, -0.25, 0.02, 0.25),
    ],
    shin: [
      bit(sphere(0.085, 8, 6), FRAME, 0, 0.28, 0),
      bit(plate(0.2, 0.36, 0.21, 0.65, 1, 0.075), ARMOUR, 0, 0.05, 0, 0.14),
      bit(rod(0.04, 0.2), FRAME, 0, -0.2, -0.04),
      bit(plate(0.2, 0.11, 0.33, 1.05, 0.75, 0.035), ARMOUR, 0, -0.3, 0.04),
      bit(box(0.014, 0.19, 0.014), ARMOUR, 0, 0.04, 0.115, 0.14, 0, 0, 1),
    ],
    torso: [
      bit(plate(0.62, 0.42, 0.32, 0.6, 1, 0.09), FRAME, 0, 0.03, 0),
      ...[-1, 1].map((s) => bit(plate(0.28, 0.22, 0.1, 0.74, 1.04, 0.04), ARMOUR, s * 0.155, 0.1, 0.15, -0.06, s * 0.24, s * 0.1)),
      bit(torus(0.088, 0.02, 5, 14), CHROME, 0, 0.02, 0.2),
      bit(sphere(0.07, 8, 6), ARMOUR, 0, 0.02, 0.17, 0, 0, 0, 1),
      bit(rod(0.1, 0.22), FRAME, 0, -0.27, -0.01),
      bit(rod(0.025, 0.2), CHROME, 0.13, -0.3, 0.03, 0.2, 0, 0.5),
    ],
    chip: [bit(new THREE.TetrahedronGeometry(0.085), ARMOUR)],
    rod: [bit(rod(0.028, 0.36), CHROME), bit(sphere(0.052, 6, 5), FRAME, 0, 0.18, 0), bit(box(0.07, 0.05, 0.07), FRAME, 0, -0.18, 0)],
  };
  return Object.fromEntries(Object.entries(list).map(([name, parts]) => [name, mergeGeometries(parts)]));
}

/** Metal that takes a tint per piece, with lights that go out and a dithered fade (`iFx`). */
function material(M) {
  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, metalness: 0.75, roughness: 0.36, envMap: M.armor.envMap, envMapIntensity: M.armor.envMapIntensity });
  mat.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nattribute float aGlow;\nattribute vec4 iFx;\nvarying vec3 vLit;\nvarying float vFade;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvLit = iFx.rgb * aGlow; vFade = iFx.a;');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vLit;\nvarying float vFade;')
      .replace('#include <clipping_planes_fragment>', '#include <clipping_planes_fragment>\nif (vFade < 0.999 && fract(52.98 * fract(dot(gl_FragCoord.xy, vec2(0.0671, 0.00584)))) > vFade) discard;')
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += vLit;');
  };
  return mat;
}

export class Gibs {
  constructor(scene, M, fx) {
    this.fx = fx;
    /** The collision world of the current map, for floors to bounce off. */
    this.collision = null;
    const geos = shapes(), mat = material(M), white = new THREE.Color(1, 1, 1);
    this.pools = {};
    this.meshes = [];
    for (const [name, size] of Object.entries(POOL)) {
      const geo = geos[name];
      const iFx = new THREE.InstancedBufferAttribute(new Float32Array(size * 4), 4).setUsage(THREE.DynamicDrawUsage);
      geo.setAttribute('iFx', iFx);
      const mesh = new THREE.InstancedMesh(geo, mat, size);
      mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      for (let i = 0; i < size; i++) { mesh.setMatrixAt(i, _gone); mesh.setColorAt(i, white); }
      mesh.instanceColor.setUsage(THREE.DynamicDrawUsage);
      mesh.frustumCulled = false;
      mesh.receiveShadow = true;
      mesh.count = 0;
      scene.add(mesh);
      this.meshes.push(mesh);
      this.pools[name] = {
        mesh, iFx, size, limit: size, next: 0, live: 0,
        slots: Array.from({ length: size }, () => ({
          live: false, p: new THREE.Vector3(), v: new THREE.Vector3(), w: new THREE.Vector3(), q: new THREE.Quaternion(),
          color: new THREE.Color(), glow: GLOW.grunt, scale: 1, rest: 0.1, age: 0, life: 1, burn: false, emit: 0,
        })),
      };
    }
    this.list = Object.values(this.pools);
    this._scale = 1;
  }

  /** Share of the full pools and spawn counts in use: 1 on High, about a third on Low. */
  get scale() { return this._scale; }
  set scale(k) {
    if (k === this._scale) return;
    this._scale = k;
    for (const pool of this.list) {
      pool.limit = Math.max(1, Math.round(pool.size * k));
      for (let i = pool.limit; i < pool.size; i++) pool.slots[i].live = false;
      pool.next %= pool.limit;
    }
  }

  /** Pieces in flight or lying about. */
  get count() { return this.list.reduce((n, pool) => n + pool.slots.filter((s) => s.live).length, 0); }

  /** `n` scaled by quality, rounded up or down at random so small numbers thin out too. */
  some(n) { return Math.floor(n * this._scale + Math.random()); }

  spawn(kind, at, spread, force, type, size, burn = false) {
    const pool = this.pools[kind];
    const s = pool.slots[pool.next];
    pool.next = (pool.next + 1) % pool.limit;
    s.live = true;
    s.p.set(at.x + rand(-spread, spread), at.y + rand(-spread, spread), at.z + rand(-spread, spread));
    s.v.set(force.x * rand(1, 4) + rand(-3.2, 3.2), force.y * rand(1, 3) + rand(1.8, 6), force.z * rand(1, 4) + rand(-3.2, 3.2));
    s.w.set(rand(-9, 9), rand(-9, 9), rand(-9, 9));
    s.q.setFromAxisAngle(_axis.set(rand(-1, 1), rand(-1, 1), rand(-1, 1)).normalize(), rand(TAU));
    s.color.set(TINT[type] ?? TINT.grunt);
    s.glow = type === 'phase' ? GLOW.phase : GLOW.grunt;
    s.scale = size;
    s.rest = (kind === 'torso' ? 0.17 : kind === 'head' ? 0.18 : kind === 'chip' ? 0.04 : 0.09) * size;
    s.age = 0;
    s.life = (kind === 'chip' ? rand(1.4, 2.6) : rand(3.4, 5)) * (0.75 + 0.25 * this._scale);
    s.burn = burn;
    s.emit = 0;
    return s;
  }

  /** The head alone, knocked off by a clean shot. */
  head(at, dir, type, size) {
    const s = this.spawn('head', at, 0, dir, type, size);
    s.v.set(dir.x * rand(3, 5) + rand(-1, 1), rand(3.5, 5.5), dir.z * rand(3, 5) + rand(-1, 1));
    this.fx.sparks(at, UP, [1.2, 2.6, 5], 14, 5, 0.07);
    this.oil(at, 5);
  }

  /** A machine of `type` comes apart round `center`, thrown along `dir`. */
  burst(center, dir, type, size, { heavy = false, head = true } = {}) {
    const g = size;
    _push.set(dir.x * 0.7, 0.35, dir.z * 0.7);
    const part = (kind, n, dy, spread) => {
      _at.copy(center); _at.y += dy * g;
      for (let i = 0; i < n; i++) this.spawn(kind, _at, spread * g, _push, type, g);
    };
    if (head) part('head', this.some(1), 0.55, 0.05);
    part('torso', this.some(1), 0.1, 0.05);
    part('arm', this.some(2), 0.15, 0.35);
    part('thigh', this.some(2), -0.35, 0.18);
    part('shin', this.some(2), -0.7, 0.18);
    part('rod', this.some(3), -0.1, 0.3);
    part('chip', this.some(heavy ? 14 : 8), 0, 0.35);
    const burning = this.some(heavy ? 5 : 3);
    for (let i = 0; i < burning; i++) this.spawn('chip', center, 0.2 * g, _push, type, g * 1.3, true).life = rand(2.2, 3.4);
    this.fx.sparks(center, UP, [5, 2.6, 0.7], (heavy ? 26 : 16) * this._scale, 8, 0.08);
    this.fx.sparks(center, UP, type === 'phase' ? [0.6, 3, 5] : [0.8, 1.8, 5], 10 * this._scale, 5, 0.06);
    this.oil(center, heavy ? 30 : 18);
  }

  /** Black oil, flung as droplets with a brief mist: it falls and is gone, leaving nothing. */
  oil(at, count) {
    const n = count * this._scale * this.fx.density;
    for (let i = 0; i < n; i++) {
      this.fx.smoke.emit({ x: at.x, y: at.y, z: at.z, vx: rand(-3.4, 3.4), vy: rand(0, 5), vz: rand(-3.4, 3.4), grav: 11, drag: 0.8, life: rand(0.45, 0.9), s0: rand(0.07, 0.12), s1: 0.22, a: 0.95, r: 0.016, g: 0.014, b: 0.016 });
    }
    for (let i = 0; i < n / 6; i++) {
      this.fx.smoke.emit({ x: at.x + rand(-0.2, 0.2), y: at.y, z: at.z + rand(-0.2, 0.2), vx: rand(-0.8, 0.8), vy: rand(0, 1), vz: rand(-0.8, 0.8), drag: 2, life: rand(0.4, 0.8), s0: 0.25, s1: 0.95, a: 0.65, r: 0.025, g: 0.022, b: 0.024 });
    }
  }

  update(dt) {
    const world = this.collision, fx = this.fx;
    for (const pool of this.list) {
      const { mesh, iFx, slots } = pool;
      let n = 0;
      for (let i = 0; i < pool.limit; i++) {
        const s = slots[i];
        if (!s.live) continue;
        s.age += dt;
        if (s.age >= s.life) { s.live = false; continue; }
        s.v.y -= GRAVITY * dt;
        s.p.addScaledVector(s.v, dt);
        const floor = (world ? world.floorAt(s.p.x, s.p.z, s.p.y, 0.1) : 0) + s.rest;
        if (s.p.y < floor) {
          s.p.y = floor;
          if (s.v.y < -2.5) { s.v.y *= -0.34; s.v.x *= 0.62; s.v.z *= 0.62; s.w.multiplyScalar(0.6); }
          else { s.v.y = 0; const drag = Math.exp(-7 * dt); s.v.x *= drag; s.v.z *= drag; s.w.multiplyScalar(drag); }
        }
        const spin = s.w.length();
        if (spin > 0.05) s.q.premultiply(_q.setFromAxisAngle(_axis.copy(s.w).divideScalar(spin), spin * dt));
        const left = s.life - s.age, fade = Math.min(1, left / FADE);
        if (s.burn) {
          s.emit -= dt;
          if (s.emit <= 0) {
            s.emit = 0.07 / Math.max(0.5, fx.density);
            fx.flame.emit({ x: s.p.x, y: s.p.y + 0.06, z: s.p.z, vy: rand(0.5, 1.1), life: rand(0.2, 0.4), s0: 0.32 * fade + 0.08, s1: 0.06, fadeIn: 0.15, a: 0.9, rot: rand(-0.3, 0.3), r: 1.7, g: rand(0.4, 0.75), b: 0.06 });
            if (Math.random() < 0.35) fx.smoke.emit({ x: s.p.x, y: s.p.y + 0.2, z: s.p.z, vy: rand(0.6, 1.2), life: rand(0.8, 1.5), s0: 0.15, s1: 0.8, a: 0.5, r: 0.06, g: 0.05, b: 0.05 });
          }
        }
        const lit = s.burn ? 0 : Math.max(0, 1 - s.age / 1.6) * (Math.random() < 0.12 ? 0.2 : 1);
        mesh.setMatrixAt(n, _m.compose(s.p, s.q, _s.setScalar(s.scale)));
        mesh.setColorAt(n, s.color);
        iFx.setXYZW(n, s.glow[0] * lit, s.glow[1] * lit, s.glow[2] * lit, fade);
        n++;
      }
      mesh.count = n;
      if (!n) continue;
      mesh.instanceMatrix.needsUpdate = mesh.instanceColor.needsUpdate = iFx.needsUpdate = true;
    }
  }

  clear() {
    for (const pool of this.list) {
      for (const s of pool.slots) s.live = false;
      pool.mesh.count = pool.next = 0;
    }
  }
}
