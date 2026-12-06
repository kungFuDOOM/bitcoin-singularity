import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { Builder, rbox, cyl, sphere, torus, limb } from '../render/builder.js';

const protos = new Map();

/** A steel-pot helmet: a deep dome whose rim is short and raised over the brow and sweeps down over the ears and the back of the neck. */
export function helmetGeo(segments = 20) {
  const pts = [[0.27, -0.05], [0.255, -0.025], [0.22, 0.0], [0.2, 0.04], [0.175, 0.105], [0.12, 0.15], [0.06, 0.172], [0, 0.178]];
  const g = new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(x, y)), segments), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    const rim = Math.max(0, 1 - (y + 0.05) / 0.1), f = z / 0.27, front = Math.max(0, f), back = Math.max(0, -f);
    p.setY(i, y + rim * (0.02 * front - 0.085 * back - 0.05 * (1 - Math.abs(f)) * (1 - front)));
    p.setX(i, x * (1 + rim * 0.1 * back));
    p.setZ(i, z * (1 - rim * 0.12 * front + rim * 0.2 * back));
  }
  g.computeVertexNormals();
  // a thin inner shell facing the other way, so the underside shows when the head is seen from below
  const inner = g.clone().toNonIndexed(), q = inner.attributes.position, n = inner.attributes.normal;
  for (let i = 0; i < q.count; i += 3) {
    for (const a of [q, n]) { const x = a.getX(i + 1), y = a.getY(i + 1), z = a.getZ(i + 1); a.setXYZ(i + 1, a.getX(i + 2), a.getY(i + 2), a.getZ(i + 2)); a.setXYZ(i + 2, x, y, z); }
  }
  for (let i = 0; i < q.count; i++) { q.setXYZ(i, q.getX(i) * 0.96, q.getY(i) * 0.96 - 0.004, q.getZ(i) * 0.96); n.setXYZ(i, -n.getX(i), -n.getY(i), -n.getZ(i)); }
  return mergeGeometries([g.toNonIndexed(), inner]);
}

/** A cloth band round the upper arm; the insignia sits on the side that faces forward and out, plain red elsewhere. */
function armbandGeo(s, r, h) {
  const g = new THREE.CylinderGeometry(r, r * 1.04, h, 18, 1, true), p = g.attributes.position, uv = g.attributes.uv;
  const centre = s * Math.PI * 0.3, half = (h * 0.5) / r;
  for (let i = 0; i < p.count; i++) {
    let a = Math.atan2(p.getX(i), p.getZ(i)) - centre;
    a = Math.atan2(Math.sin(a), Math.cos(a));
    uv.setXY(i, THREE.MathUtils.clamp(0.5 + (a / half) * 0.5, 0, 1), p.getY(i) / h + 0.5);
  }
  return g;
}

function part(parent, x, y, z, fill) {
  const g = new THREE.Group();
  g.position.set(x, y, z);
  const b = new Builder();
  fill(b);
  b.build(g);
  for (const mesh of g.children) mesh.castShadow &&= !mesh.material.isMeshBasicMaterial; // lights don't cast
  parent.add(g);
  return g;
}

function faceGeo() {
  const g = new THREE.PlaneGeometry(0.34, 0.45, 20, 20);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i) / 0.17, y = p.getY(i) / 0.225;
    p.setZ(i, 0.175 - x * x * 0.11 - y * y * 0.055);
  }
  g.computeVertexNormals();
  return g;
}

/** Rounded box whose width and depth taper from `bottom` (at -h/2) to `top` (at +h/2). */
export function plate(w, h, d, bottom = 1, top = 1, r = 0.04) {
  const g = rbox(w, h, d, r);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const k = bottom + (top - bottom) * (p.getY(i) / h + 0.5);
    p.setX(i, p.getX(i) * k);
    p.setZ(i, p.getZ(i) * (0.5 + k * 0.5));
  }
  g.computeVertexNormals();
  return g;
}

export const dome = (r, arc) => new THREE.SphereGeometry(r, 18, 10, 0, Math.PI * 2, 0, Math.PI * arc);

