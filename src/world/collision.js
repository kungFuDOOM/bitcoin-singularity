import * as THREE from 'three';
import { clamp } from '../core/utils.js';

export const BOUND = 49;
export const STEP = 0.35;

const _sight = new THREE.Vector3();

/** Static AABB collision world. */
export class Collision {
  constructor() { this.boxes = []; }

  add(cx, cz, w, d, h, y = 0, kind = 'wall') {
    this.boxes.push({ minx: cx - w / 2, maxx: cx + w / 2, miny: y, maxy: y + h, minz: cz - d / 2, maxz: cz + d / 2, kind });
  }

  /** Pushes a vertical cylinder (feet position) out of boxes. */
  resolve(pos, radius, height = 1.6) {
    for (let it = 0; it < 2; it++) {
      for (const b of this.boxes) {
        if (pos.y >= b.maxy - STEP || pos.y + height <= b.miny) continue;
        const nx = clamp(pos.x, b.minx, b.maxx), nz = clamp(pos.z, b.minz, b.maxz);
        const dx = pos.x - nx, dz = pos.z - nz, d2 = dx * dx + dz * dz;
        if (d2 >= radius * radius) continue;
        if (d2 > 1e-8) {
          const d = Math.sqrt(d2), push = (radius - d) / d;
          pos.x += dx * push; pos.z += dz * push;
        } else {
          const opts = [[pos.x - b.minx + radius, -1, 0], [b.maxx - pos.x + radius, 1, 0], [pos.z - b.minz + radius, 0, -1], [b.maxz - pos.z + radius, 0, 1]];
          opts.sort((a, c) => a[0] - c[0]);
          pos.x += opts[0][1] * opts[0][0]; pos.z += opts[0][2] * opts[0][0];
        }
      }
    }
    pos.x = clamp(pos.x, -BOUND, BOUND);
    pos.z = clamp(pos.z, -BOUND, BOUND);
  }

  /** Height of the surface under a cylinder. */
  floorAt(x, z, feetY, radius = 0.3) {
    let f = 0;
    for (const b of this.boxes) {
      if (b.maxy > feetY + STEP || b.maxy <= f) continue;
      if (x > b.minx - radius * 0.6 && x < b.maxx + radius * 0.6 && z > b.minz - radius * 0.6 && z < b.maxz + radius * 0.6) f = b.maxy;
    }
    return f;
  }

  /** Nearest hit of a ray against boxes and ground. */
  raycast(o, d, max = 200) {
    let best = max, hit = null, axis = 1, sign = 1;
    const ix = 1 / (d.x || 1e-9), iy = 1 / (d.y || 1e-9), iz = 1 / (d.z || 1e-9);
    for (const b of this.boxes) {
      const x1 = (b.minx - o.x) * ix, x2 = (b.maxx - o.x) * ix;
      const y1 = (b.miny - o.y) * iy, y2 = (b.maxy - o.y) * iy;
      const z1 = (b.minz - o.z) * iz, z2 = (b.maxz - o.z) * iz;
      const nx = Math.min(x1, x2), ny = Math.min(y1, y2), nz = Math.min(z1, z2);
      const tn = Math.max(nx, ny, nz);
      const tf = Math.min(Math.max(x1, x2), Math.max(y1, y2), Math.max(z1, z2));
      if (tn > tf || tn < 0 || tn >= best) continue;
      best = tn; hit = b;
      if (tn === nx) { axis = 0; sign = -Math.sign(d.x); } else if (tn === ny) { axis = 1; sign = -Math.sign(d.y); } else { axis = 2; sign = -Math.sign(d.z); }
    }
    if (d.y < 0) {
      const t = -o.y / d.y;
      if (t >= 0 && t < best) { best = t; hit = 'ground'; axis = 1; sign = 1; }
    }
    if (!hit) return null;
    const normal = new THREE.Vector3().setComponent(axis, sign);
    return { t: best, box: hit, normal, point: new THREE.Vector3().copy(o).addScaledVector(d, best) };
  }

  visible(a, b) {
    const d = _sight.subVectors(b, a);
    const len = d.length();
    if (len < 0.01) return true;
    return !this.raycast(a, d.divideScalar(len), len - 0.05);
  }
}
