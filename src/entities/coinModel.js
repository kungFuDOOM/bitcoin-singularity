import * as THREE from 'three';
import { Builder, rbox, cyl, sphere, capsule, torus, limb } from '../render/builder.js';

const CY = 0.98, R = 0.52;

/** Cartoon white glove centred at the origin of its transform. */
export function addGlove(b, M, x, y, z, s = 1, rx = 0, ry = 0, rz = 0) {
  const g = new Builder();
  g.add(M.glove, sphere(0.085), 0, 0, 0, 0, 0, 0, 1.05, 0.9, 1.1);
  for (let i = 0; i < 3; i++) {
    const fz = -0.058 + i * 0.058;
    g.add(M.glove, capsule(0.03, 0.07), -0.065, -0.015, fz, 0, 0, 0.55);
    g.add(M.glove, capsule(0.028, 0.045), -0.062, -0.07, fz, 0, 0, -0.9);
  }
  g.add(M.glove, capsule(0.033, 0.06), 0.015, 0.075, -0.05, 0.9, 0, 0.5);
  g.add(M.glove, cyl(0.085, 0.07, 0.07, 14), 0.02, -0.01, 0.1, Math.PI / 2, 0, 0);
  g.add(M.glove, torus(0.085, 0.022, 8, 18), 0.02, -0.01, 0.13);
  const group = g.build(new THREE.Group());
  group.position.set(x, y, z); group.rotation.set(rx, ry, rz); group.scale.setScalar(s);
  group.updateMatrixWorld(true);
  for (const mesh of group.children) {
    const geo = mesh.geometry.clone().applyMatrix4(group.matrix);
    if (!b.parts.has(mesh.material)) b.parts.set(mesh.material, []);
    b.parts.get(mesh.material).push(geo);
  }
}

function addRifle(b, M) {
  const g = new Builder();
  g.add(M.gunMetal, rbox(0.1, 0.14, 0.42, 0.02), 0, 0, 0);
  g.add(M.gunPoly, rbox(0.11, 0.11, 0.3, 0.03), 0, -0.005, 0.34);
  g.add(M.gunMetal, cyl(0.022, 0.022, 0.28, 8), 0, 0.01, 0.6, Math.PI / 2, 0, 0);
  g.add(M.gunMetal, cyl(0.034, 0.034, 0.08, 8), 0, 0.01, 0.75, Math.PI / 2, 0, 0);
  g.add(M.gunPoly, rbox(0.075, 0.13, 0.28, 0.02), 0, -0.035, -0.32);
  g.add(M.gunMetal, rbox(0.065, 0.24, 0.1, 0.015), 0, -0.16, 0.1, -0.28, 0, 0);
  g.add(M.gunPoly, rbox(0.06, 0.15, 0.075, 0.02), 0, -0.12, -0.11, 0.35, 0, 0);
  g.add(M.gunMetal, rbox(0.05, 0.08, 0.17, 0.015), 0, 0.105, 0.02);
  const group = g.build(new THREE.Group());
  group.position.set(-0.04, 0.64, 0.43); group.rotation.set(0, 0.55, 0); group.updateMatrixWorld(true);
  for (const mesh of group.children) {
    const geo = mesh.geometry.applyMatrix4(group.matrix);
    if (!b.parts.has(mesh.material)) b.parts.set(mesh.material, []);
    b.parts.get(mesh.material).push(geo);
  }
  return new THREE.Vector3(0, 0.01, 0.8).applyMatrix4(group.matrix);
}

const HW = 0.45, HD = 0.34, HH = 0.31, HY = CY + 0.42;

/** Point on a MICH-style shell: `az` around (0 = front), `v` from rim (0) to crown (1). */
function shellPoint(az, v, grow = 1) {
  const sx = Math.sin(az), cz = Math.cos(az);
  // the rim sits high over the brow and drops to cover the ears and nape
  const rim = -0.13 * Math.pow(Math.abs(sx), 3) - 0.1 * Math.pow(Math.max(0, -cz), 1.5);
  const a = (v * Math.PI) / 2, r = Math.pow(Math.max(0, Math.cos(a)), 0.78) * grow;
  const k = Math.pow(Math.sin(a), 0.9);
  return new THREE.Vector3(sx * r * HW, HY + rim * (1 - k) + k * HH * grow, cz * r * HD - 0.012);
}