function build(M, type, field = false) {
  const elite = type === 'elite', heavy = elite || type === 'sentinel', phase = type === 'phase';
  const A = field ? (elite ? M.fieldElite : heavy ? M.fieldHeavy : M.fieldArmor) : elite ? M.eliteArmor : heavy ? M.sentinelArmor : phase ? M.phaseArmor : M.armor, B = M.gunmetal, D = M.darkMetal, G = phase ? M.phaseGlow : M.robotRed;
  const w = heavy ? 1.18 : 1, t = heavy ? 1.22 : 1; // torso width and limb thickness
  const root = new THREE.Group();
  const names = {};

  for (const [key, s] of [['legL', 1], ['legR', -1]]) {
    const leg = part(root, s * 0.17, 1.05, 0, (b) => {
      b.add(D, sphere(0.11), 0, 0, 0);
      limb(b, D, [0, 0, 0], [s * 0.03, -0.5, 0.06], 0.08 * t);
      // thigh armour
      b.add(A, plate(0.23 * t, 0.4, 0.24 * t, 0.7, 1.04, 0.08), s * 0.025, -0.23, 0.04, -0.12, 0, s * 0.05);
      b.add(B, plate(0.13 * t, 0.27, 0.06, 0.7, 1, 0.025), s * 0.025, -0.23, 0.04 + 0.11 * t, -0.12, 0, s * 0.05);
      b.add(G, rbox(0.012, 0.2, 0.014, 0.004, 1), s * (0.025 + 0.108 * t), -0.21, 0.045, -0.12, 0, s * 0.08);
    });
    const knee = part(leg, s * 0.03, -0.5, 0.06, (b) => {
      b.add(D, sphere(0.09 * t), 0, 0, 0);
      b.add(B, plate(0.13 * t, 0.17, 0.1, 0.65, 1, 0.04), 0, 0.01, 0.085 * t, -0.1, 0, 0);
      limb(b, D, [0, 0, 0], [0, -0.47, -0.07], 0.065 * t);
      // armoured shin with a heavy calf
      b.add(A, plate(0.2 * t, 0.36, 0.21 * t, 0.65, 1, 0.075), 0, -0.23, -0.025, 0.14, 0, 0);
      b.add(B, plate(0.13 * t, 0.22, 0.12 * t, 0.7, 1, 0.05), 0, -0.18, -0.12, 0.14, 0, 0);
      b.add(G, rbox(0.012, 0.19, 0.012, 0.004, 1), 0, -0.25, -0.025 + 0.099 * t, 0.14, 0, 0);
      limb(b, M.chrome, [0, -0.28, -0.14], [0, -0.47, -0.12], 0.022);
      b.add(A, plate(0.2 * t, 0.11, 0.33, 1.05, 0.75, 0.035), 0, -0.495, 0.03);
      b.add(D, rbox(0.22 * t, 0.04, 0.35, 0.012, 1), 0, -0.545, 0.03);
    });
    names[key] = leg; names[key + 'Knee'] = knee;
  }

  const torso = part(root, 0, 1.05, 0, (b) => {
    // pelvis and hip guards
    b.add(D, rbox(0.36 * w, 0.17, 0.24, 0.07), 0, 0.01, 0);
    b.add(A, plate(0.19 * w, 0.18, 0.08, 0.5, 1, 0.03), 0, -0.025, 0.12, 0.18, 0, 0);
    for (const s of [-1, 1]) b.add(A, plate(0.1, 0.19, 0.24, 1.1, 0.8, 0.035), s * 0.215 * w, -0.01, 0, 0, 0, s * 0.22);
    // tapered waist with abdominal plates
    b.add(D, cyl(0.14 * w, 0.12 * w, 0.28, 12), 0, 0.2, -0.01, 0, 0, 0, 1, 1, 0.75);
    for (let i = 0; i < 3; i++) b.add(B, plate((0.23 + i * 0.035) * w, 0.068, 0.2, 0.9, 1.04, 0.022), 0, 0.125 + i * 0.075, 0.025);
    // chest hull, wide at the shoulders
    b.add(B, plate(0.64 * w, 0.44, 0.32, 0.6, 1, 0.1), 0, 0.53, -0.015);
    for (const s of [-1, 1]) {
      b.add(A, plate(0.29 * w, 0.22, 0.1, 0.74, 1.04, 0.045), s * 0.157 * w, 0.6, 0.13, -0.06, s * 0.24, s * 0.1);
      b.add(A, plate(0.17 * w, 0.12, 0.08, 0.75, 1, 0.03), s * 0.135 * w, 0.405, 0.115, 0.08, s * 0.24, s * 0.3);
      b.add(G, rbox(0.17 * w, 0.012, 0.012, 0.004, 1), s * 0.18 * w, 0.482, 0.168, -0.06, s * 0.24, s * 0.3);
      // collar slabs rising to the neck
      b.add(A, plate(0.25 * w, 0.1, 0.22, 1.05, 0.7, 0.035), s * 0.185 * w, 0.755, -0.025, 0, 0, -s * 0.3);
      limb(b, M.chrome, [s * 0.11, 0.05, -0.07], [s * 0.2 * w, 0.36, -0.09], 0.026);
    }
    // chest reactor
    b.add(D, cyl(0.105, 0.105, 0.07, 20), 0, 0.53, 0.15, Math.PI / 2, 0, 0);
    b.add(M.chrome, torus(0.088, 0.019, 8, 24), 0, 0.53, 0.192);
    b.add(G, sphere(0.076), 0, 0.53, 0.183, 0, 0, 0, 1, 1, 0.5);
    // back armour
    b.add(A, plate(0.42 * w, 0.38, 0.13, 0.7, 1, 0.05), 0, 0.51, -0.19);
    for (let i = 0; i < 3; i++) b.add(G, rbox(0.22, 0.016, 0.01, 0.004, 1), 0, 0.44 + i * 0.075, -0.258);
    b.add(D, cyl(0.085, 0.11, 0.2, 12), 0, 0.77, 0);
    if (heavy) {
      for (const s of [-1, 1]) {
        // missile pods and spines riding above the shoulders
        b.add(B, rbox(0.24, 0.27, 0.34, 0.06), s * 0.37, 0.93, -0.13, 0, 0, -s * 0.3);
        for (let i = 0; i < 3; i++) b.add(M.chrome, cyl(0, 0.035, 0.3 - i * 0.05, 6), s * (0.38 + i * 0.075), 1.15 - i * 0.06, -0.15, 0, 0, -s * 0.5);
        b.add(G, cyl(0.045, 0.045, 0.04, 10), s * 0.37, 0.93, 0.045, Math.PI / 2, 0, 0);
        b.add(A, plate(0.12, 0.2, 0.12, 1, 0.6, 0.03), s * 0.2, 0.86, -0.11, 0, 0, -s * 0.12);
      }
      b.add(D, cyl(0.11, 0.11, 0.54, 12), 0, 0.72, -0.28, 0, 0, Math.PI / 2);
      b.add(A, plate(0.3, 0.1, 0.09, 0.7, 1, 0.03), 0, 0.31, 0.12);
    }
  });
  names.torso = torso;
  if (phase) {
    // loose slivers of the drone that never quite finish arriving, plus violet seams
    const b = new Builder(), V = M.violetGlow;
    for (const [x, y, z, w, h] of [[0.56, 0.86, -0.12, 0.17, 0.03], [-0.6, 0.76, -0.05, 0.12, 0.025], [0.5, 0.28, -0.1, 0.1, 0.02], [-0.47, 0.34, 0.02, 0.19, 0.022], [0.3, 1.38, -0.15, 0.13, 0.025], [-0.34, 1.22, -0.1, 0.07, 0.05], [0.66, 0.6, 0.02, 0.05, 0.05]]) {
      b.add(x > 0 ? V : G, rbox(w, h, 0.03, 0.006, 1), x, y, z);
    }
    for (const s of [-1, 1]) {
      b.add(V, rbox(0.014, 0.3, 0.014, 0.004, 1), s * 0.285, 0.55, 0.14, 0, 0, -s * 0.28);
      b.add(V, rbox(0.19, 0.016, 0.014, 0.004, 1), s * 0.17, 0.725, 0.165, 0, s * 0.2, s * 0.14);
    }
    b.add(V, torus(0.28, 0.012, 6, 40), 0, 1.06, -0.19, 0.12, 0, 0);
    b.build(torso);
  }

  names.head = part(torso, 0, 0.99, 0.045, (b) => {
    b.add(D, sphere(0.15, 20, 16), 0, 0.015, -0.025, 0, 0, 0, 0.98, 1.28, 1.05);
    if (field) {
      // the helmet: pot and flared skirt, two rivets, and on a Warden a toothbrush moustache
      b.add(A, helmetGeo(), 0, 0.125, -0.02, 0, 0, 0, 1, 1, 1.1);
      for (const s of [-1, 1]) b.add(M.chrome, sphere(0.017, 6, 5), s * 0.2, 0.17, -0.03);
      if (elite) {
        // a white patch for the black moustache to show against, the face being black already
        const patch = rbox(0.29, 0.15, 0.03, 0.014, 1), uv = patch.attributes.uv;
        for (let i = 0; i < uv.count; i++) uv.setXY(i, 0.5, 0.86); // a point of the insignia's white disc: plain white cloth, with no material of its own
        b.add(M.armband, patch, 0, -0.072, 0.19);
        // the toothbrush itself: a thick solid black bar, its wings bent back round the curve of the face
        b.add(M.mustache, rbox(0.115, 0.066, 0.05, 0.018, 1), 0, -0.078, 0.224);
        for (const s of [-1, 1]) b.add(M.mustache, rbox(0.075, 0.066, 0.05, 0.018, 1), s * 0.09, -0.078, 0.205, 0, s * 0.5, 0);
      }
    } else b.add(A, dome(0.162, 0.4), 0, 0.045, -0.035, -0.45, 0, 0, 1, 1.2, 1.08);
    b.add(phase ? M.phaseFace : M.robotFace, faceGeo(), 0, 0, 0.025);
    for (const s of [-1, 1]) {
      b.add(D, cyl(0.055, 0.055, 0.05, 10), s * 0.152, 0, -0.03, 0, 0, Math.PI / 2);
      if (!field) b.add(A, rbox(0.025, 0.24, 0.07, 0.01, 1), s * 0.173, 0.11, -0.05, -0.25, 0, -s * 0.15);
    }
    if (heavy && !field) b.add(B, plate(0.035, 0.13, 0.2, 1, 0.5, 0.012), 0, 0.24, -0.05, -0.2, 0, 0);
  });

  names.head.scale.setScalar(heavy ? 1.28 : 1.34);

  const ax = 0.4; // shoulder pivot
  for (const [key, s] of [['armL', 1], ['armR', -1]]) {
    names[key] = part(torso, s * ax, 0.63, 0, (b) => {
      b.add(D, sphere(0.11), 0, -0.02, 0);
      // layered pauldron
      const p = heavy ? 1.22 : 1;
      b.add(A, dome(0.18 * p, 0.55), s * 0.05 * p, 0.015, 0, 0, 0, -s * 0.42, 1.08, 0.92, 1.12);
      b.add(B, dome(0.162 * p, 0.55), s * 0.085 * p, -0.055, 0, 0, 0, -s * 0.72, 1.06, 0.9, 1.1);
      b.add(G, rbox(0.11 * p, 0.012, 0.012, 0.004, 1), s * 0.075 * p, 0.045, 0.196 * p, -0.2, 0, -s * 0.42);
      const elbow = [s * 0.1, -0.33, -0.03];
      limb(b, D, [0, -0.02, 0], elbow, 0.062 * t);
      if (field) b.add(M.armband, armbandGeo(s, 0.098 * t, 0.15), s * 0.052, -0.165, -0.015, 0, 0, s * 0.31);
      b.add(B, plate(0.13 * t, 0.2, 0.14 * t, 0.8, 1, 0.05), s * 0.062, -0.21, -0.018, 0, 0, s * 0.31);
      b.add(D, sphere(0.078 * t), ...elbow);
      const hand = s < 0 ? [0.15, -0.34, 0.3] : [-0.28, -0.26, 0.5];
      limb(b, D, elbow, hand, 0.05);
      // flared forearm gauntlet
      const along = (k) => elbow.map((v, i) => v + (hand[i] - v) * k);
      limb(b, A, along(0.12), along(0.86), 0.082 * t, 0.098 * t);
      limb(b, D, along(0.86), along(0.93), 0.07 * t);
      limb(b, G, along(0.74), along(0.77), 0.101 * t);
      b.add(A, rbox(0.115, 0.115, 0.125, 0.035), ...hand);
      if (s < 0) {
        // plasma rifle
        const big = heavy ? 1.4 : 1;
        b.add(D, rbox(0.13 * big, 0.15 * big, 0.62, 0.04), 0.19, -0.28, 0.45);
        b.add(B, rbox(0.15 * big, 0.05, 0.4, 0.02, 1), 0.19, -0.19 - (big - 1) * 0.06, 0.45);
        b.add(D, cyl(0.04 * big, 0.04 * big, 0.3, 10), 0.19, -0.275, 0.88, Math.PI / 2, 0, 0);
        for (let i = 0; i < 3; i++) b.add(G, torus(0.047 * big, 0.009, 6, 16), 0.19, -0.275, 0.8 + i * 0.08);
        b.add(G, rbox(0.138 * big, 0.016, 0.34, 0.004, 1), 0.19, -0.28, 0.44);
      }
    });
  }
  // only the joint groups ever move: the merged meshes inside them stay where they were built
  root.traverse((o) => { if (o.isMesh) o.matrixAutoUpdate = false; });
  root.userData.names = Object.keys(names);
  for (const [k, v] of Object.entries(names)) v.name = k;
  return root;
}

