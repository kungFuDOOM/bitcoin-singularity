import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { Builder, rbox, cyl, torus, limb } from '../render/builder.js';
import { toTexture } from '../render/textures.js';
import { Atlas } from '../render/atlas.js';
import { TAU } from '../core/utils.js';
import { BOUNDS } from './layout.js';

const SIGN_PX = 1024;
const CYAN = '#46e8ff', VIOLET = '#b070ff', RED = '#ff4a5c', AMBER = '#ffb23a';

// text lines, colour, [x, y, z], yaw, width, height, posts
const SIGNS = [
  // facades looking down the north-south avenue, which the player faces from the start
  { lines: ['SHA-256 BREACH', 'IN PROGRESS'], color: RED, at: [18, 8.8, -12.05], ry: 0, w: 9.6, h: 3.1, tag: '⚠ SINGULARITY NETWORK' },
  { lines: ['DECRYPTING', 'BITCOIN'], color: CYAN, at: [-19, 10.2, -13.55], ry: 0, w: 9.2, h: 3.3, tag: 'Q-CORE // 4096 QUBITS' },
  { lines: ['QUBIT FARM'], color: VIOLET, at: [12.05, 6.9, 20.5], ry: -Math.PI / 2, w: 7.4, h: 1.9 },
  { lines: ['QUANTUM COMPUTE'], color: CYAN, at: [-11.95, 7.0, 20], ry: Math.PI / 2, w: 8.4, h: 1.7 },
  { lines: ['ENTANGLED'], color: VIOLET, at: [-12.05, 6.8, -21], ry: Math.PI / 2, w: 6.6, h: 1.8 },
  // free-standing boards flanking the plaza
  { lines: ['Q-CORE ONLINE'], color: CYAN, at: [-10.9, 3.9, 4.6], ry: 0.55, w: 5.2, h: 1.5, posts: true },
  { lines: ['PRIVATE KEYS:', '12% RECOVERED'], color: AMBER, at: [10.9, 4.0, 4.4], ry: -0.55, w: 5.4, h: 2.2, posts: true, live: true },
  { lines: ['SHA-256 BREACH', 'IN PROGRESS'], color: RED, at: [-10.9, 4.5, -11], ry: 0.4, w: 5.2, h: 2, posts: true },
  { lines: ['DECRYPTING BITCOIN'], color: CYAN, at: [0, 5.6, 48.4], ry: Math.PI, w: 11, h: 1.9, posts: true },
  { lines: ['QUBIT FARM'], color: VIOLET, at: [48.2, 5.4, 0], ry: -Math.PI / 2, w: 8, h: 2, posts: true },
  { lines: ['Q-CORE ONLINE'], color: CYAN, at: [-48.2, 5.4, 0], ry: Math.PI / 2, w: 9, h: 2, posts: true },
  // along the push north
  { lines: ['HASH RATE', '600 EH/S'], color: CYAN, at: [-7.9, 6.6, -63], ry: Math.PI / 2, w: 7, h: 2.6 },
  { lines: ['MEMPOOL FULL', '180K UNCONFIRMED'], color: AMBER, at: [22, 4.8, -74.5], ry: 0, w: 6, h: 2.2, posts: true },
  { lines: ['HALVING IN PROGRESS'], color: RED, at: [0, 10.8, -116.6], ry: 0, w: 11, h: 1.8 },
  { lines: ['COLD STORAGE'], color: CYAN, at: [-8.9, 5.4, -157], ry: Math.PI / 2, w: 6.4, h: 1.6 },
  { lines: ['ORPHANED', 'BLOCKS'], color: VIOLET, at: [6, 4.6, -191], ry: 0, w: 5.6, h: 2.2, posts: true },
  { lines: ['CORE GATE'], color: RED, at: [0, 15.6, -208.4], ry: 0, w: 12, h: 2.6, tag: '⚠ SINGULARITY PERIMETER' },
  { lines: ['Q-CORE ONLINE'], color: CYAN, at: [-31, 4, -214], ry: 0.55, w: 5.2, h: 1.5, posts: true },
  { lines: ['KEYS ALMOST', 'RECOVERED'], color: RED, at: [31, 4.2, -214], ry: -0.55, w: 5.4, h: 2.2, posts: true },
];
// [x, z, yaw, lean, lift]
const CHANDELIERS = [
  [-6.4, 21.5, 0.35, 1.37, 0.98], [7.4, -35.8, 2.5, 1.43, 0.97], [-26.5, 3.2, -1.2, 1.4, 0.97],
  [26, -134, 0.9, 1.4, 0.97], [18, -180, -0.7, 1.42, 0.97], [-17, -228, 1.9, 1.4, 0.97],
];

