// Set dressing: coin soldiers out of the fight, propped against cover, flat on their backs or
// being hauled out by a mate, most of them short an arm or a leg: a fat bandaged stump, a bite
// out of the rim on that side and the limb lying close by. Baked into a few merged meshes per
// stretch of map, so a couple of dozen cost about as much as a few live ones.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { createCoin, addLostLimb } from '../../entities/coinModel.js';
import { Builder } from '../../render/builder.js';

// [x, z, facing, pose, missing, backing]. Sitters face south, towards whoever comes up the
// beach, with their back to `backing`, which the map builds for them ('wall': already there).
// 'drag' is two coins: the casualty and the one hauling them backwards by the shoulders.
export const WOUNDED = [
  [-4.6, 38.2, -2.5, 'lie', 'legR'], [7.2, 23.6, -0.15, 'sit', 'armL', 'bags'], [-9.3, 18.9, 0.35, 'sit', 'legL', 'hog'], [13.4, 33.4, -1.9, 'lie', null],
  [-19.8, 4.2, 0.9, 'lie', 'armR'], [4.6, -7.6, -0.25, 'sit', 'legR', 'hog'], [7.4, -44.85, 0, 'sit', 'legL', 'wall'], [-11.4, -44.85, 0.2, 'sit', 'armR', 'wall'],
  [18.6, -44.85, -0.2, 'sit', null, 'wall'], [-3.4, -66.2, 2.2, 'lie', 'armL'], [17.6, -103, -0.3, 'sit', 'armR', 'bags'], [-9.6, -119, 1.4, 'lie', 'legR'],
  [-14.2, -150.9, 0.4, 'sit', 'armL', 'bags'], [-15.6, -182.4, -0.7, 'lie', null], [5.4, -207.5, -0.1, 'sit', 'legL', 'bags'],
  // the worst of it is down on the sand
  [-3.4, 29.6, 0.5, 'drag', 'legL'], [11.2, 27.2, -0.4, 'lie', 'armR'], [-13.6, 24.8, 0.3, 'lie', 'legR'], [3.4, 17.2, -2.6, 'lie', 'armL'],
  [-23.5, 15.2, -0.6, 'drag', 'armL'], [17.4, 5.8, 0.7, 'lie', 'legL'], [1.8, -30.1, 0, 'sit', 'armR', 'wall'], [14.4, -44.85, 0.1, 'sit', 'armL', 'wall'],
  [-18.2, -44.85, -0.1, 'sit', 'legR', 'wall'], [23.6, -22.4, 0.9, 'drag', 'legR'],
];

const SQUAD_COLOURS = [0xf7931a, 0x2f8cff, 0xd8261c, 0xcfd4dc];

/** Characters' many plain materials, folded into one by moving their colour into the vertices. */
function bake(geometry, material) {
  const color = geometry.attributes.color, c = material.color;
  for (let i = 0; i < color.count; i++) color.setXYZ(i, color.getX(i) * c.r, color.getY(i) * c.g, color.getZ(i) * c.b);
}

/** Poses one coin. `x`, `z` is the spot, `yaw` its facing. */
function pose(coin, kind, x, z, yaw, i) {
  const { root, legs, body } = coin;
  root.rotation.order = 'YXZ';
  if (kind === 'sit') {
    root.position.set(x, -0.38, z);
    root.rotation.set(-0.16, yaw, ((i % 3) - 1) * 0.09);
    // legs splayed wide, so the stump of a missing one stands out against the sand
    legs[0].rotation.set(-1.15, 0, -0.95); legs[1].rotation.set(-1.2, 0, 0.98);
    body.rotation.z = ((i % 5) - 2) * 0.04;
  } else if (kind === 'lie') {
    // flat on their back, a little propped on the pack
    root.position.set(x, 0.32, z);
    root.rotation.set(-Math.PI / 2 + 0.22, yaw, ((i % 3) - 1) * 0.1);
    legs[0].rotation.set(0.22, 0, -0.62); legs[1].rotation.set(0.22, 0, 0.62);
  } else if (kind === 'dragged') {
    // on the back, head towards the one hauling, feet trailing
    root.position.set(x, 0.3, z);
    root.rotation.set(-Math.PI / 2 + 0.14, yaw, 0.04);
    legs[0].rotation.set(0.2, 0, -0.5); legs[1].rotation.set(0.2, 0, 0.5);
  } else { // 'haul': leaning back into it, legs braced
    root.position.set(x, -0.04, z);
    root.rotation.set(0.42, yaw, -0.06);
    legs[0].rotation.set(-1.05, 0, 0.12); legs[1].rotation.set(0.15, 0, -0.12);
    body.rotation.x = 0.1;
  }
  root.updateMatrixWorld(true);
}

