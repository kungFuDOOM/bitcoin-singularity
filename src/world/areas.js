import * as THREE from 'three';
import { CITY_SPAWNS, SPAWNS } from './world.js';

/** Further up a map the machines should mostly come from ahead, and from far enough off to be allowed in. */
export function spawnsAhead(at, spawns, count) {
  const dist = ([x, z]) => Math.hypot(x - at[0], z - at[1]);
  const rank = (s) => dist(s) + (s[1] > at[1] + 10 ? 25 : 0);
  return spawns.filter((s) => dist(s) > 20).sort((p, q) => rank(p) - rank(q)).slice(0, count);
}

/**
 * One fighting area per wave, in order along the push north to the core. `at` is the
 * marked spot, `spawns` how many of the nearest spawn points feed the wave, `ammo` the
 * crates laid out round the ring during the break, clear of the street furniture.
 */
export const AREAS = [
  { name: 'GENESIS ROW', at: [0, 40], spawns: 5, ammo: [] },
  { name: 'LEDGER WEST', at: [-24, 0], spawns: 4, ammo: [[-22, -4], [-20.2, 0.8], [-28.4, 0]] },
  { name: 'EAST BLOCK', at: [27, 0], spawns: 4, ammo: [[30.9, 2], [23.1, -2], [24.2, 3]] },
  { name: 'NORTH NODE', at: [0, -25], spawns: 5, ammo: [[-3, -21.8], [3, -28.2], [-3.2, -28]] },
  { name: 'HASH ALLEY', at: [0, -63], spawns: 5, ammo: [[-2.5, -60], [2.5, -66], [-2.8, -67.5]] },
  { name: 'MEMPOOL YARDS', at: [-10, -93], spawns: 6, ammo: [[-13.5, -90], [-6.5, -96.5], [-14, -96.5]] },
  { name: 'HALVING BRIDGE', at: [0, -123], spawns: 6, ammo: [[-4, -120], [4, -125], [-4.2, -126.5]] },
  { name: 'COLD STORAGE', at: [14, -151], spawns: 6, ammo: [[10.5, -148], [17.5, -154], [10.8, -155]] },
  { name: 'ORPHAN BLOCKS', at: [-10, -178], spawns: 6, ammo: [[-13.5, -176], [-7, -181], [-13, -182]] },
  { name: 'CORE GATE', at: [0, -202], spawns: 7, ammo: [[-3, -199], [3, -204], [-3.4, -205]] },
].map((a) => {
  const dist = ([x, z]) => Math.hypot(x - a.at[0], z - a.at[1]);
  // the old city keeps its own spawn points
  if (a.at[1] > -50) return { ...a, spawns: [...CITY_SPAWNS].sort((p, q) => dist(p) - dist(q)).slice(0, a.spawns) };
  return { ...a, spawns: spawnsAhead(a.at, SPAWNS, a.spawns) };
});

/** Where the machines pour in during the core fight: the arena and the ground before the gate. */
export const CORE_SPAWNS = SPAWNS.filter(([, z]) => z < -195);

/** How close the player has to get for an area to count as reached. */
export const AREA_RADIUS = 7;

// Unlit, normally blended and kept low in brightness: unlike additive light,
// overlapping layers can never add up to a white-out, however close the camera gets.
const GOLD = [1.9, 1.05, 0.1];

const holo = (opacity) => new THREE.MeshBasicMaterial({
  color: new THREE.Color(...GOLD), vertexColors: true, transparent: true, opacity, depthWrite: false, side: THREE.DoubleSide, fog: false,
});

/** Gives a geometry a per-vertex alpha, by default fully solid. */
function shade(geometry, alpha = () => 1) {
  const p = geometry.attributes.position;
  const colors = new Float32Array(p.count * 4).fill(1);
  for (let i = 0; i < p.count; i++) colors[i * 4 + 3] = alpha(p.getY(i));
  return geometry.setAttribute('color', new THREE.BufferAttribute(colors, 4));
}

/** An open light column standing on y = 0, soft at the foot and fading out towards the top. */
const column = (radius, height) => shade(
  new THREE.CylinderGeometry(radius, radius, height, 10, 24, true).translate(0, height / 2, 0),
  (y) => Math.min(1, (y / height) * 14) * Math.pow(Math.max(0, 1 - y / height), 0.8),
);

const flatRing = (inner, outer, from = 0, sweep = Math.PI * 2) => shade(new THREE.RingGeometry(inner, outer, 64, 1, from, sweep)).rotateX(-Math.PI / 2);

/** A downward-pointing V, centred on its own origin. */
function chevron() {
  const v = new THREE.Shape();
  v.moveTo(-0.5, 0.28);
  v.lineTo(0, -0.14);
  v.lineTo(0.5, 0.28);
  v.lineTo(0.5, 0.06);
  v.lineTo(0, -0.36);
  v.lineTo(-0.5, 0.06);
  return shade(new THREE.ShapeGeometry(v));
}

