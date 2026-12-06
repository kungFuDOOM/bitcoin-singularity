// Draws every machine on a crowded map from one BatchedMesh per material, so a fight of
// fourteen costs about the same draw calls as a fight of one. Each robot's own meshes are
// switched off and its joints' matrices copied across once a frame; everything else about
// it (posing, hit tests, wreckage) is untouched.
import * as THREE from 'three';
import { createRobot } from '../entities/robotModel.js';
import { TYPES } from '../entities/enemy.js';

const CAPACITY = 36; // machines at once, the falling ones included; any more draw themselves
const FINE_RANGE = 34; // beyond this the thin chrome pistons are left out

export class RobotBatch {
  constructor(parent, M) {
    const wanted = new Map(); // material -> { geometries, most (meshes in one robot), cast, receive }
    for (const type of Object.keys(TYPES)) {
      for (const armored of [false, true]) {
        const count = new Map();
        createRobot(M, type, armored, true).root.traverse((o) => {
          if (!o.isMesh) return;
          if (!wanted.has(o.material)) wanted.set(o.material, { geometries: new Set(), most: 0, cast: false, receive: false });
          const w = wanted.get(o.material);
          w.geometries.add(o.geometry);
          w.cast ||= o.castShadow; w.receive ||= o.receiveShadow;
          count.set(o.material, (count.get(o.material) || 0) + 1);
        });
        for (const [material, n] of count) wanted.get(material).most = Math.max(wanted.get(material).most, n);
      }
    }
    this.batches = new Map();
    for (const [material, w] of wanted) {
      let vertices = 0;
      for (const g of w.geometries) vertices += g.attributes.position.count;
      const mesh = new THREE.BatchedMesh(w.most * CAPACITY, vertices, 0, material);
      const ids = new Map();
      for (const g of w.geometries) ids.set(g, mesh.addGeometry(g));
      mesh.castShadow = w.cast; mesh.receiveShadow = w.receive;
      mesh.frustumCulled = false; // each part is culled on its own
      mesh.sortObjects = false;
      mesh.visible = false;
      parent.add(mesh);
      this.batches.set(material, { mesh, ids, used: 0, fine: material === M.chrome });
    }
    this.robots = [];
  }

  /** Takes over the drawing of a robot already in the scene; it is let go once it leaves. */
  add(model) {
    if (this.robots.length >= CAPACITY) return;
    const items = [];
    model.root.traverse((mesh) => {
      if (!mesh.isMesh) return;
      const batch = this.batches.get(mesh.material), id = batch?.ids.get(mesh.geometry);
      if (id === undefined) return;
      items.push({ mesh, batch, id: batch.mesh.addInstance(id) });
      batch.used++;
      mesh.visible = false;
      mesh.userData.batched = true;
    });
    this.robots.push({ root: model.root, items });
  }

  release(robot) {
    for (const { batch, id, mesh } of robot.items) {
      batch.mesh.deleteInstance(id);
      batch.used--;
      mesh.visible = true;
    }
  }

  dispose() {
    for (const { mesh } of this.batches.values()) mesh.dispose();
    this.robots.length = 0;
  }

  /** Once a frame, after everyone has moved. */
  sync(eye) {
    const robots = this.robots;
    let n = 0;
    for (let i = 0; i < robots.length; i++) {
      const robot = robots[i], root = robot.root;
      if (!root.parent) { this.release(robot); continue; }
      robots[n++] = robot;
      root.updateMatrixWorld(true);
      const far = (root.position.x - eye.x) ** 2 + (root.position.z - eye.z) ** 2 > FINE_RANGE * FINE_RANGE;
      for (const item of robot.items) {
        let shown = !(far && item.batch.fine);
        // a part knocked off (the head) takes its meshes with it
        for (let o = item.mesh.parent; shown && o; o = o === root ? null : o.parent) shown = o.visible;
        item.batch.mesh.setVisibleAt(item.id, shown);
        if (shown) item.batch.mesh.setMatrixAt(item.id, item.mesh.matrixWorld);
      }
    }
    robots.length = n;
    for (const batch of this.batches.values()) batch.mesh.visible = batch.used > 0;
  }
}
