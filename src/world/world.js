import * as THREE from 'three';
import { Builder, cyl, rbox, torus, limb } from '../render/builder.js';
import { toTexture } from '../render/textures.js';
import { grounded } from '../render/surface.js';
import { contactShadows, Motes } from './atmosFx.js';
import { Collision } from './collision.js';
import { createSky, FOG_COLOR, SUN_DIR } from './sky.js';
import { QuantumProps } from './quantumProps.js';
import { seeded, matrix, TAU } from '../core/utils.js';

// [centerX, centerZ, width, depth, floors, material]
const BUILDINGS = [
  [18, -20, 12, 15, 4, 'concrete'], [36.5, -16.5, 15, 11, 3, 'brick'], [21, -39, 14, 10, 5, 'concrete'], [40, -36.5, 12, 15, 4, 'brick'],
  [-19, -21, 13, 14, 5, 'brick'], [-37, -16, 14, 10, 3, 'concrete'], [-20, -39.5, 12, 11, 3, 'concrete'], [-40, -37, 13, 14, 5, 'concrete'],
  [19, 21, 13, 14, 3, 'brick'], [37.5, 17, 13, 12, 5, 'concrete'], [22, 39, 14, 12, 4, 'concrete'], [41, 38, 11, 13, 3, 'brick'],
  [-18.5, 20, 12, 13, 4, 'concrete'], [-37, 16.5, 14, 11, 4, 'brick'], [-21, 39.5, 15, 11, 3, 'brick'], [-41, 38, 11, 14, 5, 'concrete'],
];

export const SPAWNS = [[0, -46], [-6, -44], [7, -45], [46, 0], [46, -5], [-46, 1], [-46, 5], [31, -30], [-30, -29], [30, 29], [-30, 29]];
export const FIRES = [
  [-8.6, 0.3, 29.5, 1.0], [10.5, 0.3, -9, 1.2], [-24, 0.3, -4.5, 1.1], [27, 0.3, 4.8, 0.9], [3.5, 0.3, -37, 1.4],
  [-11.6, 7.2, -19, 1.1], [11.7, 3.9, 23, 0.9], [-30, 0.3, 30, 1.0], [31, 0.3, -31.5, 0.8],
];

export class World {
  constructor(scene, mats) {
    this.scene = scene;
    this.mats = mats;
    this.collision = new Collision();
    this.coverPoints = [];
    this.rng = seeded(1337);
    this.root = new THREE.Group();
    scene.add(this.root);

    this.sky = createSky();
    scene.add(this.sky);
    scene.fog = new THREE.FogExp2(FOG_COLOR, 0.0112);

    this.lights();
    const b = new Builder();
    this.ground(b);
    for (const def of BUILDINGS) this.building(b, ...def);
    this.perimeter(b);
    this.skyline(b);
    this.props(b);
    b.build(this.root);
    this.quantum = new QuantumProps(this.root, this.collision, mats);
    this.rubble();
    this.fireLights();
    this.root.add(contactShadows(this.collision.boxes));
    this.motes = new Motes();
    this.root.add(this.motes.points);
  }

  lights() {
    // warm low sun against a cool sky fill: the teal/orange split starts in the lighting
    this.scene.add(new THREE.HemisphereLight(0x96aace, 0x553a28, 1.4));
    const sun = new THREE.DirectionalLight(0xffa258, 4.1);
    sun.position.copy(SUN_DIR).multiplyScalar(90);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    const c = sun.shadow.camera;
    c.left = -62; c.right = 62; c.top = 62; c.bottom = -62; c.near = 10; c.far = 200;
    sun.shadow.bias = -0.00025;
    sun.shadow.normalBias = 0.045;
    sun.shadow.radius = 1.6;
    this.scene.add(sun, sun.target);
    this.sun = sun;
    const fill = new THREE.DirectionalLight(0x5f94cc, 1.15);
    fill.position.set(40, 30, -30);
    this.scene.add(fill);
  }

