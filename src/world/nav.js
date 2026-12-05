import * as THREE from 'three';
import { BOUNDS } from './layout.js';

const { minX, minZ } = BOUNDS;
const NX = BOUNDS.maxX - minX, NZ = BOUNDS.maxZ - minZ, CELLS = NX * NZ;
const DIRS = [[1, 0, 1], [-1, 0, 1], [0, 1, 1], [0, -1, 1], [1, 1, 1.414], [-1, 1, 1.414], [1, -1, 1.414], [-1, -1, 1.414]];

const cellX = (id) => minX + (id % NX) + 0.5;
const cellZ = (id) => minZ + ((id / NX) | 0) + 0.5;

/** 1 m grid A* over the static collision world. */
export class Nav {
  constructor(collision) {
    this.blocked = new Uint8Array(CELLS);
    const pad = 0.42;
    for (const b of collision.boxes) {
      if (b.maxy <= 0.4 || b.miny >= 1.4) continue;
      for (let j = this.row(b.minz - pad); j <= this.row(b.maxz + pad); j++) {
        for (let i = this.col(b.minx - pad); i <= this.col(b.maxx + pad); i++) {
          const x = minX + i + 0.5, z = minZ + j + 0.5;
          if (x > b.minx - pad && x < b.maxx + pad && z > b.minz - pad && z < b.maxz + pad) this.blocked[j * NX + i] = 1;
        }
      }
    }
    this.g = new Float32Array(CELLS);
    this.from = new Int32Array(CELLS);
    this.mark = new Uint32Array(CELLS);
    this.done = new Uint32Array(CELLS);
    this.stamp = 0;
    // the open list (a binary heap) and the cells of the route found, reused by every search
    this.costs = new Float64Array(1024);
    this.ids = new Int32Array(1024);
    this.size = 0;
    this.route = [];
  }

  push(f, id) {
    if (this.size === this.ids.length) {
      const costs = new Float64Array(this.size * 2), ids = new Int32Array(this.size * 2);
      costs.set(this.costs); ids.set(this.ids);
      this.costs = costs; this.ids = ids;
    }
    const { costs, ids } = this;
    let i = this.size++;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (costs[p] <= f) break;
      costs[i] = costs[p]; ids[i] = ids[p]; i = p;
    }
    costs[i] = f; ids[i] = id;
  }

  /** Removes and returns the cheapest cell. */
  pop() {
    const { costs, ids } = this;
    const top = ids[0], n = --this.size, f = costs[n], id = ids[n];
    if (n) {
      let i = 0;
      for (;;) {
        let c = i * 2 + 1;
        if (c >= n) break;
        if (c + 1 < n && costs[c + 1] < costs[c]) c++;
        if (costs[c] >= f) break;
        costs[i] = costs[c]; ids[i] = ids[c]; i = c;
      }
      costs[i] = f; ids[i] = id;
    }
    return top;
  }

  col(x) { return Math.max(0, Math.min(NX - 1, Math.floor(x - minX))); }
  row(z) { return Math.max(0, Math.min(NZ - 1, Math.floor(z - minZ))); }
  isFree(x, z) { return !this.blocked[this.row(z) * NX + this.col(x)]; }

  cellCenter(id, out = new THREE.Vector3()) { return out.set(cellX(id), 0, cellZ(id)); }

  /** The id of the free cell nearest to a world position. */
  nearestFree(x, z) {
    const i = this.col(x), j = this.row(z);
    for (let r = 0; r < 12; r++) {
      for (let dj = -r; dj <= r; dj++) for (let di = -r; di <= r; di++) {
        const a = i + di, b = j + dj;
        if (a >= 0 && b >= 0 && a < NX && b < NZ && !this.blocked[b * NX + a]) return b * NX + a;
      }
    }
    return j * NX + i;
  }

  clearLine(ax, az, bx, bz) {
    const len = Math.hypot(bx - ax, bz - az), steps = Math.ceil(len / 0.4);
    for (let s = 1; s <= steps; s++) {
      if (!this.isFree(ax + ((bx - ax) * s) / steps, az + ((bz - az) * s) / steps)) return false;
    }
    return true;
  }

  /** Returns a smoothed list of waypoints from a to b. */
  path(a, b) {
    if (this.clearLine(a.x, a.z, b.x, b.z)) return [new THREE.Vector3(b.x, 0, b.z)];
    const start = this.nearestFree(a.x, a.z);
    const goal = this.nearestFree(b.x, b.z);
    const stamp = ++this.stamp, gi = goal % NX, gj = (goal / NX) | 0;
    this.size = 0;
    this.g[start] = 0; this.mark[start] = stamp; this.from[start] = -1;
    this.push(0, start);
    let found = false;
    while (this.size) {
      const cur = this.pop();
      if (cur === goal) { found = true; break; }
      if (this.done[cur] === stamp) continue;
      this.done[cur] = stamp;
      const ci = cur % NX, cj = (cur / NX) | 0;
      for (let n = 0; n < DIRS.length; n++) {
        const dir = DIRS[n], di = dir[0], dj = dir[1];
        const i = ci + di, j = cj + dj;
        if (i < 0 || j < 0 || i >= NX || j >= NZ) continue;
        const id = j * NX + i;
        if (this.blocked[id] || this.done[id] === stamp) continue;
        if (di && dj && (this.blocked[cj * NX + i] || this.blocked[j * NX + ci])) continue;
        const ng = this.g[cur] + dir[2];
        if (this.mark[id] === stamp && this.g[id] <= ng) continue;
        this.mark[id] = stamp; this.g[id] = ng; this.from[id] = cur;
        this.push(ng + Math.hypot(i - gi, j - gj), id);
      }
    }
    if (!found) return [];
    const route = this.route;
    route.length = 0;
    for (let id = goal; id !== -1; id = this.from[id]) route.push(id);
    route.reverse();
    // only the waypoints kept after smoothing become vectors
    const out = [];
    let ax = a.x, az = a.z, i = 0;
    while (i < route.length - 1) {
      let j = i + 1;
      while (j + 1 < route.length && this.clearLine(ax, az, cellX(route[j + 1]), cellZ(route[j + 1]))) j++;
      out.push(this.cellCenter(route[j])); ax = cellX(route[j]); az = cellZ(route[j]); i = j;
    }
    return out.length ? out : route.map((id) => this.cellCenter(id));
  }
}