/** The ground a posed coin covers: a circle round the middle of its footprint, from the rim, the helmet, the hands and the feet. */
function footprint(coin, kind, group) {
  const pts = [[0, 0.98, 0], [0.55, 0.98, 0], [-0.55, 0.98, 0], [0, 1.5, 0], [0, 0.45, 0], [0, 1.65, 0], [0.8, 0.45, 0.1], [-0.8, 0.45, 0.1]].map((p) => coin.body.localToWorld(new THREE.Vector3(...p)));
  for (const leg of coin.legs) pts.push(leg.localToWorld(new THREE.Vector3(0, -0.5, 0.1)));
  const x0 = Math.min(...pts.map((p) => p.x)), x1 = Math.max(...pts.map((p) => p.x)), z0 = Math.min(...pts.map((p) => p.z)), z1 = Math.max(...pts.map((p) => p.z));
  return { kind, group, x: (x0 + x1) / 2, z: (z0 + z1) / 2, r: Math.max(x1 - x0, z1 - z0) / 2 };
}

/** Returns one group per stretch that has any, and the stumps that still spit the odd spark. */
export function buildWounded(M, stretches, stretchAt) {
  const matte = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.68, metalness: 0.15, emissive: 0x0d0a06 });
  const own = new Set([M.gold, M.faceFront, M.faceBack, M.bandage]);
  const buckets = new Map(), stumps = [], groups = [], items = [];
  const bucket = (z) => {
    const stretch = stretchAt(z);
    if (!buckets.has(stretch)) buckets.set(stretch, new Map());
    return buckets.get(stretch);
  };
  const file = (mine, geometry, source) => {
    const material = own.has(source) ? source : matte;
    if (material === matte) bake(geometry, source);
    if (!mine.has(material)) mine.set(material, []);
    mine.get(material).push(geometry);
  };
  const add = (mine, coin) => coin.root.traverse((o) => {
    if (o.isMesh) file(mine, o.geometry.applyMatrix4(o.matrixWorld), o.material);
  });
  WOUNDED.forEach(([x, z, yaw, kind, missing], i) => {
    const mine = bucket(z), accent = SQUAD_COLOURS[i % SQUAD_COLOURS.length];
    const coin = createCoin(M, { accent, missing, rifle: !missing }); // the injured have put theirs down
    pose(coin, kind === 'drag' ? 'dragged' : kind, x, z, yaw, i);
    add(mine, coin);
    items.push(footprint(coin, 'coin', i));
    const forward = [Math.sin(yaw), Math.cos(yaw)], right = [Math.cos(yaw), -Math.sin(yaw)];
    if (kind === 'drag') {
      // the hauler behind their head, facing them and walking backwards
      const helper = createCoin(M, { accent: SQUAD_COLOURS[(i + 1) % SQUAD_COLOURS.length], rifle: false });
      pose(helper, 'haul', x - forward[0] * 3.1, z - forward[1] * 3.1, yaw + Math.PI, i); // beyond the casualty's head, facing them
      add(mine, helper);
      items.push(footprint(helper, 'helper', i));
    }
    if (!missing) return;
    const side = missing.endsWith('L') ? 1 : -1, arm = missing.startsWith('arm');
    stumps.push(arm ? coin.body.localToWorld(new THREE.Vector3(side * 0.77, 0.7, 0.13)) : coin.legs[side > 0 ? 1 : 0].localToWorld(new THREE.Vector3(0, -0.29, 0)));
    // the limb itself, close by on the side it came off
    const b = new Builder();
    const along = kind === 'sit' ? 0.85 : kind === 'drag' ? 1.25 : arm ? -0.15 : 0.75;
    const out = side * (arm ? 1.12 : 0.72);
    const lx = x + right[0] * out + forward[0] * along, lz = z + right[1] * out + forward[1] * along;
    items.push({ kind: 'limb', group: i, x: lx, z: lz, r: 0.4 });
    addLostLimb(b, M, missing, lx, lz, yaw + side * (0.5 + (i % 3) * 0.4), 0.1);
    for (const [material, list] of b.parts) for (const g of list) file(mine, g, material);
    b.parts.clear();
  });
  for (const stretch of stretches) {
    const mine = buckets.get(stretch);
    if (!mine) continue;
    const group = new THREE.Group();
    let minZ = Infinity, maxZ = -Infinity;
    for (const [material, list] of mine) {
      for (const g of list) if (g.index) throw new Error('wounded geometry must not be indexed');
      const mesh = new THREE.Mesh(mergeGeometries(list, false), material);
      for (const g of list) g.dispose();
      mesh.geometry.computeBoundingBox();
      mesh.geometry.computeBoundingSphere();
      minZ = Math.min(minZ, mesh.geometry.boundingBox.min.z); maxZ = Math.max(maxZ, mesh.geometry.boundingBox.max.z);
      mesh.castShadow = material === matte;
      mesh.receiveShadow = true;
      group.add(mesh);
    }
    stretch.group.parent.add(group);
    groups.push({ group, minZ, maxZ });
  }
  return { groups, stumps, items, list: WOUNDED.map((w) => w.slice(0, 5)) };
}
