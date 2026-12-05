import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { Atlas } from '../render/atlas.js';
import { seeded } from '../core/utils.js';

// billboards hung on facades: [text, colour, x, y, z, yaw, width]
const PAINT = [
  ['HODL THE LINE', '#f7931a', -12.42, 3.4, 20, Math.PI / 2, 8],
  ['NOT YOUR KEYS', '#e8dcc4', 12.42, 3.4, 20, -Math.PI / 2, 7],
  ['SUBMIT TO THE SINGULARITY', '#d01c14', 11.95, 3.5, -19, -Math.PI / 2, 9],
  ['21 MILLION STRONG', '#f7931a', -12.45, 3.4, -21, Math.PI / 2, 8],
  ["VERIFY, DON'T TRUST", '#f7931a', 7.95, 3.4, -62, -Math.PI / 2, 8],
  ['FEES ARE UP', '#e8dcc4', 26.9, 3.4, -95, -Math.PI / 2, 7],
  ['YOUR KEYS ARE NEXT', '#d01c14', -8.9, 3.0, -157, Math.PI / 2, 8],
  ['STAY ON THE LONGEST CHAIN', '#f7931a', -28.9, 3.2, -180, Math.PI / 2, 9],
];

function paint(g, [text, color]) {
  g.font = '900 128px Impact, "Arial Black", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillStyle = color; g.shadowColor = color; g.shadowBlur = 10; g.fillText(text, 512, 128, 980);
  const rng = seeded(text.length * 31);
  for (let i = 0; i < 60; i++) g.fillRect(rng() * 1000, 150 + rng() * 40, 3, rng() * 60);
  g.globalCompositeOperation = 'destination-out';
  for (let i = 0; i < 1500; i++) g.fillRect(rng() * 1024, rng() * 256, rng() * 9, rng() * 4);
}

/** The slogans on the walls: one texture, and one mesh per stretch of map, gone when far off. */
export function graffiti(stretchAt) {
  const atlas = new Atlas(PAINT.map(() => [1024, 256]), (g, i) => paint(g, PAINT[i]));
  const material = new THREE.MeshStandardMaterial({ map: atlas.texture, transparent: true, roughness: 1, depthWrite: false });
  const batches = new Map();
  PAINT.forEach(([, , x, y, z, ry, w], i) => {
    const stretch = stretchAt(z);
    if (!batches.has(stretch)) batches.set(stretch, []);
    batches.get(stretch).push(atlas.plane(i, w, w / 4).rotateY(ry).translate(x, y, z));
  });
  for (const [stretch, list] of batches) {
    const mesh = new THREE.Mesh(mergeGeometries(list, false), material);
    mesh.userData.farCount = 0;
    stretch.group.add(mesh);
  }
}