function shellBand(v, grow, radius) {
  const pts = Array.from({ length: 48 }, (_, i) => shellPoint((i / 48) * Math.PI * 2, v, grow));
  return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, true), 96, radius, 8, true);
}

/** Olive drab combat helmet with rim, band, side rails and chin strap. */
function addHelmet(b, M, accent) {
  const shell = new THREE.SphereGeometry(1, 48, 14, 0, Math.PI * 2, 0, Math.PI / 2);
  const p = shell.attributes.position, uv = shell.attributes.uv;
  for (let i = 0; i < p.count; i++) {
    const az = uv.getX(i) * Math.PI * 2 - Math.PI / 2;
    const v = Math.asin(THREE.MathUtils.clamp(p.getY(i), 0, 1)) / (Math.PI / 2);
    const q = shellPoint(az, v);
    p.setXYZ(i, q.x, q.y, q.z);
  }
  shell.computeVertexNormals();
  // keep the faces pointing outwards whatever the parameter direction
  const n = shell.attributes.normal;
  let out = 0;
  for (let i = 0; i < p.count; i++) out += n.getX(i) * p.getX(i) + n.getZ(i) * (p.getZ(i) + 0.012);
  if (out < 0) { shell.index.array.reverse(); shell.computeVertexNormals(); }
  b.add(M.helmetShell, shell);
  b.add(M.helmetShell, shellBand(0, 1.035, 0.022));
  b.add(M.helmet, shellBand(0.22, 1.012, 0.017));
  b.add(M.strap, new THREE.CircleGeometry(1, 40), 0, HY - 0.004, -0.012, Math.PI / 2, 0, 0, HW, HD, 1);
  // night-vision mount, squad colour patch and side rails
  b.add(M.gunPoly, rbox(0.1, 0.085, 0.035, 0.012), 0, HY + 0.115, HD - 0.035, -0.4, 0, 0);
  const patch = shellPoint(0.72, 0.43, 1.02);
  b.add(M.paint, rbox(0.1, 0.058, 0.016, 0.006, 1), patch.x, patch.y, patch.z, -0.6, 0.78, 0, 1, 1, 1, accent);
  for (const s of [-1, 1]) {
    const rail = shellPoint(s * Math.PI / 2, 0.14, 1.04);
    b.add(M.gunPoly, rbox(0.03, 0.045, 0.19, 0.012), rail.x, rail.y, rail.z, 0, 0, s * 0.35);
    // chin strap: two legs from the shell that meet in a cup under the face
    const ear = [s * 0.45, CY + 0.3, 0.08], jaw = [s * 0.455, CY - 0.1, 0.148], chin = [s * 0.11, CY - 0.41, 0.15];
    limb(b, M.strap, ear, jaw, 0.014);
    limb(b, M.strap, jaw, chin, 0.014);
    b.add(M.gunPoly, rbox(0.045, 0.06, 0.025, 0.008, 1), ...jaw);
  }
  b.add(M.strap, rbox(0.23, 0.07, 0.035, 0.016), 0, CY - 0.405, 0.145);
}