function paintSign(canvas, def, lines) {
  const g = canvas.getContext('2d'), W = canvas.width, H = canvas.height;
  g.clearRect(0, 0, W, H);
  g.fillStyle = '#07060f'; g.fillRect(0, 0, W, H);
  // scanlines and a faint field of code behind the lettering
  g.font = '18px "Courier New", monospace'; g.textAlign = 'left'; g.textBaseline = 'top';
  g.fillStyle = def.color; g.globalAlpha = 0.13;
  for (let y = 6, k = 3; y < H; y += 22) {
    let s = '';
    for (let i = 0; i < 100; i++) { k = (k * 73 + 29) % 251; s += '0123456789ABCDEF '[k % 17]; }
    g.fillText(s, 8, y);
  }
  g.globalAlpha = 0.09;
  for (let y = 0; y < H; y += 6) g.fillRect(0, y, W, 2);
  g.globalAlpha = 1;
  g.strokeStyle = def.color; g.lineWidth = 7; g.shadowColor = def.color; g.shadowBlur = 18;
  g.strokeRect(14, 14, W - 28, H - 28);
  g.textAlign = 'center'; g.textBaseline = 'middle';
  const top = def.tag ? 62 : 30, room = H - top - 26;
  const size = Math.min(150, (room / lines.length) * 0.92);
  g.font = `900 ${size}px Impact, "Barlow Condensed", "Arial Narrow", sans-serif`;
  lines.forEach((t, i) => {
    const y = top + (room / lines.length) * (i + 0.5);
    g.shadowBlur = 24; g.fillStyle = def.color; g.fillText(t, W / 2, y, W - 76);
    g.fillText(t, W / 2, y, W - 76);
    // a hot, nearly white centre to the tubing
    g.shadowBlur = 0; g.globalAlpha = 0.3; g.fillStyle = '#fff'; g.fillText(t, W / 2, y, W - 76); g.globalAlpha = 1;
  });
  if (def.tag) { g.font = 'bold 30px "Courier New", monospace'; g.fillStyle = def.color; g.fillText(def.tag, W / 2, 44, W - 60); }
}

