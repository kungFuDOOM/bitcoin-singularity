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

/** Olive drab combat helmet with rim, band, side rails and chin strap (torn off on side `torn`). */
function addHelmet(b, M, accent, torn = 0) {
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
    if (s === torn) continue; // it would hang across the bite in the rim
    const ear = [s * 0.45, CY + 0.3, 0.08], jaw = [s * 0.455, CY - 0.1, 0.148], chin = [s * 0.11, CY - 0.41, 0.15];
    limb(b, M.strap, ear, jaw, 0.014);
    limb(b, M.strap, jaw, chin, 0.014);
    b.add(M.gunPoly, rbox(0.045, 0.06, 0.025, 0.008, 1), ...jaw);
  }
  b.add(M.strap, rbox(0.23, 0.07, 0.035, 0.016), 0, CY - 0.405, 0.145);
}

const BANDAGE = 0xffffff, TIE = 0x7d6a3c, FRESH = 0xffe9ae, BROKEN = 0x2a2622;

/**
 * A short, thick stump from `from` towards `to`, wound in white with dark khaki wraps, a flat
 * cut-off end and a knot with two loose ears. Cartoon: no gore. Deliberately fat, and banded so
 * it can't be mistaken for one of the white gloves.
 */
function stump(b, M, from, to, r) {
  const at = (k) => from.map((v, i) => v + (to[i] - v) * k);
  limb(b, M.orange, from, at(0.45), r);
  limb(b, M.bandage, at(0.26), at(1), r * 1.55, r * 1.5, BANDAGE);
  for (const k of [0.34, 0.6, 0.86]) limb(b, M.paint, at(k - 0.035), at(k + 0.035), r * 1.64, r * 1.64, TIE);
  limb(b, M.bandage, at(1), at(1.1), r * 1.5, r * 0.95, BANDAGE);
  // the knot on top of the dressing, its two ears sticking out
  const k = at(0.74), top = [k[0], k[1] + r * 1.6, k[2]];
  b.add(M.bandage, sphere(r * 0.42, 8, 6), ...top, 0, 0, 0, 1, 1, 1, BANDAGE);
  for (const s of [-1, 1]) limb(b, M.bandage, top, [top[0] + s * 0.06, top[1] + 0.085, top[2] + 0.02], 0.03, 0.01, BANDAGE);
  // the tail of the dressing, hanging loose
  const end = at(0.62);
  limb(b, M.bandage, end, [end[0] + 0.035, end[1] - 0.22, end[2] + 0.07], 0.025, 0.018, BANDAGE);
}

/** Where the bite is out of the rim: its angle on the face, by side and by which limb went. */
const notchAngle = (side, leg) => (leg ? (side > 0 ? -0.82 : Math.PI + 0.82) : side > 0 ? 0.2 : Math.PI - 0.2);
const NOTCH_HALF = 0.36, NOTCH_DEPTH = 0.23;
const turnFrom = (a, b) => Math.atan2(Math.sin(a - b), Math.cos(a - b));

/** The coin's radius at angle `a`, with a jagged V bitten out round `at`. */
function notched(a, at) {
  const d = Math.abs(turnFrom(a, at)) / NOTCH_HALF;
  if (d >= 1) return R;
  const teeth = 0.035 * Math.sin(turnFrom(a, at) * 41) * (1 - d);
  return R - NOTCH_DEPTH * Math.pow(1 - d, 0.8) - teeth;
}