/** Bitcoin coin mascot facing +Z, feet at the origin. */
export function createCoin(M, { accent = 0xf7931a, laserEyes = false } = {}) {
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);
  const b = new Builder();
  b.add(M.gold, cyl(R, R, 0.24, 48, true), 0, CY, 0, Math.PI / 2, 0, 0);
  for (let i = 0; i < 56; i++) {
    const a = (i / 56) * Math.PI * 2;
    b.add(M.gold, rbox(0.025, 0.035, 0.2, 0.008, 1), Math.cos(a) * (R + 0.006), CY + Math.sin(a) * (R + 0.006), 0, 0, 0, a + Math.PI / 2);
  }
  b.add(M.faceFront, new THREE.CircleGeometry(R, 48), 0, CY, 0.122);
  b.add(M.faceBack, new THREE.CircleGeometry(R, 48), 0, CY, -0.122, 0, Math.PI, 0);
  for (const z of [-0.12, 0.12]) b.add(M.gold, torus(R - 0.012, 0.026, 8, 56), 0, CY, z);
  addHelmet(b, M, accent);
  // backpack & shoulder patch
  b.add(M.helmet, rbox(0.4, 0.23, 0.15, 0.06), 0, 0.63, -0.21);
  b.add(M.paint, rbox(0.18, 0.05, 0.02, 0.008, 1), 0, 0.66, -0.29, 0, 0, 0, 1, 1, 1, accent);
  const muzzle = addRifle(b, M);
  // arms: rear (right) hand on the grip, front (left) hand on the handguard
  const rear = [-0.14, 0.52, 0.34], front = [0.14, 0.58, 0.64];
  limb(b, M.orange, [-0.47, 0.86, 0], [-0.55, 0.6, 0.13], 0.062);
  limb(b, M.orange, [-0.55, 0.6, 0.13], [-0.22, 0.51, 0.33], 0.058);
  limb(b, M.orange, [0.47, 0.86, 0], [0.52, 0.6, 0.27], 0.062);
  limb(b, M.orange, [0.52, 0.6, 0.27], [0.21, 0.55, 0.6], 0.058);
  for (const p of [[-0.55, 0.6, 0.13], [0.52, 0.6, 0.27]]) b.add(M.orange, sphere(0.065), ...p);
  addGlove(b, M, ...rear, 1.15, 0.2, -2.3, 0.2);
  addGlove(b, M, ...front, 1.15, -0.2, 2.1, -0.3);
  b.build(body);

  const legs = [-1, 1].map((s) => {
    const leg = new THREE.Group();
    leg.position.set(s * 0.2, 0.52, 0);
    const l = new Builder();
    limb(l, M.orange, [0, 0.03, 0], [s * 0.02, -0.38, 0], 0.075, 0.065);
    l.add(M.boot, cyl(0.092, 0.1, 0.13, 12), s * 0.02, -0.38, 0);
    l.add(M.boot, rbox(0.2, 0.13, 0.31, 0.065, 3), s * 0.025, -0.45, 0.065);
    l.add(M.gunPoly, rbox(0.215, 0.04, 0.33, 0.015, 1), s * 0.025, -0.5, 0.065);
    l.build(leg);
    root.add(leg);
    return leg;
  });

  trimShadows(root, [M.strap, M.gunMetal]); // both lie within the helmet's and the rifle body's shadows

  if (laserEyes) {
    const glow = new THREE.SpriteMaterial({ map: M.glowTex, color: new THREE.Color(5, 0.35, 0.2), blending: THREE.AdditiveBlending, depthWrite: false });
    for (const s of [-1, 1]) {
      const sp = new THREE.Sprite(glow);
      sp.position.set(s * 0.2, CY - 0.045, 0.17); sp.scale.set(0.44, 0.13, 1);
      body.add(sp);
    }
  }
  return { root, body, legs, muzzle };
}

/** Small trim casts no shadow worth its own draw call: the big shapes carry the silhouette. */
function trimShadows(root, covered) {
  root.traverse((o) => {
    if (!o.isMesh) return;
    o.geometry.computeBoundingSphere();
    const tris = o.geometry.attributes.position.count / 3, r = o.geometry.boundingSphere.radius;
    if (covered.includes(o.material) || tris < 250 || (r < 0.2 && tris < 700)) o.castShadow = false;
  });
}

export function animateCoin(model, phase, amount, time) {
  const s = Math.sin(phase);
  model.legs[0].rotation.x = s * 0.85 * amount;
  model.legs[1].rotation.x = -s * 0.85 * amount;
  model.legs[0].position.y = 0.52 + Math.max(0, Math.cos(phase)) * 0.08 * amount;
  model.legs[1].position.y = 0.52 + Math.max(0, -Math.cos(phase)) * 0.08 * amount;
  model.body.position.y = Math.abs(Math.cos(phase)) * 0.07 * amount + Math.sin(time * 2.4) * 0.012 * (1 - amount);
  model.body.rotation.z = s * 0.07 * amount;
  model.body.rotation.x = 0.09 * amount;
}
