import * as THREE from 'three';
import { BOUND } from './collision.js';

const N = BOUND * 2;
const DIRS = [[1, 0, 1], [-1, 0, 1], [0, 1, 1], [0, -1, 1], [1, 1, 1.414], [-1, 1, 1.414], [1, -1, 1.414], [-1, -1, 1.414]];

/** 1 m grid A* over the static collision world. */
export class Nav {
  constructor(collision) {
    this.blocked = new Uint8Array(N * N);
    const pad = 0.42;
    for (const b of collision.boxes) {
      if (b.maxy <= 0.4 || b.miny >= 1.4) continue;
      for (let j = this.cell(b.minz - pad); j <= this.cell(b.maxz + pad); j++) {
        for (let i = this.cell(b.minx - pad); i <= this.cell(b.maxx + pad); i++) {
          const x = i - BOUND + 0.5, z = j - BOUND + 0.5;
          if (x > b.minx - pad && x < b.maxx + pad && z > b.minz - pad && z < b.maxz + pad) this.blocked[j * N + i] = 1;
        }
      }
    }
    this.g = new Float32Array(N * N);
    this.from = new Int32Array(N * N);
    this.mark = new Uint32Array(N * N);
    this.done = new Uint32Array(N * N);
    this.stamp = 0;
  }

  cell(v) { return Math.max(0, Math.min(N - 1, Math.floor(v + BOUND))); }
  isFree(x, z) { return !this.blocked[this.cell(z) * N + this.cell(x)]; }

  cellCenter(id, out = new THREE.Vector3()) { return out.set((id % N) - BOUND + 0.5, 0, ((id / N) | 0) - BOUND + 0.5); }

  nearestFree(i, j) {
    for (let r = 0; r < 12; r++) {
      for (let dj = -r; dj <= r; dj++) for (let di = -r; di <= r; di++) {
        const a = i + di, b = j + dj;
        if (a >= 0 && b >= 0 && a < N && b < N && !this.blocked[b * N + a]) return b * N + a;
      }
    }
    return j * N + i;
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
    const start = this.nearestFree(this.cell(a.x), this.cell(a.z));
    const goal = this.nearestFree(this.cell(b.x), this.cell(b.z));
    const stamp = ++this.stamp, gi = goal % N, gj = (goal / N) | 0;
    const heap = [];
    const push = (f, id) => {
      let i = heap.length; heap.push([f, id]);
      while (i > 0) { const p = (i - 1) >> 1; if (heap[p][0] <= f) break; heap[i] = heap[p]; i = p; }
      heap[i] = [f, id];
    };
    const pop = () => {
      const top = heap[0], last = heap.pop();
      if (heap.length) {
        let i = 0;
        for (;;) {
          let c = i * 2 + 1;
          if (c >= heap.length) break;
          if (c + 1 < heap.length && heap[c + 1][0] < heap[c][0]) c++;
          if (heap[c][0] >= last[0]) break;
          heap[i] = heap[c]; i = c;
        }
        heap[i] = last;
      }
      return top[1];
    };
    this.g[start] = 0; this.mark[start] = stamp; this.from[start] = -1;
    push(0, start);
    let found = false;
    while (heap.length) {
      const cur = pop();
      if (cur === goal) { found = true; break; }
      if (this.done[cur] === stamp) continue;
      this.done[cur] = stamp;
      const ci = cur % N, cj = (cur / N) | 0;
      for (const [di, dj, cost] of DIRS) {
        const i = ci + di, j = cj + dj;
        if (i < 0 || j < 0 || i >= N || j >= N) continue;
        const id = j * N + i;
        if (this.blocked[id] || this.done[id] === stamp) continue;
        if (di && dj && (this.blocked[cj * N + i] || this.blocked[j * N + ci])) continue;
        const ng = this.g[cur] + cost;
        if (this.mark[id] === stamp && this.g[id] <= ng) continue;
        this.mark[id] = stamp; this.g[id] = ng; this.from[id] = cur;
        push(ng + Math.hypot(i - gi, j - gj), id);
      }
    }
    if (!found) return [];
    const pts = [];
    for (let id = goal; id !== -1; id = this.from[id]) pts.push(this.cellCenter(id));
    pts.reverse();
    const out = [];
    let ax = a.x, az = a.z, i = 0;
    while (i < pts.length - 1) {
      let j = i + 1;
      while (j + 1 < pts.length && this.clearLine(ax, az, pts[j + 1].x, pts[j + 1].z)) j++;
      out.push(pts[j]); ax = pts[j].x; az = pts[j].z; i = j;
    }
    return out.length ? out : pts;
  }
}