/** The veteran of a type: the same geometry, its plate and lights swapped for blackened armour and amber. */
function veteran(M, type, field) {
  const root = prototype(M, type, false, field).clone(true);
  const plateOf = field ? { grunt: M.fieldArmor, phase: M.fieldArmor, sentinel: M.fieldHeavy, elite: M.fieldElite }[type]
    : { grunt: M.armor, phase: M.phaseArmor, sentinel: M.sentinelArmor, elite: M.eliteArmor }[type];
  root.traverse((o) => {
    if (!o.isMesh) return;
    if (o.material === plateOf) o.material = M.veteranArmor;
    else if (o.material === M.robotRed || o.material === M.phaseGlow) o.material = M.veteranGlow;
  });
  return root;
}

function prototype(M, type, armored = false, field = false) {
  const key = `${type}${armored ? '+' : ''}${field ? '@' : ''}`;
  if (!protos.has(key)) protos.set(key, armored ? veteran(M, type, field) : build(M, type, field));
  return protos.get(key);
}

/** Robot facing +Z. Geometry is shared between every instance of a type. `field` is the HASH BEACH army's dress. */
export function createRobot(M, type, armored = false, field = false) {
  const proto = prototype(M, type, armored, field), root = proto.clone(true);
  const parts = Object.fromEntries(prototype(M, type, false, field).userData.names.map((n) => [n, root.getObjectByName(n)]));
  if (type === 'sentinel') root.scale.setScalar(1.42);
  return { root, parts, muzzle: new THREE.Vector3(-0.21, 1.4, 1.03) };
}

export function animateRobot(model, phase, amount, time) {
  const p = model.parts, s = Math.sin(phase);
  p.legL.rotation.x = s * 0.6 * amount;
  p.legR.rotation.x = -s * 0.6 * amount;
  p.legLKnee.rotation.x = Math.max(0, -Math.cos(phase)) * 0.9 * amount;
  p.legRKnee.rotation.x = Math.max(0, Math.cos(phase)) * 0.9 * amount;
  p.torso.position.y = 1.05 + Math.abs(Math.cos(phase)) * 0.045 * amount + Math.sin(time * 2) * 0.008;
  p.torso.rotation.y = s * 0.09 * amount;
  p.torso.rotation.x = 0.07 * amount;
}