/** Neon quantum signage and wrecked quantum hardware scattered round the city. */
export class QuantumProps {
  /** `stretchAt(z)` is the stretch of map a prop at that z belongs to: { group, b }. */
  constructor(stretchAt, collision, mats, neon) {
    const m = mats, still = SIGNS.filter((d) => !d.live);
    const sizeOf = (def) => [SIGN_PX, Math.round((SIGN_PX * def.h) / def.w)];
    // every sign that never changes shares one texture, so each stretch draws its signs at once
    const atlas = new Atlas(still.map(sizeOf), (g, i) => paintSign(g.canvas, still[i], still[i].lines));
    const shared = new THREE.MeshBasicMaterial({ map: atlas.texture, vertexColors: true });
    const batches = new Map();
    this.signs = [];
    for (const def of SIGNS) {
      const stretch = stretchAt(def.at[2]), frame = stretch.b;
      const [x, y, z] = def.at, c = Math.cos(def.ry), s = Math.sin(def.ry);
      const sign = { def, seed: this.signs.length * 2.3 };
      if (def.live) {
        const canvas = document.createElement('canvas');
        [canvas.width, canvas.height] = sizeOf(def);
        paintSign(canvas, def, def.lines);
        const map = toTexture(canvas, { repeat: false });
        const mat = new THREE.MeshBasicMaterial({ map, color: new THREE.Color(1.25, 1.25, 1.25) });
        const mesh = new THREE.Mesh(new THREE.PlaneGeometry(def.w, def.h), mat);
        mesh.position.set(x, y, z);
        mesh.rotation.y = def.ry;
        stretch.group.add(mesh);
        Object.assign(sign, { canvas, map, mat });
      } else {
        if (!batches.has(stretch)) batches.set(stretch, []);
        const g = atlas.plane(still.indexOf(def), def.w, def.h).rotateY(def.ry).translate(x, y, z);
        batches.get(stretch).push({ sign, g });
      }
      const local = (lx, ly, lz) => [x + c * lx + s * lz, y + ly, z - s * lx + c * lz];
      frame.box(m.steel, def.w + 0.24, def.h + 0.24, 0.16, ...local(0, 0, -0.1), { ry: def.ry });
      if (def.posts) {
        for (const side of [-1, 1]) {
          const px = side * (def.w / 2 - 0.35), foot = local(px, 0, -0.22);
          limb(frame, m.steel, [foot[0], 0, foot[2]], local(px, def.h / 2, -0.22), 0.11, 0.09);
          if (foot[0] > BOUNDS.minX + 2 && foot[0] < BOUNDS.maxX - 2 && foot[2] > BOUNDS.minZ + 2 && foot[2] < BOUNDS.maxZ - 2) collision.add(foot[0], foot[2], 0.3, 0.3, 4);
        }
      } else {
        // brackets tying the board back into the ruin, and a dangling cable
        for (const side of [-1, 1]) limb(frame, m.steel, local(side * def.w * 0.42, def.h / 2, -0.1), local(side * def.w * 0.36, def.h / 2 + 0.5, -0.75), 0.05);
        limb(frame, m.char, local(def.w / 2 - 0.2, -def.h / 2, -0.1), local(def.w / 2 + 0.25, -def.h / 2 - 2.2, -0.2), 0.025);
      }
      this.signs.push(sign);
    }
    for (const [stretch, list] of batches) {
      const g = mergeGeometries(list.map((e) => e.g), false);
      const colors = new THREE.BufferAttribute(new Float32Array(list.length * 4 * 3).fill(1.25), 3).setUsage(THREE.DynamicDrawUsage);
      g.setAttribute('color', colors);
      list.forEach(({ sign }, i) => Object.assign(sign, { colors, first: i * 4 }));
      stretch.group.add(new THREE.Mesh(g, shared));
    }
    this.recovered = 12;
    this.chandeliers(stretchAt, collision, m, neon);
  }

  /** Redraws the live board when the whole-number percentage changes. */
  setRecovered(pct) {
    const n = Math.floor(pct);
    if (n === this.recovered) return;
    this.recovered = n;
    for (const s of this.signs) {
      if (!s.def.live) continue;
      paintSign(s.canvas, s.def, [s.def.lines[0], `${n}% RECOVERED`]);
      s.map.needsUpdate = true;
    }
  }

