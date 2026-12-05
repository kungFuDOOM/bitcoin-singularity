import * as THREE from 'three';
import { cyl, torus, sphere, limb } from '../render/builder.js';
import { grounded } from '../render/surface.js';
import { CANAL, CANAL_WATER, BOUNDS, CORE } from './layout.js';
import { seeded } from '../core/utils.js';

// The districts north of the old city, in the order the squad reaches them:
// HASH ALLEY, MEMPOOL YARDS, HALVING BRIDGE, COLD STORAGE, ORPHAN BLOCKS, CORE GATE
// and the core's arena beyond it.

// [centerX, centerZ, width, depth, floors, material]
export const DISTRICT_BUILDINGS = [
  [-17, -63, 18, 18, 5, 'brick'], [17, -62, 18, 16, 4, 'concrete'], [-40, -65, 14, 20, 4, 'concrete'], [40, -66, 14, 20, 5, 'brick'],
  [-41, -96, 10, 22, 3, 'concrete'], [36, -95, 18, 20, 3, 'brick'],
  [-19, -153, 20, 18, 2, 'concrete'], [37, -155, 14, 22, 3, 'concrete'], [-41, -150, 12, 18, 4, 'brick'],
  [30, -181, 16, 16, 2, 'brick'], [-37, -180, 16, 18, 2, 'concrete'],
  [-39, -236, 14, 22, 4, 'brick'], [39, -236, 14, 22, 5, 'concrete'],
];

export const DISTRICT_SPAWNS = [
  [0, -79], [-29.5, -64], [29.5, -64], [-6, -78], [7, -78],
  [-30, -103], [22, -108], [-4, -108], [44, -79], [-44, -79],
  [0, -137], [-33, -136], [33, -136], [-12, -135], [14, -135],
  [0, -167], [27, -167], [-32, -153], [46, -139], [20, -138],
  [-24, -190], [8, -190], [20, -169], [-26, -168], [44, -191],
  [-26, -222], [26, -222], [-40, -200], [40, -200], [-14, -240], [14, -240], [0, -251], [-27, -251], [27, -251],
];

export const DISTRICT_FIRES = [
  [-29.5, 0.3, -73, 0.9], [22, 0.3, -99, 1.1], [-30, 0.3, -113, 1.0], [23, 0.3, -134, 1.0], [-5, 0.3, -165, 1.0],
  [-24, 0.3, -196, 1.1], [24, 0.3, -197, 1.2], [-24, 0.3, -235, 1.3], [24, 0.3, -242, 1.3],
];

export function buildDistricts(world) {
  const m = world.mats;
  const std = (o) => new THREE.MeshStandardMaterial({ vertexColors: true, ...o });
  const neon = world.neon;
  const water = std({ color: 0x07121a, roughness: 0.12, metalness: 0.75 });
  water.userData.noShadow = true;
  const kit = { world, m, neon, water, container: grounded(std({ color: 0xffffff, roughness: 0.62, metalness: 0.4, map: m.rust.map })), r: seeded(2009) };
  hashAlley(kit);
  mempoolYards(kit);
  halvingBridge(kit);
  coldStorage(kit);
  orphanBlocks(kit);
  coreGate(kit);
  coreArena(kit);
}

const at = (kit, z) => kit.world.stretch(z).b;