/**
 * Gold hologram over the next area: a thin ground ring, a floating chevron and a beam
 * into the sky. From across the map the beam is wide and a stem ties it to the ground;
 * on approach it thins out and the stem goes, leaving only the ring below head height
 * so nothing covers the fight or the crates.
 */
export class AreaMarker {
  constructor(scene) {
    this.root = new THREE.Group();
    this.beamMat = holo(0.95);
    this.glowMat = holo(0.2);
    this.stemMat = holo(0);
    this.ringMat = holo(0.9);
    this.chevronMat = holo(0.95);
    this.echoMat = holo(0.45);
    // dark edge that lifts the chevron off the bright sky
    this.edgeMat = holo(0);
    this.edgeMat.color.setRGB(0.02, 0.012, 0);

    const ground = new THREE.Group();
    ground.position.y = 0.16;
    ground.add(new THREE.Mesh(flatRing(3.22, 3.31), this.ringMat));
    this.arcs = new THREE.Group();
    for (let i = 0; i < 4; i++) this.arcs.add(new THREE.Mesh(flatRing(3.45, 3.62, (i * Math.PI) / 2, Math.PI / 7), this.ringMat));
    ground.add(this.arcs);

    // unit radius: widened with distance so it reads from across the map
    this.beam = new THREE.Group();
    this.beam.add(new THREE.Mesh(column(1, 42), this.beamMat), new THREE.Mesh(column(2.4, 42), this.glowMat));
    // unit height: stretched from the ground up to the chevron
    this.stem = new THREE.Mesh(shade(new THREE.CylinderGeometry(1, 1, 1, 10, 8, true).translate(0, 0.5, 0), (y) => Math.min(1, y * 3)), this.stemMat);

    const v = chevron();
    this.icon = new THREE.Group();
    const echo = new THREE.Mesh(v, this.echoMat);
    echo.position.y = 0.42;
    const edge = new THREE.Mesh(v, this.edgeMat);
    edge.scale.set(1.18, 1.35, 1);
    edge.position.set(0, 0.015, -0.02);
    edge.renderOrder = 1;
    const face = new THREE.Mesh(v, this.chevronMat);
    face.renderOrder = echo.renderOrder = 2;
    this.icon.add(edge, face, echo);

    this.root.add(ground, this.beam, this.stem, this.icon);
    this.root.visible = false;
    scene.add(this.root);
  }

  /** `area` is null to remove the marker. */
  update(area, player, time) {
    this.root.visible = !!area;
    if (!area) return;
    const [x, z] = area.at;
    this.root.position.set(x, 0, z);
    const dx = player.pos.x - x, dz = player.pos.z - z, dist = Math.hypot(dx, dz);
    const pulse = 0.5 + 0.5 * Math.sin(time * 4);

    this.ringMat.opacity = 0.7 + 0.25 * pulse;
    this.arcs.rotation.y = time * 0.7;

    // 0 close up, 1 from across the map: everything bold is scaled by this
    const far = THREE.MathUtils.smoothstep(dist, 12, 32);

    const size = THREE.MathUtils.clamp(dist / 12, 0.8, 4);
    this.icon.position.y = 3.5 + size * 0.3 + Math.sin(time * 2.4) * 0.15;
    this.icon.rotation.y = Math.atan2(dx, dz); // always face on
    this.icon.scale.setScalar(size);
    this.edgeMat.opacity = 0.6 * far;

    const slim = THREE.MathUtils.clamp(dist * 0.0042, 0.03, 0.05);
    const wide = THREE.MathUtils.clamp(dist * 0.015, 0.2, 0.75);
    const radius = THREE.MathUtils.lerp(slim, wide, far);
    this.beam.position.y = this.icon.position.y + size * 0.75;
    this.beam.scale.set(radius, 1, radius);
    this.beamMat.opacity = 0.82 + 0.15 * pulse;
    this.glowMat.opacity = 0.14 + 0.1 * pulse;

    this.stem.visible = far > 0;
    this.stem.scale.set(radius * 0.55, this.icon.position.y - size * 0.5, radius * 0.55);
    this.stemMat.opacity = (0.6 + 0.15 * pulse) * far;
  }
}

/** Small tag that flies over the crates laid out for a break, so they stand out from enemy drops. */
export class CrateTag {
  constructor() {
    this.stemGeo = column(0.018, 1.5).translate(0, 0.2, 0);
    this.gemGeo = shade(new THREE.OctahedronGeometry(0.11).scale(1, 1.45, 1).translate(0, 0.62, 0));
    this.stemMat = holo(0.8);
    this.gemMat = holo(0.95);
  }

  create() {
    const tag = new THREE.Group();
    tag.add(new THREE.Mesh(this.stemGeo, this.stemMat), new THREE.Mesh(this.gemGeo, this.gemMat));
    return tag;
  }
}