  /** Toppled dilution refrigerators: the gold tiered "chandelier" out of a quantum computer. */
  chandeliers(stretchAt, collision, m, neon) {
    // one metal for the gold and the copper, told apart by vertex colour
    const metal = new THREE.MeshStandardMaterial({ vertexColors: true, metalness: 0.9, roughness: 0.3, emissive: 0x341a03 });
    const gold = 0xffc552, copper = 0xd9793a, glow = new THREE.Color(0.1, 0.95, 1.35); // the neon doubles it
    // built hanging upright around its own axis, widest flange at the top
    const build = () => {
      const own = new Builder();
      const b = { add: (tint, geo, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) => own.add(tint === glow ? neon : metal, geo, x, y, z, rx, ry, rz, 1, 1, 1, tint) };
      const tiers = [[3.3, 1.1], [2.5, 0.92], [1.72, 0.76], [1.0, 0.6], [0.36, 0.44]];
      tiers.forEach(([y, r], i) => {
        b.add(gold, cyl(r, r, 0.09, 36), 0, y, 0);
        b.add(copper, torus(r, 0.035, 8, 40), 0, y, 0, Math.PI / 2, 0, 0);
        for (let k = 0; k < 14; k++) b.add(copper, cyl(0.035, 0.035, 0.15, 8), Math.cos((k / 14) * TAU) * r * 0.82, y, Math.sin((k / 14) * TAU) * r * 0.82);
        const next = tiers[i + 1];
        if (!next) return;
        const [y1, r1] = next;
        for (let k = 0; k < 4; k++) {
          const a = (k / 4) * TAU + i * 0.4;
          limb(b, gold, [Math.cos(a) * r1 * 0.68, y, Math.sin(a) * r1 * 0.68], [Math.cos(a) * r1 * 0.68, y1, Math.sin(a) * r1 * 0.68], 0.035);
        }
        // looping coax lines between the plates
        for (let k = 0; k < 6; k++) {
          const a = (k / 6) * TAU + i;
          const pts = [[0.42, y], [0.78 - (k % 2) * 0.2, (y + y1) / 2], [0.4, y1]].map(([f, py]) => [Math.cos(a + (py - y) * 0.5) * r1 * f * 1.15, py, Math.sin(a + (py - y) * 0.5) * r1 * f * 1.15]);
          limb(b, k % 3 ? copper : gold, pts[0], pts[1], 0.018);
          limb(b, k % 3 ? copper : gold, pts[1], pts[2], 0.018);
        }
        b.add(copper, cyl(0.09, 0.09, y - y1, 12), 0, (y + y1) / 2, 0);
        b.add(copper, torus(r1 * 0.34, 0.03, 6, 24), 0, (y + y1) / 2 - 0.08, 0, Math.PI / 2, 0, 0);
        b.add(copper, torus(r1 * 0.34, 0.03, 6, 24), 0, (y + y1) / 2 + 0.08, 0, Math.PI / 2, 0, 0);
      });
      // the chip package at the cold end, still faintly alive
      b.add(gold, cyl(0.2, 0.2, 0.34, 16), 0, 0.08, 0);
      b.add(glow, torus(0.215, 0.022, 6, 28), 0, 0.12, 0, Math.PI / 2, 0, 0);
      b.add(glow, rbox(0.17, 0.035, 0.17, 0.01, 1), 0, -0.11, 0);
      b.add(glow, torus(0.45, 0.012, 5, 36), 0, 0.37 + 0.06, 0, Math.PI / 2, 0, 0);
      return own;
    };
    for (const [x, z, yaw, lean, lift] of CHANDELIERS) {
      const b = stretchAt(z).b;
      // lie it on its side, resting on the rims of the wide plates
      const place = new THREE.Matrix4().makeRotationY(yaw).setPosition(x, 0, z)
        .multiply(new THREE.Matrix4().makeRotationZ(-lean).setPosition(-1.8, lift, 0));
      for (const [mat, list] of build().parts) {
        if (!b.parts.has(mat)) b.parts.set(mat, []);
        for (const g of list) b.parts.get(mat).push(g.applyMatrix4(place));
      }
      const c = Math.abs(Math.cos(yaw)), s = Math.abs(Math.sin(yaw));
      collision.add(x, z, 3.5 * c + 1.8 * s, 3.5 * s + 1.8 * c, 1.5, 0, 'quantum');
      // snapped suspension cables and a scorched patch beneath
      for (let i = 0; i < 5; i++) limb(b, m.char, [x - 1.4 + i * 0.5, 0.7, z + (i % 2 ? 0.4 : -0.4)], [x - 2.4 + i * 1.1, 0.04, z + (i % 2 ? 1.7 : -1.7)], 0.028);
      b.add(m.char, new THREE.CircleGeometry(2.3, 20), x, 0.027, z, -Math.PI / 2, 0, 0);
    }
  }

  update(t) {
    for (const s of this.signs) {
      const drop = Math.sin(t * 13 + s.seed * 5) * Math.sin(t * 2.3 + s.seed) > 0.93;
      const level = drop ? 0.55 : 1.22 + Math.sin(t * 3 + s.seed) * 0.1;
      if (s.mat) { s.mat.color.setScalar(level); continue; }
      s.colors.array.fill(level, s.first * 3, (s.first + 4) * 3);
      s.colors.needsUpdate = true;
    }
  }
}
