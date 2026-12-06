// Set dressing: coin soldiers out of the fight, propped against cover or flat on the sand,
// several short an arm or a leg (bandaged stumps, chipped rims). Baked into a few merged
// meshes per stretch of map, so a dozen of them cost about as much as one live one.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { createCoin } from '../../entities/coinModel.js';

// [x, z, facing, pose, missing, backing]. Sitters face south, towards whoever comes up the
// beach, with their back to `backing`, which the map builds for them ('wall': already there).
export const WOUNDED = [
  [-4.6, 38.2, -2.5, 'lie', 'legR'], [7.2, 23.6, -0.15, 'sit', 'armL', 'bags'], [-9.3, 18.9, 0.35, 'sit', 'legL', 'hog'], [13.4, 33.4, -1.9, 'lie', null],
  [-19.8, 4.2, 0.9, 'lie', 'armR'], [4.6, -7.6, -0.25, 'sit', 'legR', 'hog'], [7.4, -44.85, 0, 'sit', 'legL', 'wall'], [-11.4, -44.85, 0.2, 'sit', 'armR', 'wall'],
  [18.6, -44.85, -0.2, 'sit', null, 'wall'], [-3.4, -66.2, 2.2, 'lie', 'armL'], [17.6, -103, -0.3, 'sit', 'armR', 'bags'], [-9.6, -119, 1.4, 'lie', 'legR'],
  [-14.2, -150.9, 0.4, 'sit', 'armL', 'bags'], [-15.6, -182.4, -0.7, 'lie', null], [5.4, -207.5, -0.1, 'sit', 'legL', 'bags'],
];

const SQUAD_COLOURS = [0xf7931a, 0x2f8cff, 0xd8261c, 0xcfd4dc];

/** Characters' many plain materials, folded into one by moving their colour into the vertices. */
function bake(geometry, material) {
  const color = geometry.attributes.color, c = material.color;
  for (let i = 0; i < color.count; i++) color.setXYZ(i, color.getX(i) * c.r, color.getY(i) * c.g, color.getZ(i) * c.b);
}

/** Returns one group per stretch that has any, and the stumps that still spit the odd spark. */
export function buildWounded(M, stretches, stretchAt) {
  const matte = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.68, metalness: 0.15, emissive: 0x0d0a06 });
  const own = new Set([M.gold, M.faceFront, M.faceBack]);
  const buckets = new Map(), stumps = [], groups = [];
  WOUNDED.forEach(([x, z, yaw, pose, missing], i) => {
    const coin = createCoin(M, { accent: SQUAD_COLOURS[i % SQUAD_COLOURS.length], missing, rifle: !missing }); // the injured have put theirs down
    const { root, legs, body } = coin;
    root.rotation.order = 'YXZ';
    if (pose === 'sit') {
      root.position.set(x, -0.38, z);
      root.rotation.set(-0.2, yaw, ((i % 3) - 1) * 0.09);
      // legs splayed, so a missing one shows beside the rifle
      legs[0].rotation.set(-1.32, 0, -0.62); legs[1].rotation.set(-1.38, 0, 0.66);
      body.rotation.z = ((i % 5) - 2) * 0.05;
    } else {
      root.position.set(x, 0.3, z);
      root.rotation.set(-Math.PI / 2 + 0.05, yaw, ((i % 3) - 1) * 0.12);
      legs[0].rotation.x = 0.12; legs[1].rotation.x = -0.2;
    }
    root.updateMatrixWorld(true);
    if (missing) {
      const s = missing.endsWith('L') ? 1 : -1;
      const at = missing.startsWith('arm') ? body.localToWorld(new THREE.Vector3(s * 0.68, 0.66, 0.11)) : legs[s > 0 ? 1 : 0].localToWorld(new THREE.Vector3(0, -0.27, 0));
      stumps.push(at);
    }
    const stretch = stretchAt(z);
    if (!buckets.has(stretch)) buckets.set(stretch, new Map());
    const mine = buckets.get(stretch);
    root.traverse((o) => {
      if (!o.isMesh) return;
      const g = o.geometry.applyMatrix4(o.matrixWorld);
      const material = own.has(o.material) ? o.material : matte;
      if (material === matte) bake(g, o.material);
      if (!mine.has(material)) mine.set(material, []);
      mine.get(material).push(g);
    });
  });
  for (const stretch of stretches) {
    const mine = buckets.get(stretch);
    if (!mine) continue;
    const group = new THREE.Group();
    let minZ = Infinity, maxZ = -Infinity;
    for (const [material, list] of mine) {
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
  return { groups, stumps, list: WOUNDED.map((w) => w.slice(0, 5)) };
}