  ground(b) {
    const m = this.mats;
    const asphalt = new THREE.PlaneGeometry(240, 240);
    const uv = asphalt.attributes.uv;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 24, uv.getY(i) * 24);
    b.add(m.asphalt, asphalt, 0, 0, 0, -Math.PI / 2, 0, 0);
    // sidewalks under every building, plus the core plaza
    for (const [x, z, w, d] of BUILDINGS) b.box(m.paving, w + 3, 0.12, d + 3, x, 0.0, z, { tint: 0xbbb2a8 });
    b.add(m.paving, flatRing(0.1, 11, 8), 0, 0.025, 0, 0, Math.PI / 8, 0);
    // faded lane markings
    for (let z = -47; z < 48; z += 5) if (Math.abs(z) > 12) b.box(m.concrete, 0.22, 0.02, 2.3, 0, 0.012, z, { tint: 0xe0b768 });
    for (let x = -47; x < 48; x += 5) if (Math.abs(x) > 12) b.box(m.concrete, 2.3, 0.02, 0.22, x, 0.012, 0, { tint: 0xe0b768 });
    // craters
    const r = this.rng;
    for (const [x, z, s] of [[4, 24, 1.8], [-14, 5, 1.4], [13, -33, 2.1], [-5, -26, 1.2], [33, 2, 1.6], [-33, -3, 1.9]]) {
      b.add(m.char, new THREE.CircleGeometry(s, 18), x, 0.02, z, -Math.PI / 2, 0, 0);
      for (let i = 0; i < 18; i++) {
        const a = (i / 18) * TAU, rr = s * r.range(0.95, 1.15);
        b.box(m.asphalt, r.range(0.4, 0.9), 0.12, r.range(0.25, 0.6), x + Math.cos(a) * rr, 0.07, z + Math.sin(a) * rr, { ry: -a, rz: r.range(0.15, 0.5) });
      }
    }
  }

  /** Ruined multi-storey shell: pillars, slabs and sills with blown-out sections. */
  building(b, cx, cz, w, d, floors, matName, solid = true) {
    const m = this.mats, r = this.rng, mat = m[matName];
    const fh = 3.3;
    const tint = r.pick([0xffffff, 0xd9cfc2, 0xc2b4a8, 0xefe0cc, 0xb9bcc0]);
    if (solid) this.collision.add(cx, cz, w, d, floors * fh);
    const dmgX = r.range(-0.5, 0.5), dmgZ = r.range(-0.5, 0.5);
    const faces = [
      { len: w, nx: 0, nz: 1 }, { len: w, nx: 0, nz: -1 }, { len: d, nx: 1, nz: 0 }, { len: d, nx: -1, nz: 0 },
    ];
    for (const f of faces) {
      const bays = Math.max(2, Math.round(f.len / 3.1)), bw = f.len / bays;
      const ox = cx + (f.nx * (w - 0.5)) / 2, oz = cz + (f.nz * (d - 0.5)) / 2;
      const tx = f.nz ? 1 : 0, tz = f.nx ? 1 : 0;
      const put = (mm, along, y, lw, h, depth, extra = {}, out = 0) => {
        const x = ox + tx * along + f.nx * out, z = oz + tz * along + f.nz * out;
        b.box(mm, f.nz ? lw : depth, h, f.nz ? depth : lw, x, y, z, { tint, ...extra });
      };
      const height = [];
      for (let i = 0; i <= bays; i++) {
        const a = -f.len / 2 + i * bw;
        const px = (ox + tx * a - cx) / w, pz = (oz + tz * a - cz) / d;
        const near = Math.max(0, 1 - Math.hypot(px - dmgX, pz - dmgZ));
        height.push(Math.max(1.15, floors - near * floors * 0.75 - r.range(-0.15, 0.9)));
      }
      for (let i = 0; i <= bays; i++) {
        const a = -f.len / 2 + i * bw, h = height[i] * fh;
        const aa = Math.max(-f.len / 2 + 0.3, Math.min(f.len / 2 - 0.3, a));
        put(mat, aa, h / 2, 0.6, h, 0.55);
        if (r() < 0.8) put(m.concrete, aa + r.range(-0.1, 0.1), h + 0.2, 0.3, r.range(0.3, 0.9), 0.3, { rz: r.range(-0.4, 0.4) });
        for (let k = 0; k < 2; k++) put(m.rust, aa + r.range(-0.2, 0.2), h + 0.45, 0.04, r.range(0.5, 1.3), 0.04, { rx: r.range(-0.7, 0.7), rz: r.range(-0.7, 0.7) });
      }
      for (let i = 0; i < bays; i++) {
        const a = -f.len / 2 + (i + 0.5) * bw;
        const top = Math.min(height[i], height[i + 1]);
        for (let fl = 0; fl < Math.ceil(top); fl++) {
          const y = fl * fh, frac = Math.min(1, top - fl);
          if (frac < 0.25) break;
          const broken = r() < 0.1;
          // floor slab edge
          if (fl > 0) put(m.concrete, a, y, bw, 0.36, 0.75, { rz: r() < 0.07 ? r.range(-0.2, 0.2) : 0 }, 0.08);
          // sill wall
          const sill = fl === 0 ? 1.0 : 0.95;
          if (!broken) put(mat, a, y + sill / 2 + 0.1, bw - 0.55, sill * Math.min(1, frac * 2), 0.38);
          else put(mat, a + r.range(-0.5, 0.5), y + 0.35, bw * 0.4, 0.55, 0.38, { rz: r.range(-0.3, 0.3) });
          if (frac > 0.85 && !broken) {
            put(mat, a, y + fh - 0.38, bw - 0.55, 0.55, 0.38);
            if (r() < 0.65) {
              const side = (bw - 0.6) / 2 - 0.2;
              put(mat, a - side, y + 1.9, 0.42, 1.75, 0.34);
              put(mat, a + side, y + 1.9, 0.42, 1.75, 0.34);
              put(m.char, a, y + 1.9, 0.07, 1.75, 0.08);
              if (r() < 0.5) put(m.char, a, y + 2.1, bw - 1.4, 0.07, 0.08);
            }
            if (r() < 0.28) put(m.char, a, y + 2.75, bw - 0.7, r.range(0.2, 0.7), 0.04, { tint: 0xffffff }, 0.22);
            if (fl === 0 && r() < 0.3) put(m.rust, a, y + 2.0, bw - 0.7, 1.7, 0.1, {}, -0.05);
          }
        }
      }
    }
    // dark interior mass so windows read as depth
    const inner = Math.max(1, floors - 2.2) * fh;
    b.box(m.void, w - 1.5, inner, d - 1.5, cx, inner / 2, cz);
    for (let i = 0; i < 7; i++) {
      const sw = r.range(1.5, w * 0.45), sd = r.range(1.5, d * 0.45);
      b.box(m.concrete, sw, 0.25, sd, cx + r.range(-1, 1) * (w - sw) * 0.45, r.int(1, Math.max(1, floors - 1)) * fh + r.range(-0.2, 0.2),
        cz + r.range(-1, 1) * (d - sd) * 0.45, { rx: r.range(-0.22, 0.22), rz: r.range(-0.22, 0.22), tint });
    }
  }

  perimeter(b) {
    const r = this.rng;
    for (let side = 0; side < 4; side++) {
      let p = -62;
      while (p < 62) {
        const len = r.range(9, 15), floors = r.int(3, 6), mat = r() < 0.5 ? 'brick' : 'concrete';
        const streetGap = Math.abs(p + len / 2) < 10;
        const off = streetGap ? 66 : 55;
        const c = p + len / 2;
        if (side < 2) this.building(b, c, side ? off : -off, len - 0.3, 9, floors, mat, false);
        else this.building(b, side === 2 ? off : -off, c, 9, len - 0.3, floors, mat, false);
        p += len;
      }
    }
    // barricades closing the streets at the map edge
    const m = this.mats;
    for (const [x, z, horiz] of [[0, -50, 1], [0, 50, 1], [-50, 0, 0], [50, 0, 0]]) {
      for (let i = -11; i <= 11; i += 1.6) {
        const px = x + (horiz ? i : r.range(-0.4, 0.4)), pz = z + (horiz ? r.range(-0.4, 0.4) : i);
        b.box(m.rust, 1.7, r.range(1.4, 3), 1.3, px, 0.9, pz, { ry: r.range(-0.4, 0.4), rz: r.range(-0.15, 0.15) });
        b.box(m.concrete, 2, 0.25, 0.8, px, r.range(0.4, 2.2), pz, { ry: r.range(0, 3), rz: r.range(-0.7, 0.7) });
      }
    }
  }

  skyline(b) {
    const m = this.mats, r = this.rng;
    const far = new THREE.MeshStandardMaterial({ color: 0x2c211f, roughness: 1, vertexColors: true });
    far.userData.noShadow = true;
    for (let i = 0; i < 90; i++) {
      const a = (i / 90) * TAU + r.range(-0.03, 0.03), dist = r.range(78, 125);
      const x = Math.cos(a) * dist, z = Math.sin(a) * dist, w = r.range(6, 13), h = r.range(10, 38);
      b.box(far, w, h * 0.7, w, x, h * 0.35, z, { ry: -a });
      for (let k = 0; k < 6; k++) {
        const hh = r.range(2, h * 0.45);
        b.box(far, r.range(0.6, w * 0.35), hh, r.range(0.6, 2), x + r.range(-0.45, 0.45) * w, h * 0.7 + hh / 2, z + r.range(-0.45, 0.45) * w, { ry: -a });
      }
      if (r() < 0.45) for (let k = 0; k < 7; k++) b.box(m.ember, 0.35, 0.5, 0.35, x - Math.cos(a) * (w * 0.52), r.range(2, h * 0.6), z - Math.sin(a) * (w * 0.52) + r.range(-2, 2), { tint: 0x704030 });
    }
  }

  props(b) {
    this.glassMat = new THREE.MeshStandardMaterial({ color: 0x0a0c0f, roughness: 0.25, metalness: 0.6, vertexColors: true });
    // sandbag walls: [x, z, alongX, count]
    for (const [x, z, ax, n] of [
      [-4.5, 29, 1, 5], [6, 31.5, 1, 4], [7, 13.5, 1, 5], [-7.5, 14, 1, 4], [-6, -17, 1, 5], [7.5, -21, 1, 4], [0, -30, 1, 4],
      [15, 5, 0, 5], [-16, -5, 0, 5], [29, -4, 0, 4], [-31, 4.5, 0, 4], [12.5, -2, 0, 3], [-12.5, 2.5, 0, 3],
    ]) this.sandbags(b, x, z, ax, n);
    for (const [x, z, ry] of [
      [-8, 33, 0.35], [8.5, 20, 1.62], [-5, -35, 1.45], [9, -29, 0.08], [-22, 3.5, 0.05], [23, -3.8, -0.1], [38, 4, 1.7], [-40, -3.5, 1.5], [3, 44, 1.5], [-31, -29.5, 0.2],
    ]) this.car(b, x, z, ry);
    // jersey barriers
    for (const [x, z, ax] of [
      [-3, 11.5, 1], [3.5, -12, 1], [11, 8.5, 0], [-11, -8.5, 0], [-9, 41, 1], [10, 39, 0], [20, 1, 0], [-27, -1.5, 0], [2, -41, 1], [43, -3, 0], [-9, -31, 0], [10, 28, 0],
    ]) this.barrier(b, x, z, ax);
    for (const [x, z] of [[-10.6, 23], [-10, 24], [10.4, -24], [28, 12.5], [-28, -12], [11, 35], [-3, -44], [44, 8], [-27, 28], [29, -26]]) this.barrel(b, x, z);
    for (const [x, z] of [[11, 14], [10.2, 13], [-11, -34], [-29, 10], [30, -10], [-9.8, 36.5]]) this.crate(b, x, z);
    for (const [x, z, lean] of [[-10.5, 31, 0.05], [10.5, 9, 0.22], [-10.5, -12, -0.4], [10.5, -38, 0.08], [24, 8.5, 0.12], [-25, -8.5, -0.1], [-10.5, 8, 0], [10.5, 44, -0.15]]) this.pole(b, x, z, lean);
  }

  sandbags(b, x, z, alongX, n) {
    const m = this.mats, r = this.rng;
    const bag = rbox(0.78, 0.27, 0.48, 0.13, 2);
    for (let row = 0; row < 4; row++) {
      for (let i = 0; i < n - (row % 2); i++) {
        const a = (i - (n - 1 - (row % 2)) / 2) * 0.74;
        b.add(m.cloth, bag, x + (alongX ? a : r.range(-0.04, 0.04)), 0.13 + row * 0.25, z + (alongX ? r.range(-0.04, 0.04) : a),
          r.range(-0.05, 0.05), (alongX ? 0 : Math.PI / 2) + r.range(-0.09, 0.09), r.range(-0.06, 0.06), 1, 1, 1, r.pick([0xffffff, 0xd8cbb0, 0xb9ad92, 0xa9a58a]));
      }
    }
    const len = n * 0.74;
    this.collision.add(x, z, alongX ? len : 0.55, alongX ? 0.55 : len, 1.05, 0, 'sandbag');
    for (const s of [-1, 1]) this.coverPoints.push(new THREE.Vector3(x + (alongX ? 0 : s * 0.95), 0, z + (alongX ? s * 0.95 : 0)));
  }

  car(b, x, z, ry) {
    const m = this.mats, r = this.rng;
    const shape = new THREE.Shape();
    const pts = [[-2.15, 0.35], [2.15, 0.35], [2.2, 0.85], [1.35, 1.02], [0.7, 1.55], [-0.85, 1.58], [-1.45, 1.05], [-2.18, 0.98]];
    pts.forEach(([px, py], i) => (i ? shape.lineTo(px, py) : shape.moveTo(px, py)));
    const body = new THREE.ExtrudeGeometry(shape, { depth: 1.7, bevelEnabled: true, bevelSize: 0.08, bevelThickness: 0.08, bevelSegments: 2 });
    body.translate(0, 0, -0.85);
    const tint = r.pick([0xffffff, 0x8f9aa5, 0xb08a70, 0x777068]);
    const roll = r.range(-0.06, 0.06);
    b.add(m.rust, body, x, 0, z, roll, ry, 0, 1, 1, 1, tint);
    const local = (lx, ly, lz) => [x + Math.cos(ry) * lx + Math.sin(ry) * lz, ly, z - Math.sin(ry) * lx + Math.cos(ry) * lz];
    for (const lz of [-0.945, 0.945]) {
      for (const [lx, w] of [[0.35, 0.62], [-0.55, 0.8]]) b.box(this.glassMat, w, 0.36, 0.03, ...local(lx, 1.26, lz), { ry });
      for (const lx of [-1.4, 1.4]) {
        const [px, py, pz] = local(lx, 0.36, lz * 0.92);
        b.add(m.char, torus(0.28, 0.12, 8, 16), px, py, pz, 0, ry, 0);
        b.add(m.rust, cyl(0.18, 0.18, 0.2, 10), px, py, pz, Math.PI / 2, 0, -ry);
      }
    }
    b.box(m.char, 1.0, 0.04, 1.5, ...local(1.75, 1.0, 0), { ry, rz: -0.18 });
    b.add(m.char, new THREE.CircleGeometry(2.9, 20), x, 0.022 + r() * 0.004, z, -Math.PI / 2, 0, 0);
    const c = Math.abs(Math.cos(ry)), s = Math.abs(Math.sin(ry));
    this.collision.add(x, z, 4.3 * c + 1.8 * s, 4.3 * s + 1.8 * c, 1.35, 0, 'car');
    for (const side of [-1, 1]) this.coverPoints.push(new THREE.Vector3(...local(0, 0, side * 1.8)));
  }

  barrier(b, x, z, alongX) {
    const s = new THREE.Shape();
    [[-0.34, 0], [0.34, 0], [0.34, 0.18], [0.15, 0.42], [0.12, 1.02], [-0.12, 1.02], [-0.15, 0.42], [-0.34, 0.18]]
      .forEach(([px, py], i) => (i ? s.lineTo(px, py) : s.moveTo(px, py)));
    const g = new THREE.ExtrudeGeometry(s, { depth: 2.4, bevelEnabled: false });
    g.translate(0, 0, -1.2);
    b.add(this.mats.concrete, g, x, 0, z, 0, alongX ? Math.PI / 2 : 0, 0, 1, 1, 1, 0xd8d0c4);
    for (let k = -2; k <= 2; k++) b.box(this.mats.rust, alongX ? 0.25 : 0.27, 0.14, alongX ? 0.27 : 0.25, x + (alongX ? k * 0.48 : 0), 0.8, z + (alongX ? 0 : k * 0.48), { tint: 0xffc050 });
    this.collision.add(x, z, alongX ? 2.4 : 0.5, alongX ? 0.5 : 2.4, 1.02, 0, 'barrier');
    for (const side of [-1, 1]) this.coverPoints.push(new THREE.Vector3(x + (alongX ? 0 : side), 0, z + (alongX ? side : 0)));
  }

  barrel(b, x, z) {
    const m = this.mats, tint = this.rng.pick([0xffffff, 0xff8866, 0x889977]);
    b.add(m.rust, cyl(0.4, 0.4, 1.1, 16), x, 0.55, z, 0, 0, 0, 1, 1, 1, tint);
    for (const y of [0.08, 0.4, 0.75, 1.08]) b.add(m.steel, torus(0.405, 0.025, 6, 20), x, y, z, Math.PI / 2, 0, 0);
    this.collision.add(x, z, 0.8, 0.8, 1.12);
  }

  crate(b, x, z) {
    const m = this.mats, ry = this.rng.range(-0.2, 0.2);
    b.box(m.cloth, 0.95, 0.75, 0.95, x, 0.375, z, { ry, tint: 0x6d7650, uv: 0.8 });
    for (const y of [0.12, 0.63]) b.box(m.steel, 1.0, 0.08, 1.0, x, y, z, { ry });
    this.collision.add(x, z, 0.95, 0.95, 0.75);
  }

  pole(b, x, z, lean) {
    const m = this.mats;
    const top = [x + Math.sin(lean) * 6.5, Math.cos(lean) * 6.5, z];
    limb(b, m.steel, [x, 0, z], top, 0.14, 0.09);
    const dir = x > 0 ? -1 : 1;
    const end = [top[0] + dir * 1.4, top[1] + 0.15, z];
    limb(b, m.steel, top, end, 0.07);
    b.box(m.steel, 0.6, 0.18, 0.32, end[0], end[1], z);
    let prev = top;
    for (let i = 1; i <= 8; i++) {
      const t = i / 8, p = [top[0] + this.rng.range(-0.05, 0.05), top[1] * (1 - t * t * 0.8), z + t * 4.5];
      limb(b, m.char, prev, p, 0.015); prev = p;
    }
    this.collision.add(x, z, 0.35, 0.35, 5);
  }

  /** Instanced debris: heaps at building bases and scattered litter. */
  rubble() {
    const r = this.rng, m = this.mats;
    const chunk = new THREE.DodecahedronGeometry(0.5, 0);
    const p = chunk.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const k = 1 + 0.35 * Math.sin(p.getX(i) * 17.3 + p.getY(i) * 9.1 + p.getZ(i) * 13.7);
      p.setXYZ(i, p.getX(i) * k, p.getY(i) * k * 0.75, p.getZ(i) * k);
    }
    chunk.computeVertexNormals();
    const slab = new THREE.BoxGeometry(1, 0.18, 0.7);
    const rod = new THREE.CylinderGeometry(0.018, 0.018, 1, 5);
    const paper = new THREE.PlaneGeometry(0.2, 0.28).rotateX(-Math.PI / 2);
    const sets = [
      [chunk, m.concrete, []], [chunk, m.brick, []], [slab, m.concrete, []], [rod, m.rust, []],
      [paper, new THREE.MeshStandardMaterial({ color: 0x9d927f, roughness: 1, side: THREE.DoubleSide }), []],
    ];
    const add = (set, x, y, z, s, flat = false) => {
      const rx = flat ? 0 : r.range(-0.6, 0.6), rz = flat ? 0 : r.range(-0.6, 0.6);
      sets[set][2].push(matrix(x, y, z, set === 3 ? r.range(0.4, 1.5) : rx, r.range(0, TAU), rz, s).clone());
    };
    const heap = (x, z, rad, count) => {
      for (let i = 0; i < count; i++) {
        const a = r() * TAU, d = Math.sqrt(r()) * rad, s = r.range(0.1, 0.55) * (1 - (d / rad) * 0.5);
        const px = x + Math.cos(a) * d, pz = z + Math.sin(a) * d, y = Math.max(0, 1 - d / rad) * rad * 0.28 * r() + s * 0.2;
        add(r() < 0.65 ? 0 : 1, px, y, pz, s);
        if (i % 6 === 0) add(2, px, y + 0.15, pz, r.range(0.5, 1.4));
        if (i % 9 === 0) add(3, px, y + 0.35, pz, r.range(0.7, 1.7));
      }
    };
    for (const [cx, cz, w, d] of BUILDINGS) {
      for (let i = 0; i < 6; i++) {
        const side = r.int(0, 3), t = r.range(-0.55, 0.55);
        const x = cx + (side < 2 ? t * w : (side === 2 ? 1 : -1) * (w / 2 + 0.2));
        const z = cz + (side < 2 ? (side ? 1 : -1) * (d / 2 + 0.2) : t * d);
        heap(x, z, r.range(0.9, 2.1), r.int(22, 48));
      }
    }
    for (let i = 0; i < 1700; i++) add(r() < 0.7 ? 0 : 1, r.range(-49, 49), 0.02, r.range(-49, 49), r.range(0.04, 0.2) * (r() < 0.04 ? 1.8 : 1));
    for (let i = 0; i < 350; i++) add(4, r.range(-47, 47), r.range(0.13, 0.16), r.range(-47, 47), r.range(0.7, 1.4), true);
    for (let i = 0; i < 40; i++) heap(r.range(-48, 48), r() < 0.5 ? r.range(-48, -45) : r.range(45, 48), 1.2, 10);
    const col = new THREE.Color();
    for (const [geo, mat, list] of sets) {
      const inst = new THREE.InstancedMesh(geo, mat === m.concrete || mat === m.brick || mat === m.rust ? plain(mat) : mat, list.length);
      list.forEach((mx, i) => {
        inst.setMatrixAt(i, mx);
        inst.setColorAt(i, col.setScalar(r.range(0.55, 1.05)));
      });
      inst.castShadow = geo !== paper;
      inst.receiveShadow = true;
      this.root.add(inst);
    }
    this.graffiti();
  }

  graffiti() {
    const paint = (text, color, x, y, z, ry, w = 6) => {
      const c = document.createElement('canvas'); c.width = 1024; c.height = 256;
      const g = c.getContext('2d');
      g.font = '900 128px Impact, "Arial Black", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillStyle = color; g.shadowColor = color; g.shadowBlur = 10; g.fillText(text, 512, 128, 980);
      const rng = seeded(text.length * 31);
      for (let i = 0; i < 60; i++) g.fillRect(rng() * 1000, 150 + rng() * 40, 3, rng() * 60);
      g.globalCompositeOperation = 'destination-out';
      for (let i = 0; i < 1500; i++) g.fillRect(rng() * 1024, rng() * 256, rng() * 9, rng() * 4);
      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, w / 4), new THREE.MeshStandardMaterial({ map: toTexture(c, { repeat: false }), transparent: true, roughness: 1, depthWrite: false }));
      mesh.position.set(x, y, z); mesh.rotation.y = ry;
      this.root.add(mesh);
    };
    // billboards hung on facades
    paint('HODL THE LINE', '#f7931a', -12.42, 3.4, 20, Math.PI / 2, 8);
    paint('NOT YOUR KEYS', '#e8dcc4', 12.42, 3.4, 20, -Math.PI / 2, 7);
    paint('SUBMIT TO THE SINGULARITY', '#d01c14', 11.95, 3.5, -19, -Math.PI / 2, 9);
    paint('21 MILLION STRONG', '#f7931a', -12.45, 3.4, -21, Math.PI / 2, 8);
  }

  fireLights() {
    const m = this.mats, r = this.rng;
    const b = new Builder();
    for (const [x, y, z, s] of FIRES) {
      for (let i = 0; i < 14; i++) b.box(m.char, r.range(0.5, 1.1) * s, 0.1, 0.13, x + r.range(-0.5, 0.5) * s, y - 0.2 + r() * 0.2, z + r.range(-0.5, 0.5) * s, { ry: r() * 3, rz: r.range(-0.5, 0.5) });
      for (let i = 0; i < 10; i++) b.box(m.ember, 0.12, 0.06, 0.12, x + r.range(-0.55, 0.55) * s, y - 0.22 + r() * 0.12, z + r.range(-0.55, 0.55) * s, { ry: r() * 3, tint: 0xa8a098 });
    }
    b.build(this.root, { cast: false });
    this.lightsFire = FIRES.slice(0, 5).map(([x, y, z, s]) => {
      const l = new THREE.PointLight(0xff651a, 20 * s, 18, 1.8);
      l.position.set(x, y + 1.6, z);
      l.userData.base = 20 * s;
      this.scene.add(l);
      return l;
    });
  }

  /** Resizes the sun's shadow map; the old one is freed and rebuilt on the next frame. */
  setShadowSize(size) {
    const s = this.sun.shadow;
    if (s.mapSize.x === size) return;
    s.mapSize.set(size, size);
    s.normalBias = 0.045 * (2048 / size); // bigger texels need more offset to stay free of acne
    s.map?.depthTexture?.dispose();
    s.map?.dispose();
    s.map = null;
  }

  /** How many of the fires also cast light. Changing the count recompiles shaders, so only the menu setting does. */
  setFireLights(count) {
    this.lightsFire.forEach((l, i) => { l.visible = i < count; });
  }

  update(t, camera) {
    this.sky.position.copy(camera.position);
    this.sky.material.uniforms.time.value = t;
    this.quantum.update(t);
    this.motes.update(t);
    this.lightsFire.forEach((l, i) => {
      l.intensity = l.userData.base * (0.8 + 0.2 * Math.sin(t * 11 + i * 3) + 0.15 * Math.sin(t * 27 + i) + Math.random() * 0.08);
    });
  }
}

function flatRing(inner, outer, seg) {
  const g = new THREE.RingGeometry(inner, outer, seg, 1);
  g.rotateX(-Math.PI / 2);
  const p = g.attributes.position, uv = g.attributes.uv;
  for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / 5, p.getZ(i) / 5);
  return g;
}

const plainCache = new Map();
function plain(mat) {
  if (!plainCache.has(mat)) { const c = mat.clone(); c.vertexColors = false; c.userData = {}; grounded(c); plainCache.set(mat, c); }
  return plainCache.get(mat);
}

export { BUILDINGS };