/** A coin face with its notch: the same texture mapping as a CircleGeometry. */
function notchedFace(radius, segments = 90) {
  const pos = [], uv = [], index = [];
  const push = (x, y) => { pos.push(x, y, 0); uv.push(x / R / 2 + 0.5, y / R / 2 + 0.5); };
  push(0, 0);
  for (let i = 0; i <= segments; i++) {
    const a = (i / segments) * Math.PI * 2, r = radius(a);
    push(Math.cos(a) * r, Math.sin(a) * r);
    if (i) index.push(0, i, i + 1);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(index);
  g.computeVertexNormals();
  return g;
}

/** The edge of a notched coin between angles `from` and `to`. */
function rimStrip(radius, from, to, segments, depth = 0.24) {
  const pos = [], uv = [], index = [];
  for (let i = 0; i <= segments; i++) {
    const a = from + ((to - from) * i) / segments, r = radius(a);
    pos.push(Math.cos(a) * r, Math.sin(a) * r, depth / 2, Math.cos(a) * r, Math.sin(a) * r, -depth / 2);
    uv.push(i / segments, 1, i / segments, 0);
    if (i) { const k = i * 2; index.push(k - 2, k - 1, k, k, k - 1, k + 1); }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(index);
  g.computeVertexNormals();
  return g;
}

/** The body of a coin with a bite out of its rim at angle `at`: broken metal, cracks and a taped dressing. */
function brokenDisc(b, M, at) {
  const radius = (a) => notched(a, at);
  b.add(M.gold, rimStrip(radius, at + NOTCH_HALF, at + Math.PI * 2 - NOTCH_HALF, 64), 0, CY, 0);
  b.add(M.paint, rimStrip(radius, at - NOTCH_HALF, at + NOTCH_HALF, 22), 0, CY, 0, 0, 0, 0, 1, 1, 1, FRESH);
  b.add(M.faceFront, notchedFace(radius), 0, CY, 0.122);
  // the back is seen turned about, so its notch is cut mirrored
  b.add(M.faceBack, notchedFace((a) => radius(Math.PI - a)), 0, CY, -0.122, 0, Math.PI, 0);
  const point = (a, r, z) => [Math.cos(a) * r, CY + Math.sin(a) * r, z];
  for (const z of [-0.124, 0.124]) {
    // the raised rim, following the break
    for (let i = 0; i < 72; i++) {
      const a = (i / 72) * Math.PI * 2, c = ((i + 1) / 72) * Math.PI * 2;
      const broken = Math.abs(turnFrom((a + c) / 2, at)) < NOTCH_HALF;
      limb(b, broken ? M.paint : M.gold, point(a, radius(a) - 0.012, z), point(c, radius(c) - 0.012, z), broken ? 0.019 : 0.027, broken ? 0.019 : 0.027, broken ? FRESH : 0xffffff);
    }
    // cracks running in from the bottom of the notch
    for (const [turn, steps] of [[0, [[0.2, 0.17], [0.13, -0.13], [0.04, 0.2]]], [0.2, [[0.31, 0.42], [0.24, 0.33]]], [-0.2, [[0.3, -0.45], [0.2, -0.58]]]]) {
      let from = point(at + turn, radius(at + turn), z * 1.03);
      for (const [r, a] of steps) {
        const to = point(at + a, r, z * 1.03);
        limb(b, M.gunPoly, from, to, 0.015, 0.007);
        from = to;
      }
    }
  }
  // two strips of white tape crossed over the worst of it, slantwise
  const [x, y] = point(at, R - NOTCH_DEPTH - 0.075, 0);
  for (const lean of [0.35, -0.55]) b.add(M.bandage, rbox(0.25, 0.062, 0.02, 0.008, 1), x, y, 0.145 + lean * 0.006, 0, 0, at + Math.PI / 2 + lean, 1, 1, 1, BANDAGE);
}

/** The limb that came off, lying flat along x about the origin: glove or boot at one end, snapped metal at the other. */
export function addLostLimb(b, M, kind, x, z, yaw, y = 0.09) {
  const g = new Builder();
  const arm = kind.startsWith('arm');
  limb(g, M.orange, [-0.24, 0, 0], [0.02, 0, arm ? 0.07 : 0.02], arm ? 0.068 : 0.085);
  limb(g, M.orange, [0.02, 0, arm ? 0.07 : 0.02], [0.24, 0, 0], arm ? 0.064 : 0.078);
  g.add(M.orange, sphere(arm ? 0.07 : 0.085), 0.02, 0, arm ? 0.07 : 0.02);
  if (arm) addGlove(g, M, 0.31, 0, 0, 1.25, 0, 0.2, Math.PI / 2);
  else {
    g.add(M.boot, cyl(0.1, 0.11, 0.14, 12), 0.25, 0, 0, 0, 0, Math.PI / 2);
    g.add(M.boot, rbox(0.14, 0.34, 0.21, 0.065, 3), 0.33, 0, 0.07, Math.PI / 2, 0, 0);
  }
  // the broken end: a pale ring and a few snapped bits of dark metal
  limb(g, M.paint, [-0.27, 0, 0], [-0.23, 0, 0], arm ? 0.085 : 0.105, arm ? 0.085 : 0.105, FRESH);
  for (const [dx, dy, dz, s] of [[-0.31, 0.02, 0.03, 0.05], [-0.3, -0.02, -0.04, 0.04], [-0.37, -0.04, 0.06, 0.028]]) g.add(M.paint, new THREE.TetrahedronGeometry(s), dx, dy, dz, dx * 20, dz * 30, 0, 1, 1, 1, BROKEN);
  const group = g.build(new THREE.Group());
  group.position.set(x, y, z);
  group.rotation.y = yaw;
  group.updateMatrixWorld(true);
  for (const mesh of group.children) {
    const geo = mesh.geometry.applyMatrix4(group.matrix);
    if (!b.parts.has(mesh.material)) b.parts.set(mesh.material, []);
    b.parts.get(mesh.material).push(geo);
  }
}

/**
 * Bitcoin coin mascot facing +Z, feet at the origin. `missing` ('armL', 'armR', 'legL' or
 * 'legR'; L is +X) leaves a bandaged stump and chips the rim on that side.
 */
export function createCoin(M, { accent = 0xf7931a, laserEyes = false, missing = null, rifle = true } = {}) {
  const lostSide = missing ? (missing.endsWith('L') ? 1 : -1) : 0;
  const noArm = missing?.startsWith('arm') ? lostSide : 0;
  const bite = missing ? notchAngle(lostSide, missing.startsWith('leg')) : null;
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);
  const b = new Builder();
  if (bite === null) b.add(M.gold, cyl(R, R, 0.24, 48, true), 0, CY, 0, Math.PI / 2, 0, 0);
  for (let i = 0; i < 56; i++) {
    const a = (i / 56) * Math.PI * 2;
    if (bite !== null && Math.abs(turnFrom(a, bite)) < NOTCH_HALF + 0.03) continue;
    b.add(M.gold, rbox(0.025, 0.035, 0.2, 0.008, 1), Math.cos(a) * (R + 0.006), CY + Math.sin(a) * (R + 0.006), 0, 0, 0, a + Math.PI / 2);
  }
  if (bite === null) {
    b.add(M.faceFront, new THREE.CircleGeometry(R, 48), 0, CY, 0.122);
    b.add(M.faceBack, new THREE.CircleGeometry(R, 48), 0, CY, -0.122, 0, Math.PI, 0);
    for (const z of [-0.12, 0.12]) b.add(M.gold, torus(R - 0.012, 0.026, 8, 56), 0, CY, z);
  } else brokenDisc(b, M, bite);
  addHelmet(b, M, accent, lostSide);
  // backpack & shoulder patch
  b.add(M.helmet, rbox(0.4, 0.23, 0.15, 0.06), 0, 0.63, -0.21);
  b.add(M.paint, rbox(0.18, 0.05, 0.02, 0.008, 1), 0, 0.66, -0.29, 0, 0, 0, 1, 1, 1, accent);
  const muzzle = rifle ? addRifle(b, M) : new THREE.Vector3();
  // arms: rear (right) hand on the grip, front (left) hand on the handguard; without a rifle they hang
  const rear = [-0.14, 0.52, 0.34], front = [0.14, 0.58, 0.64];
  const arms = rifle ? [
    [-1, [-0.47, 0.86, 0], [-0.55, 0.6, 0.13], [-0.22, 0.51, 0.33], rear, [0.2, -2.3, 0.2]],
    [1, [0.47, 0.86, 0], [0.52, 0.6, 0.27], [0.21, 0.55, 0.6], front, [-0.2, 2.1, -0.3]],
  ] : [-1, 1].map((s) => [s, [s * 0.47, 0.86, 0], [s * 0.68, 0.67, 0.02], [s * 0.74, 0.49, 0.1], [s * 0.76, 0.42, 0.12], [0.2, s * 1.6, s * 0.9]]);
  for (const [side, shoulder, elbow, wrist, hand, turn] of arms) {
    if (noArm === side) { stump(b, M, [side * 0.43, 0.8, 0], [side * 0.77, 0.7, 0.13], 0.086); continue; }
    limb(b, M.orange, shoulder, elbow, 0.062);
    limb(b, M.orange, elbow, wrist, 0.058);
    b.add(M.orange, sphere(0.065), ...elbow);
    addGlove(b, M, ...hand, 1.15, ...turn);
  }
  b.build(body);

  const legs = [-1, 1].map((s) => {
    const leg = new THREE.Group();
    leg.position.set(s * 0.2, 0.52, 0);
    const l = new Builder();
    if (missing?.startsWith('leg') && lostSide === s) {
      stump(l, M, [0, 0.03, 0], [s * 0.05, -0.27, 0], 0.103);
      l.build(leg);
      root.add(leg);
      return leg;
    }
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

const LOSSES = ['armL', 'armR', 'legL', 'legR'];

/**
 * While `down`, a squad mate may be shown short a limb (a different one each time, and now and
 * then none): the whole coin is swapped for one built that way, and swapped back when they are up.
 */
export function setLimbLoss(model, M, def, down) {
  if (down === (model.lost !== undefined)) return;
  if (model.variant) model.variant.root.visible = false;
  model.variant = null;
  if (down) {
    // the same limb on every screen of an online match: picked from who is down and how often, not by chance
    const downs = model.downs = (model.downs || 0) + 1;
    let h = downs * 2654435761;
    for (const ch of def.name || '') h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
    const roll = (h >>> 0) % (LOSSES.length + 1);
    const kind = model.forceLoss ?? (roll < LOSSES.length ? LOSSES[roll] : null);
    model.lost = kind;
    if (kind) {
      const made = (model.variants ||= {});
      if (!made[kind]) {
        made[kind] = createCoin(M, { ...def, missing: kind, rifle: false });
        // flat on the back the legs fall open to either side, so neither the stump nor a boot points at whoever looks down the body
        made[kind].legs.forEach((leg, i) => leg.rotation.set(0.22, 0, (i ? 1 : -1) * 0.62));
        model.root.add(made[kind].root);
      }
      model.variant = made[kind];
      model.variant.root.visible = true;
    }
  } else delete model.lost;
  const whole = !model.variant;
  model.body.visible = whole;
  for (const leg of model.legs) leg.visible = whole;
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