/** A narrow canyon of towers strung with power lines, mining rigs against the walls. */
function hashAlley(kit) {
  const { world, m, neon, r } = kit, b = at(kit, -63);
  for (const [side, z] of [[-1, -58], [1, -59], [-1, -68]]) {
    const x = side * 7.2;
    b.box(m.steel, 1.2, 2.7, 3.2, x, 1.35, z);
    for (let row = 0; row < 6; row++) {
      for (let k = 0; k < 5; k++) b.box(neon, 0.04, 0.09, 0.3, x - side * 0.62, 0.42 + row * 0.4, z - 1.2 + k * 0.6, { tint: r.pick([0x20ff70, 0xf7931a, 0x10c060, 0x082810]) });
    }
    world.collision.add(x, z, 1.2, 3.2, 2.7, 0, 'rig');
  }
  // cables and ducting sagging across the alley, well above head height
  for (let z = -56; z >= -70; z -= 3.5) {
    const y = r.range(6.2, 9.5), dip = r.range(0.6, 1.6);
    limb(b, m.char, [-8, y, z], [0, y - dip, z + 0.4], 0.07);
    limb(b, m.char, [0, y - dip, z + 0.4], [8, y + r.range(-1, 1), z], 0.07);
    if (r() < 0.5) b.box(neon, 0.3, 0.14, 0.3, r.range(-3, 3), y - dip - 0.1, z + 0.35, { tint: 0xf7931a });
  }
  b.add(m.rust, cyl(0.45, 0.45, 16, 12), 0, 11, -66, 0, 0, Math.PI / 2);
  world.barrier(b, -3.4, -56, true);
  world.sandbags(b, 3.5, -71.5, true, 4);
  world.car(b, -3.6, -73.5, 1.5);
  for (const [x, z] of [[6.9, -71], [-6.8, -75], [29, -57]]) world.barrel(b, x, z);
  world.crate(b, 6.7, -64.5);
}

/** An open yard of stacked shipping containers: every one a queue of unconfirmed transactions. */
function mempoolYards(kit) {
  const { world, m, neon, r } = kit;
  const b = at(kit, -93);
  // [x, z, alongX, stacked]
  for (const [x, z, ax, n] of [
    [-22, -84, true, 2], [-24, -96, false, 1], [4, -87, false, 2], [4, -100, true, 1], [17, -92, true, 2],
    [23, -81, true, 1], [-38, -80, true, 1], [14, -104, true, 1], [-16, -105, true, 2],
  ]) {
    const w = ax ? 6.1 : 2.5, d = ax ? 2.5 : 6.1;
    for (let k = 0; k < n; k++) {
      const y = 1.3 + k * 2.62, tint = r.pick([0xb0561c, 0x2f6a80, 0x7a2a22, 0x8a7a30, 0x4a5560]);
      const dx = k ? r.range(-0.25, 0.25) : 0;
      b.box(kit.container, w, 2.58, d, x + dx, y, z, { tint });
      for (let rib = -2.6; rib <= 2.6; rib += 0.65) {
        for (const side of [-1, 1]) b.box(kit.container, ax ? 0.12 : 0.07, 2.4, ax ? 0.07 : 0.12, x + dx + (ax ? rib : side * 1.27), y, z + (ax ? side * 1.27 : rib), { tint });
      }
      b.box(neon, ax ? 1.1 : 0.05, 0.12, ax ? 0.05 : 1.1, x + dx + (ax ? 0 : 1.33), y + 0.7, z + (ax ? 1.33 : 0), { tint: r.pick([0x806010, 0x108060]) });
    }
    world.collision.add(x, z, w, d, n * 2.62, 0, 'container');
    for (const side of [-1, 1]) world.coverPoints.push(new THREE.Vector3(x + (ax ? side * (w / 2 + 0.9) : 0), 0, z + (ax ? 0 : side * (d / 2 + 0.9))));
  }
  // the gantry crane over the yard
  for (const x of [-31, 11]) {
    b.box(m.rust, 0.9, 11, 0.9, x, 5.5, -106, { tint: 0xffc050 });
    world.collision.add(x, -106, 0.9, 0.9, 11);
  }
  b.box(m.rust, 43, 0.8, 0.8, -10, 11.3, -106, { tint: 0xffc050 });
  limb(b, m.char, [-4, 11, -106], [-4, 6, -106], 0.04);
  b.box(kit.container, 3.4, 1.6, 1.6, -4, 5.2, -106, { tint: 0x2f6a80 });
  world.sandbags(b, -17, -92, false, 4);
  world.barrier(b, -3, -80.5, true);
  world.barrier(b, 11, -98, false);
  for (const [x, z] of [[-31, -87], [9, -83], [25, -103], [-8, -103]]) world.barrel(b, x, z);
  for (const [x, z] of [[10, -90], [-27, -104], [-20.5, -88]]) world.crate(b, x, z);
}

