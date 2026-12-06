import * as THREE from 'three';
import { BOUNDS } from '../world/layout.js';
import { torus } from '../render/builder.js';
import { rand, TAU } from '../core/utils.js';

export const OVERCHARGE = { time: 10, damage: 1.6, interval: 0.67, recoil: 0.7, dropChance: 0.12 };

let shared = null;
function orbAssets() {
  if (shared) return shared;
  const glow = (r, g, b, o = 1) => new THREE.MeshBasicMaterial({ color: new THREE.Color(r, g, b), transparent: o < 1, opacity: o, blending: o < 1 ? THREE.AdditiveBlending : THREE.NormalBlending, depthWrite: o >= 1 });
  return (shared = {
    core: new THREE.SphereGeometry(0.1, 16, 12), shell: new THREE.SphereGeometry(0.31, 24, 18),
    wire: torus(0.31, 0.007, 5, 48), orbit: torus(0.48, 0.018, 6, 56), halo: new THREE.RingGeometry(0.5, 0.62, 40),
    arrow: new THREE.CylinderGeometry(0.012, 0.012, 0.3, 6).translate(0, 0.15, 0), tip: new THREE.ConeGeometry(0.04, 0.09, 8).translate(0, 0.32, 0),
    bead: new THREE.SphereGeometry(0.045, 10, 8),
    white: glow(3.2, 4.2, 4.6), cyan: glow(0.2, 2.1, 2.8), violet: glow(1.5, 0.35, 3),
    glass: glow(0.1, 0.38, 0.8, 0.34), floor: new THREE.MeshBasicMaterial({ color: new THREE.Color(0.3, 1.5, 2.4), transparent: true, opacity: 0.6, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }),
  });
}

/** The Overcharge pickup: a little Bloch sphere with a state vector and an orbiting ring. */
export function createQubit(glowTex) {
  const A = orbAssets(), root = new THREE.Group(), orb = new THREE.Group();
  const add = (parent, geo, mat, rx = 0, ry = 0) => { const m = new THREE.Mesh(geo, mat); m.rotation.set(rx, ry, 0); parent.add(m); return m; };
  add(orb, A.core, A.white);
  add(orb, A.shell, A.glass);
  add(orb, A.wire, A.cyan, Math.PI / 2);
  add(orb, A.wire, A.violet);
  add(orb, A.wire, A.violet, 0, Math.PI / 2);
  const vector = new THREE.Group();
  add(vector, A.arrow, A.white); add(vector, A.tip, A.white);
  orb.add(vector);
  const orbit = new THREE.Group();
  add(orbit, A.orbit, A.cyan, Math.PI / 2);
  add(orbit, A.bead, A.white).position.set(0.48, 0, 0);
  const aura = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: new THREE.Color(0.55, 0.6, 2), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0.75 }));
  aura.scale.setScalar(1.7);
  const body = new THREE.Group();
  body.add(orb, orbit, aura);
  const floor = add(root, A.halo, A.floor, -Math.PI / 2);
  root.add(body);
  return { root, body, orb, orbit, vector, floor, aura };
}

export function animateQubit(q, t, y) {
  q.body.position.y = y + Math.sin(t * 2.6) * 0.1;
  q.orb.rotation.y = t * 2.2;
  q.vector.rotation.set(0.75 + Math.sin(t * 1.9) * 0.55, t * 3.1, 0);
  q.orbit.rotation.set(0.5, t * 1.3, 0.45 + Math.sin(t) * 0.25);
  q.floor.position.y = 0.05;
  q.floor.scale.setScalar(1 + Math.sin(t * 5) * 0.12);
  q.aura.scale.setScalar(1.6 + Math.sin(t * 7) * 0.2);
}

/** A translucent copy of a robot's current pose, left behind when it phases. */
export class Afterimage {
  constructor(scene, source, life = 0.75) {
    this.scene = scene;
    this.material = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.18, 0.85, 1.5), transparent: true, opacity: 0.5, blending: THREE.AdditiveBlending, depthWrite: false });
    this.root = source.clone(true);
    this.root.traverse((o) => {
      if (!o.isMesh) return;
      if (o.userData.batched) o.visible = true; // a batched machine's own meshes are switched off
      o.material = this.material; o.castShadow = false; o.receiveShadow = false;
    });
    this.base = this.root.position.clone();
    this.scale = this.root.scale.clone();
    this.life = this.max = life;
    this.hold = false;
    scene.add(this.root);
  }

  update(dt, time) {
    if (!this.hold) this.life -= dt;
    const k = Math.max(0, this.life / this.max);
    const tear = Math.sin(time * 43) > 0.55 ? 1 : 0;
    this.material.opacity = 0.5 * k * (tear ? 0.55 : 1);
    this.material.color.setRGB(tear ? 1.1 : 0.18, tear ? 0.25 : 0.85, 1.7);
    this.root.position.set(this.base.x + tear * 0.07, this.base.y, this.base.z);
    this.root.scale.set(this.scale.x * (1 + (1 - k) * 0.25), this.scale.y * (1 + tear * 0.03), this.scale.z);
    if (this.life > 0) return true;
    this.remove();
    return false;
  }

  remove() { this.scene.remove(this.root); this.material.dispose(); }
}

const _a = new THREE.Vector3(), _b = new THREE.Vector3();

/**
 * A spot 3-6 m away that a Phase Drone can legally jump to: walkable, clear of
 * walls and bodies, with open air between here and there, and a view of its target.
 */
export function findPhaseSpot(game, e) {
  const nav = game.nav, collision = game.world.collision;
  const t = e.target;
  let fallback = null;
  for (let i = 0; i < 28; i++) {
    const a = rand(TAU), d = rand(3, 6);
    const x = e.pos.x + Math.cos(a) * d, z = e.pos.z + Math.sin(a) * d;
    if (x < BOUNDS.minX + 1 || x > BOUNDS.maxX - 1 || z < BOUNDS.minZ + 1 || z > BOUNDS.maxZ - 1 || !nav.isFree(x, z)) continue;
    const spot = new THREE.Vector3(x, 0, z);
    spot.y = collision.floorAt(x, z, e.pos.y, e.radius);
    const pushed = spot.clone();
    collision.resolve(pushed, e.radius + 0.1);
    if (pushed.distanceToSquared(spot) > 1e-6) continue;
    if ([game.player, ...game.teammates, ...game.enemies].some((o) => o !== e && o.alive && Math.hypot(o.pos.x - x, o.pos.z - z) < (o.team === 'coin' ? 4 : 1.2))) continue;
    if (!collision.visible(_a.set(e.pos.x, e.pos.y + 1.2, e.pos.z), _b.set(x, spot.y + 1.2, z))) continue;
    if (!t || collision.visible(_a.set(x, spot.y + 1.9, z), t.center())) return spot;
    fallback ||= spot;
  }
  // a drone already hunting may jump blind; one holding a firing line keeps it
  return e.los ? null : fallback;
}
