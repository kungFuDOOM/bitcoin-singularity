// Red banners with the machine army's white disc and black gear (render/insignia.js) hanging
// on the bunkers. Each is a flat plane cut from the one shared texture and merged into its
// stretch's static mesh with every other banner; the cloth sways in the vertex shader.
import * as THREE from 'three';
import { insigniaTexture, clothUVs } from '../../render/insignia.js';
import { matrix } from '../../core/utils.js';

/** One material for every banner: the shared cloth texture, with a slow ripple that grows towards the free edge. */
export function bannerMaterial() {
  const time = { value: 0 };
  const mat = new THREE.MeshStandardMaterial({
    map: insigniaTexture(), roughness: 0.9, metalness: 0, side: THREE.DoubleSide,
    emissive: 0xffffff, emissiveMap: insigniaTexture(), emissiveIntensity: 0.3,
  });
  mat.userData.noShadow = true;
  mat.userData.time = time;
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = time;
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nattribute float aSway;\nuniform float uTime;')
      .replace('#include <begin_vertex>', `#include <begin_vertex>
float ph = uTime * 1.9 + position.x * 0.7 + position.z * 0.7 + position.y * 0.45;
transformed += normal * (sin(ph) + 0.5 * sin(ph * 2.1 + 1.3)) * 0.07 * aSway;`);
  };
  return mat;
}

/**
 * A banner `w` wide and `h` tall, centred at (x, y, z) and turned `ry` about the vertical,
 * its cloth facing local +z. `flag` fixes the near edge (a flag on a pole) rather than the top edge (hanging).
 */
function bannerGeometry(x, y, z, ry, w, h, flag = false) {
  const g = new THREE.PlaneGeometry(w, h, 4, 6).toNonIndexed();
  clothUVs(g, w, h);
  const p = g.attributes.position, sway = new Float32Array(p.count);
  for (let i = 0; i < p.count; i++) {
    // 0 at the fixed edge (the top of a hanging banner, the pole side of a flag), 1 at the far edge
    sway[i] = flag ? p.getX(i) / w + 0.5 : 0.5 - p.getY(i) / h;
  }
  g.setAttribute('aSway', new THREE.BufferAttribute(sway, 1));
  g.applyMatrix4(matrix(x, y, z, 0, ry, 0, 1, 1, 1));
  g.userData = { big: true };
  return g;
}

/** Adds a banner's plane to a stretch's builder, under the banner material. */
export function addBanner(builder, mat, ...args) {
  const g = bannerGeometry(...args);
  if (!builder.parts.has(mat)) builder.parts.set(mat, []);
  builder.parts.get(mat).push(g);
}