/** A flooded canal cuts the map; the main bridge and two side crossings get over it. */
function halvingBridge(kit) {
  const { world, m, neon, water, r } = kit, b = at(kit, -123);
  const { minZ, maxZ, crossings } = CANAL, depth = maxZ - minZ, mid = (minZ + maxZ) / 2;
  const parapet = (x, z, w, d) => {
    b.box(m.concrete, w, 0.85, d, x, 0.42, z, { tint: 0xc8c0b4 });
    b.box(m.rust, w + 0.04, 0.16, d + 0.04, x, 0.97, z, { tint: 0xffc050 });
    world.collision.add(x, z, w, d, 1.05, 0, 'parapet');
  };
  for (const [a, c] of CANAL_WATER) {
    const w = c - a, x = (a + c) / 2;
    b.add(water, new THREE.PlaneGeometry(w, depth), x, 0.045, mid, -Math.PI / 2, 0, 0);
    world.collision.add(x, mid, w, depth - 0.8, 3, 0, 'void');
    parapet(x, maxZ - 0.2, w, 0.4);
    parapet(x, minZ + 0.2, w, 0.4);
    if (a > BOUNDS.minX) parapet(a + 0.2, mid, 0.4, depth - 0.8);
    if (c < BOUNDS.maxX) parapet(c - 0.2, mid, 0.4, depth - 0.8);
    // streams of corrupted data drifting in the black water
    for (let i = 0; i < w * 0.7; i++) b.box(neon, r.range(0.3, 1.6), 0.01, 0.05, r.range(a + 1, c - 1), 0.06, r.range(minZ + 0.8, maxZ - 0.8), { tint: r.pick([0x0a4a60, 0x401060, 0x603008]) });
  }
  for (const [a, c] of crossings) {
    b.box(m.paving, c - a, 0.07, depth + 1.4, (a + c) / 2, 0.02, mid, { tint: 0xa89c90 });
  }
  // the main span's towers, girders and stays
  for (const side of [-1, 1]) {
    const x = side * 7.8;
    for (const z of [maxZ - 0.2, minZ + 0.2]) {
      b.box(m.concrete, 1.2, 14, 1.2, x, 7, z);
      b.box(neon, 0.12, 9, 0.06, x, 7.5, z + 0.62, { tint: 0xf7931a });
      world.collision.add(x, z, 1.2, 1.2, 14);
      limb(b, m.steel, [x, 13.8, z], [x, 1.1, z > mid ? z + 6 : z - 6], 0.09);
    }
    b.box(m.rust, 0.5, 0.7, depth, x, 12.3, mid, { tint: 0xffb050 });
    limb(b, m.steel, [x, 14, maxZ - 0.2], [x, 9.4, mid], 0.07);
    limb(b, m.steel, [x, 9.4, mid], [x, 14, minZ + 0.2], 0.07);
  }
  for (const z of [maxZ - 0.2, mid, minZ + 0.2]) b.box(m.rust, 15.6, 0.45, 0.45, 0, 12.5, z, { tint: 0xffb050 });
  world.barrier(b, 3, -122, false);
  world.sandbags(b, -3.5, -112.5, true, 4);
  world.sandbags(b, 5, -134, true, 4);
  world.sandbags(b, -33, -111, true, 3);
  world.car(b, 18, -111.5, 0.15);
  world.car(b, -19, -136, -0.2);
  for (const [x, z] of [[9.5, -114], [-10, -132], [39, -113]]) world.barrel(b, x, z);
}

/** Vault bunkers, cryo tanks and server racks: where the cold wallets sleep. */
function coldStorage(kit) {
  const { world, m, neon, r } = kit, b = at(kit, -151);
  for (const [x, z] of [[4, -143], [4, -159], [24, -145], [24, -157], [8, -163.5], [20, -163.5]]) {
    b.add(m.steel, cyl(1.1, 1.1, 4, 16), x, 2, z, 0, 0, 0, 1, 1, 1, 0xdfeaf2);
    b.add(m.steel, sphere(1.1, 16, 8), x, 4, z, 0, 0, 0, 1, 0.45, 1, 0xdfeaf2);
    for (const y of [0.7, 2.2, 3.6]) b.add(neon, torus(1.12, 0.035, 6, 24), x, y, z, Math.PI / 2, 0, 0, 1, 1, 1, 0x1890c0);
    limb(b, m.rust, [x, 4.4, z], [x + (x > 12 ? 5 : -5), 6, z], 0.12);
    world.collision.add(x, z, 2.2, 2.2, 4.4, 0, 'tank');
  }
  for (const [x, z] of [[-2.5, -151], [31, -141], [-35.5, -166]]) {
    b.box(m.steel, 1.2, 2.2, 6, x, 1.1, z);
    for (let k = 0; k < 36; k++) {
      const side = k % 2 ? 1 : -1;
      b.box(neon, 0.04, 0.07, 0.22, x + side * 0.62, r.range(0.3, 1.95), z + r.range(-2.7, 2.7), { tint: r.pick([0x20c8ff, 0x1060a0, 0xa0e8ff]) });
    }
    world.collision.add(x, z, 1.2, 6, 2.2, 0, 'rack');
  }
  // the vault door set into the big bunker
  b.add(m.steel, cyl(2.6, 2.6, 0.5, 28), -8.8, 2.7, -149, 0, 0, Math.PI / 2);
  b.add(neon, torus(2.75, 0.07, 8, 40), -8.55, 2.7, -149, 0, Math.PI / 2, 0, 1, 1, 1, 0x20c8ff);
  for (let k = 0; k < 4; k++) b.box(m.rust, 0.2, 3.4, 0.22, -8.45, 2.7, -149, { rx: (k * Math.PI) / 4 });
  world.barrier(b, 14, -141, true);
  world.sandbags(b, 15, -161, true, 4);
  world.sandbags(b, -5.5, -142, true, 3);
  for (const [x, z] of [[28, -165], [-6, -160], [44, -141]]) world.crate(b, x, z);
}

/** Blocks the chain left behind: fallen where they were orphaned, a few still hanging in the air. */
function orphanBlocks(kit) {
  const { world, m, neon, r } = kit, b = at(kit, -179);
  for (const [x, z, s] of [[-19, -172, 3.2], [-2, -170.5, 2.4], [-21, -186, 2.6], [0, -187, 3.4], [11, -176, 2.8], [14, -188, 2], [-44, -164, 2.4]]) {
    const ry = r.range(-0.12, 0.12), rz = r.range(-0.09, 0.09);
    b.box(m.concrete, s, s, s, x, s * 0.45, z, { ry, rz, tint: 0xb9aca8 });
    for (const dy of [0.18, 0.72]) b.box(neon, s * 1.02, 0.06, s * 1.02, x, s * dy, z, { ry, rz, tint: 0x40106a });
    for (let k = 0; k < 4; k++) limb(b, m.rust, [x + r.range(-0.4, 0.4) * s, s * 0.85, z + r.range(-0.4, 0.4) * s], [x + r.range(-0.7, 0.7) * s, s * r.range(1.1, 1.45), z + r.range(-0.7, 0.7) * s], 0.03);
    world.collision.add(x, z, s * 1.1, s * 1.1, s * 0.92, 0, 'block');
    for (const side of [-1, 1]) world.coverPoints.push(new THREE.Vector3(x + side * (s * 0.55 + 0.9), 0, z));
  }
  const count = 22;
  const cubes = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshBasicMaterial({ color: new THREE.Color(1.1, 0.3, 2.2), wireframe: true }), count);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < count; i++) {
    dummy.position.set(r.range(-30, 26), r.range(8, 19), r.range(-192, -167));
    dummy.rotation.set(r.range(-0.8, 0.8), r.range(0, 3), r.range(-0.8, 0.8));
    dummy.scale.setScalar(r.range(0.5, 2.1));
    dummy.updateMatrix();
    cubes.setMatrixAt(i, dummy.matrix);
  }
  world.stretch(-179).group.add(cubes);
  world.sandbags(b, -9, -168.5, true, 4);
  world.sandbags(b, 6, -182, false, 4);
  world.car(b, -26, -175, 1.2);
  world.car(b, 8, -168, -0.3);
  for (const [x, z] of [[18, -187], [-15, -190], [44, -170]]) world.barrel(b, x, z);
}

/** The last wall before the core, with a monumental gateway on the avenue and a breach on each flank. */
function coreGate(kit) {
  const { world, m, neon } = kit, z = -210, b = at(kit, z);
  for (const [a, c] of [[-49, -38], [-28, -15], [15, 28], [38, 49]]) {
    b.box(m.concrete, c - a, 3.2, 1.4, (a + c) / 2, 1.6, z, { tint: 0x9d9088 });
    for (let x = a + 1; x < c; x += 2.2) b.box(m.rust, 0.9, 0.5, 1.5, x, 3.4, z);
    b.box(neon, c - a, 0.1, 0.05, (a + c) / 2, 2.4, z + 0.73, { tint: 0xa01008 });
    world.collision.add((a + c) / 2, z, c - a, 1.4, 3.2);
  }
  for (const side of [-1, 1]) {
    const x = side * 12.5;
    b.box(m.concrete, 5, 17, 5, x, 8.5, z, { tint: 0x8a7d78 });
    b.box(m.rust, 5.6, 1, 5.6, x, 17.4, z);
    for (const dx of [-1.3, 1.3]) b.box(neon, 0.22, 14, 0.08, x + dx, 8.5, z + 2.55, { tint: 0xc01408 });
    world.collision.add(x, z, 5, 5, 17);
  }
  b.box(m.rust, 20, 1.6, 2.4, 0, 13.2, z);
  b.box(neon, 20, 0.14, 0.06, 0, 12.35, z + 1.22, { tint: 0xc01408 });
  world.sandbags(b, -6.5, -195.5, true, 4);
  world.sandbags(b, 6.5, -197, true, 4);
  world.barrier(b, -9.5, -203, false);
  world.barrier(b, 9.5, -204, false);
  world.sandbags(b, -33, -216, true, 4);
  world.sandbags(b, 33, -216, true, 4);
  world.car(b, -18, -200, 0.4);
  world.car(b, 19, -203, -0.25);
  for (const [x, bz] of [[-10, -207], [10, -207], [-45, -206], [45, -206]]) world.barrel(b, x, bz);
}

/** Cover round the core, kept low and off the straight line to it. */
function coreArena(kit) {
  const { world, m, neon } = kit, b = at(kit, CORE.z);
  const { x, z } = CORE;
  for (const side of [-1, 1]) {
    world.barrier(b, x + side * 10, z + 10, false);
    world.barrier(b, x + side * 12, z - 10, false);
    world.sandbags(b, x + side * 6.5, z + 13, true, 4);
    world.sandbags(b, x + side * 8, z - 15, true, 4);
    world.crate(b, x + side * 15, z + 3);
    world.barrel(b, x + side * 24, z - 18);
    // coolant conduits running out to the flanks
    limb(b, m.rust, [x + side * 12.5, 0.25, z - 2], [x + side * 32, 0.25, z - 2], 0.22);
    b.box(neon, 18, 0.05, 0.08, x + side * 22, 0.5, z - 2, { tint: 0xa01008 });
  }
}
