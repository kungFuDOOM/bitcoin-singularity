// HASH BEACH: the landing. Built on the same frame as the city (see ../world.js): geometry
// merged per material and stretch of map, repeated props instanced, colliders for all of it.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { Builder, cyl, rbox, torus, limb } from '../../render/builder.js';
import { grounded, tide, weathered, strata } from '../../render/surface.js';
import { sandSurface, releaseTexture } from '../../render/textures.js';
import { World } from '../world.js';
import { contactShadows, Motes } from '../atmosFx.js';
import { CORE } from '../layout.js';
import { seeded, matrix, TAU } from '../../core/utils.js';
import { BEACH_FIRES, BEACH_SPAWNS, BEACH } from './data.js';
import { createSea } from './sea.js';
import { createBeachSky } from './sky.js';
import { buildWounded, WOUNDED } from './wounded.js';
import { BattleFx } from './battleFx.js';
import { Assault } from './assault.js';
import { RobotBatch } from '../../render/robotBatch.js';
import { bannerMaterial, addBanner } from './banners.js';

// landing craft: [x, half width]; the squad rides in on the first
const BOATS = [[0, 3.5], [-30, 2.4], [-16, 2.4], [16, 2.4], [31, 2.4]];
const BOW = 41.8, STERN = 48.9;
const RAMP = 1.4, RAMP_DOWN = 1.54; // metres long; radians from upright

const HEDGEHOGS = [
  // the thicket at the water's edge
  [-33, 37.4], [-26.5, 38.2], [-20.5, 36.4], [-10.5, 39], [-5.8, 29.2], [6, 37.6], [11.8, 38.8], [19.5, 36.6], [27.5, 38.2], [35.5, 36.2], [-17, 29], [5, 27.4], [-43, 26], [33.5, 14],
  [-37, 34], [-23, 33.5], [-12.5, 32.4], [-8.6, 35.2], [9.8, 34.6], [13.6, 31.8], [23, 34], [38, 32.5], [-31, 21], [-18, 22], [8, 16.4], [17, 22], [30, 19], [45, 21],
  [-41, 12], [-27, 12], [-4.5, 12], [12, 12.5], [26, 9], [39, 13], [-44, -4], [-33, -6], [-26, 4], [22, -3], [37, -9], [-40, -17], [-23, -17], [-12.5, -13],
  [14.5, -25], [25.5, -18], [2, -25.5], [-33, -30], [34, -39], [-16, -35], [24.5, -37], [-2, 33.8], [45, -34], [-45, -36],
];
// barbed wire: [x, z, lengths of 3 m running along x]
const WIRE = [[-38.5, 29.5, 3], [25, 29.2, 3], [-39.5, -11, 2], [31.5, 4.8, 3], [-46, 15.5, 3], [-22, 15.5, 3], [19, 15.5, 3], [-46, -22, 3], [-21, -25, 2], [16, -21.5, 2], [35, -22, 4], [-40, -104, 3], [19, -108, 2], [-20, -163, 3], [17, -161.5, 2], [28, -208, 3], [-37, -208, 3]];
// [x, z, alongX, count]
const SANDBAGS = [
  [-6.8, 31.6, 1, 4], [-9, -6, 1, 4], [18, -30, 1, 4], [2, -31, 1, 4], [-20, -41, 1, 5], [14, -41.2, 1, 4], [-40, -42, 1, 4], [36, -31, 1, 3],
  [-14, -64, 1, 4], [4, -75, 0, 4], [-22, -88, 1, 4], [6, -93, 1, 4], [-5, -102, 1, 3], [10, -121, 0, 4], [-18, -124, 0, 4], [7, -146, 1, 4],
  [-8, -156, 1, 4], [22, -154, 0, 4], [-2, -173, 1, 4], [-24, -181, 0, 4], [-8, -196, 1, 4], [9, -198, 1, 4], [-33, -216, 1, 4], [33, -216, 1, 4],
];
const CRATERS = [
  [4, 33, 1.5], [-15, 27, 2], [19, 28, 1.3], [-35, 27, 1.7], [33, 26, 2.2], [-3, 19, 1.2], [22, 14, 1.8], [-22, 8, 1.5], [-20.4, 4.8, 2.1], [7, 3, 1.7], [31, -1, 1.4],
  [-7, -9, 2], [16, -12, 2.3], [-27, -24, 1.8], [-2, -16, 1.1], [38, -19, 1.6], [-14, -28, 1.4], [28, -29, 1.9], [-4, -40, 1.2], [20, -52, 1.7], [-20, -50, 2],
  [-3.6, -66.4, 2.2], [20, -68, 1.6], [-16, -81, 1.7], [16, -86, 1.3], [-35, -97, 2], [3, -101, 1.5], [-9.8, -119.4, 1.8], [20, -121, 2], [-30, -122, 1.4],
  [-10, -145, 1.9], [23, -147, 1.4], [-34, -151, 2.1], [6, -165, 1.8], [-15.8, -182.6, 1.9], [27, -192, 2.2], [-30, -204, 1.6], [13, -207, 1.2],
  [-15, -219, 1.7], [18, -233, 2], [-8, -247, 1.3],
];
const DUNES = [[-24, -61, 6, 1.9], [15, -61, 5, 1.7], [33, -73, 7, 2.5], [-38, -81, 6.5, 2.3], [1, -84, 5, 1.9], [-17, -97, 4, 1.5], [25, -89, 4.5, 1.7], [-44, -60, 5, 2.4], [45, -56, 5, 2]];
// zig-zag trench lines, each a run of points
const TRENCHES = [
  [[-38, -115], [-29, -111.5], [-21, -116], [-12, -112.5]], [[1, -115.5], [9, -111.5], [18, -116]], [[27, -113], [38, -117]],
  [[-38, -134], [-29, -131], [-21, -135.5]], [[-9, -132], [-1, -136]], [[9, -131], [17, -135.5], [22, -133]], [[29, -137], [38, -134]],
];
// concrete pillboxes on the ground: [x, z, facing, width]
const PILLBOXES = [[-33, -97, 0.35, 5], [-19, -146.5, 0.2, 5.4], [1, -157.5, 0, 5], [31, -144, -0.35, 5.4], [-40, -158, 0.6, 4.6]];
// and up on the bluffs: [side, z, height, width]
const BLUFF_BOXES = [[-1, -100, 5.2, 5.5], [1, -118, 5.8, 6], [-1, -137, 6.4, 6.5], [1, -150, 5.4, 5], [-1, -170, 5.8, 6], [1, -176, 6.6, 6], [1, -199, 6, 5.5], [-1, -203, 5.4, 5], [-1, -232, 6.6, 6], [1, -236, 6.2, 6]];
// bunkers in the face of the bluffs that wall in the lower beach: [side, z, height, width]
const SHORE_BOXES = [[-1, 17, 5.6, 5.6], [1, 7, 6.6, 6.4], [-1, -9, 7.4, 6.4], [1, -22, 6, 5.6], [-1, -33, 8.6, 5.8], [1, -44, 8, 6.6], [-1, -60, 7.2, 6], [1, -68, 8.4, 6]];
// guns dug in along the top of the seawall: [x, width]
const WALL_BOXES = [[-15, 6.2], [14.5, 6.2], [40, 5.4], [-40, 5.4]];
// landing craft that never made it, burning in the surf: [x, z, turned, rolled, sunk]
const WRECKS = [[-41.5, 33.5, 0.7, 0.32, 0], [41, 37.5, -0.5, -0.22, 0], [-23, 54, 1.9, -0.38, 0.45], [9.5, 63, 0.4, 0.5, 0.7], [24, 53.5, -1.2, 0.27, 0.3], [-43, 57, 2.6, 0.2, 0.2], [42, 59, 0.9, -0.55, 0.6]];
// big boulders that block: [x, z, size]
const BOULDERS = [[-22, -171, 1.9], [18.5, -171, 1.6], [-4, -187.5, 1.5], [33, -179, 2], [-35, -196, 2], [38, -62, 1.5], [-30, -45, 0.9]];

const RANGE_WOUNDED = 55;
const MAP_KINDS = new Set(['seawall', 'bunker', 'cliff', 'trench', 'dune', 'wall', 'boat', 'boulder', 'sandbag', 'core']);
const _m = new THREE.Matrix4();

/** How far out from the middle the bluffs start: beyond the sand's width, closing in past the dunes. */
function cliffEdge(z) {
  if (z > 28) return THREE.MathUtils.lerp(47.4, 50.5, Math.min(1, (z - 28) / 8));
  return z > -78 ? 47.4 : z < -92 ? 41.5 : THREE.MathUtils.lerp(47.4, 41.5, (-78 - z) / 14);
}

/** Their height: sheer over the beach from just above the tide line, taller still inland (`k` 0..1). */
function cliffHeight(z, k) {
  if (z > 36) return 4.5;
  if (z > 18) return THREE.MathUtils.lerp(10.5, 4.5, (z - 18) / 18);
  return THREE.MathUtils.lerp(11.5, 16, k);
}

/** A geometry with its own vertex colours, dropped into a builder as it stands. */
function addRaw(builder, mat, geo) {
  geo.userData = { big: true };
  if (!builder.parts.has(mat)) builder.parts.set(mat, []);
  builder.parts.get(mat).push(geo);
}

export class BeachWorld extends World {
  get fires() { return BEACH_FIRES; }
  get fogColor() { return 0x8a939c; }
  get fogDensity() { return 0.0088; }
  makeSky() { return createBeachSky(); }
  /** Smoke that glows against the dawn, and fires that throw more embers. */
  get fxLook() { return { light: 1, embers: 3 }; }
  get minimap() { return this.map2d; }

  /** The city's three lights, retuned: the same count, so switching maps compiles nothing new for them. */
  lights() {
    // a flat grey morning: strong cool fill from the cloud, and a weak warm sun low behind it
    super.lights({ sky: 0xbccbe0, earth: 0x5a5044, ambient: 1.75, sun: 0xffd7b4, sunPower: 2.2, fill: 0x8aa6c4, fillPower: 0.8 });
  }

  build() {
    this.r = seeded(1944);
    this.nests = []; // where the machine guns fire from
    this.materials();
    this.instances = new Map();
    for (const s of this.stretches) s.props = [];
    const base = new Builder();
    this.ground(base);
    this.cliffs();
    this.landing();
    this.obstacles();
    this.seawall();
    this.wallGuns();
    this.dunes();
    this.bluffNode();
    this.trenches();
    this.pillboxes();
    this.halvingHill();
    this.coreBunker();
    this.dressing();
    this.fireLights();
    base.build(this.root);
    for (const s of this.stretches) s.b.build(s.group, { lod: true });
    this.instance();
    this.sea = createSea();
    this.root.add(this.sea);
    this.root.add(contactShadows(this.collision.boxes.filter((b) => b.kind !== 'cliff')));
    this.motes = new Motes(260);
    this.root.add(this.motes.points);
    this.wounded = buildWounded(this.M, this.stretches, (z) => this.stretch(z));
    this.quantum = { update() {}, setRecovered() {} };
    this.battle = new BattleFx(this.container, this.collision, this.nests, this.wounded.stumps);
    this.assault = new Assault(this.container, this.collision, this.nests);
    this.robots = this.M ? new RobotBatch(this.container, this.M) : null;
    this.map2d = {
      blocks: this.collision.boxes.filter((b) => MAP_KINDS.has(b.kind)).map((b) => [(b.minx + b.maxx) / 2, (b.minz + b.maxz) / 2, b.maxx - b.minx, b.maxz - b.minz]),
      water: [[0, 44, 98, 10]],
    };
  }

  materials() {
    const m = this.mats;
    /** The inside of a firing slit: no light gets in there. */
    this.dark = new THREE.MeshBasicMaterial({ color: 0x060504 });
    this.dark.userData.noShadow = true;
    /** The red banners of the machine army, one material for all of them. */
    this.banner = bannerMaterial();
    const sand = sandSurface();
    const std = (o) => new THREE.MeshStandardMaterial(o);
    this.sandMaps = sand;
    this.sand = tide(std({ map: sand.map, bumpMap: sand.bumpMap, bumpScale: 2, roughness: 0.95, vertexColors: true }));
    const noise = this.sand.userData.noise;
    this.rock = strata(std({ map: m.textures.concrete.map, bumpMap: m.textures.concrete.bumpMap, bumpScale: 3, roughness: 0.97, flatShading: true, vertexColors: true, side: THREE.DoubleSide }), noise);
    // this map's own concrete: the city's, weathered by sea air. `m` is shared, so it is copied rather than changed
    this.mats = { ...m, concrete: weathered(std({ map: m.textures.concrete.map, bumpMap: m.textures.concrete.bumpMap, bumpScale: 2.2, roughness: 0.92, metalness: 0.02, vertexColors: true }), noise) };
    // instanced props take their colour per instance, so these ignore vertex colours
    const rock = grounded(std({ map: m.textures.concrete.map, roughness: 0.97, flatShading: true }));
    const iron = grounded(std({ map: m.textures.rust.map, roughness: 0.62, metalness: 0.6 }));
    const wire = std({ roughness: 0.45, metalness: 0.8 });
    const cloth = grounded(std({ map: m.textures.cloth.map, bumpMap: m.textures.cloth.bumpMap, roughness: 1 }));
    const grass = std({ roughness: 1, side: THREE.DoubleSide });
    const lump = std({ map: sand.map, roughness: 1, flatShading: true });
    // grey-green boat steel, lifted a little: its insides face away from the low sun
    const hull = { color: 0xaeb9ab, map: m.textures.metal.map, bumpMap: m.textures.metal.bumpMap, roughness: 0.68, metalness: 0.3, emissive: 0x161c19 };
    this.hull = std({ ...hull, vertexColors: true });
    this.boatMat = std(hull);
    // [geometry, material, casts a shadow, small enough to drop early]
    this.kinds = {
      hog: [hedgehogGeometry(), iron, true, false],
      coil: [coilGeometry(), wire, false, false],
      post: [new THREE.BoxGeometry(0.1, 1.15, 0.1).translate(0, 0.57, 0), iron, false, false],
      bag: [rbox(0.78, 0.27, 0.48, 0.13, 1), cloth, true, false],
      rock: [rockGeometry(), rock, true, false],
      lump: [new THREE.DodecahedronGeometry(0.5, 0), lump, false, true],
      grass: [grassGeometry(), grass, false, true],
    };
  }

  /** Queues one instance of a repeated prop. */
  put(kind, x, y, z, rx = 0, ry = 0, rz = 0, sx = 1, sy = sx, sz = sx, tint = 0xffffff) {
    const stretch = this.stretch(z);
    if (!this.instances.has(stretch)) this.instances.set(stretch, new Map());
    const kinds = this.instances.get(stretch);
    if (!kinds.has(kind)) kinds.set(kind, []);
    kinds.get(kind).push([matrix(x, y, z, rx, ry, rz, sx, sy, sz).clone(), tint]);
  }

  instance() {
    const color = new THREE.Color();
    for (const [stretch, kinds] of this.instances) {
      for (const [kind, list] of kinds) {
        const [geo, mat, cast, small] = this.kinds[kind];
        const mesh = new THREE.InstancedMesh(geo, mat, list.length);
        list.forEach(([m, tint], i) => { mesh.setMatrixAt(i, m); mesh.setColorAt(i, color.set(tint)); });
        mesh.computeBoundingSphere();
        mesh.castShadow = cast;
        mesh.receiveShadow = true;
        (small ? stretch.litter : stretch.props).push(small ? { mesh, fine: false, cast } : { mesh, cast });
        stretch.group.add(mesh);
      }
    }
    this.instances.clear();
  }

  ground(b) {
    const width = 240, from = -334, to = 41, length = to - from;
    const plane = new THREE.PlaneGeometry(width, length);
    const uv = plane.attributes.uv;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * (width / 9), uv.getY(i) * (length / 9));
    b.add(this.sand, plane, 0, 0, (from + to) / 2, -Math.PI / 2, 0, 0);
  }

  /** Low headlands beside the surf rising into the bluffs, which close in on the fight. */
  cliffs() {
    const r = this.r;
    const rt = seeded(5151);
    const rock = [new THREE.Color(0xaaa294), new THREE.Color(0x918a7f), new THREE.Color(0xbab09e)], turf = new THREE.Color(0x868a66);
    const ramp = (z) => THREE.MathUtils.clamp((-62 - z) / 36, 0, 1);
    const column = (side, z) => {
      const k = ramp(z), edge = cliffEdge(z), h = cliffHeight(z, k);
      // sheer from the sand to a ledge, then up again to the turf on top
      return [[0, 0], [0.5, 0.42], [1.7, 0.52], [2.4, 0.9], [6.5, 1], [24, 1.14], [55, 0.72]].map(([out, up], i) => [
        side * (edge + out + (i ? r.range(-0.7, 0.9) : 0)), i ? h * up * r.range(0.82, 1.18) : -0.2, z + (i ? r.range(-1.6, 1.6) : 0),
      ]);
    };
    for (const side of [-1, 1]) {
      let prev = column(side, 40);
      for (let z = 35; z > -300; z -= 5) {
        const next = column(side, z);
        const pos = [], uv = [], col = [];
        for (let i = 0; i + 1 < next.length; i++) {
          const shade = i >= 3 ? turf : rock[r.int(0, 2)];
          for (const p of [prev[i], next[i], prev[i + 1], prev[i + 1], next[i], next[i + 1]]) {
            pos.push(...p); uv.push(p[2] * 0.17, (p[1] + Math.abs(p[0]) * 0.4) * 0.17);
            const k = 0.72 + Math.min(1, Math.max(0, p[1]) / 5) * 0.28;
            col.push(shade.r * k, shade.g * k, shade.b * k);
          }
        }
        const g = new THREE.BufferGeometry();
        g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
        g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
        g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
        g.computeVertexNormals();
        addRaw(this.stretch(z).b, this.rock, g);
        prev = next;
        if (z < 38 && z > -256) {
          const edge = cliffEdge(z) + 0.4;
          for (let n = 0; n < 2; n++) {
            const s = r.range(0.5, 1.7);
            this.put('rock', side * (edge + r.range(0.2, 2.6)), s * 0.25, z + r.range(-2.5, 2.5), r.range(-0.4, 0.4), r() * TAU, r.range(-0.4, 0.4), s, s * r.range(0.6, 1.1), s, r.pick([0xa39b8e, 0x8b847a, 0xb2a894]));
          }
          for (let n = 0; n < 3; n++) this.tuft(side * (edge + r.range(5, 14)), z + r.range(-2.5, 2.5), r.range(1.2, 2.2), cliffHeight(z, ramp(z)) * 0.95);
          // a ragged fringe of grass along the lip of the bluff (its own dice, so the rest of the map is laid out as ever)
          for (let n = 0; n < 5; n++) this.tuft(side * (edge + rt.range(3.4, 8.5)), z + rt.range(-2.5, 2.5), rt.range(0.9, 1.7), cliffHeight(z, ramp(z)) * 0.92, rt);
          // wire strung along the crest
          if (z % 10 === 0) this.put('coil', side * (edge + 6), cliffHeight(z, ramp(z)) * 1.01 + 0.35, z, 0, Math.PI / 2, 0, 1.6, 1.1, 1.1, 0x45464a);
        }
      }
    }
    for (let z = -86; z > -257; z -= 6) for (const side of [-1, 1]) this.collision.add(side * 46, z - 3, 8.4, 6, 8, 0, 'cliff');
    for (let z = 28; z > -86; z -= 6) for (const side of [-1, 1]) this.collision.add(side * 48.7, z - 3, 3.4, 6, 8, 0, 'cliff');
    // headlands across the far end, behind the bunker
    for (let i = 0; i < 26; i++) {
      const x = (i - 12.5) * 6 + r.range(-2, 2), s = r.range(6, 11);
      this.put('rock', x, r.range(2, 7), -267 - r.range(0, 10), r.range(-0.3, 0.3), r() * TAU, r.range(-0.3, 0.3), s, s * r.range(0.8, 1.5), s, r.pick([0x8f877b, 0x7b746c]));
    }
  }

  tuft(x, z, s, y = 0, r = this.r) {
    this.put('grass', x, y, z, r.range(-0.12, 0.12), r() * TAU, r.range(-0.12, 0.12), s * r.range(0.8, 1.2), s * r.range(0.7, 1.3), s, r.pick([0x8d8a58, 0x77784a, 0xa89c66, 0x66704a]));
  }

  /** One landing craft: an open steel box with its stern in the sea and a ramp at the bow. */
  boat(b, x, half) {
    const m = this.mats, steel = 0xd8ded4, dark = 0x8e9288, length = STERN - BOW, mid = (STERN + BOW) / 2;
    b.box(this.hull, half * 2, 0.14, length, x, 0.07, mid, { tint: dark });
    for (let z = BOW + 0.5; z < STERN - 0.6; z += 0.55) b.box(this.hull, half * 2 - 0.5, 0.025, 0.08, x, 0.15, z, { tint: steel });
    for (const side of [-1, 1]) {
      const wx = x + side * half;
      b.box(this.hull, 0.24, 1.45, length, wx, 0.72, mid, { tint: steel });
      b.box(this.hull, 0.34, 0.12, length + 0.1, wx, 1.5, mid, { tint: dark });
      for (let z = BOW + 0.3; z < STERN; z += 1.15) b.box(this.hull, 0.08, 1.3, 0.14, wx + side * 0.15, 0.72, z, { tint: steel });
      b.box(this.hull, 0.34, 1.75, 0.3, wx, 0.87, BOW + 0.1, { tint: dark });
      b.box(m.ember, 0.06, 0.07, 0.5, wx - side * 0.15, 1.28, BOW + 0.8, { tint: 0x704018 });
      this.collision.add(wx, mid, 0.28, length, 1.55, 0, 'boat');
    }
    b.box(this.hull, half * 2 + 0.24, 1.6, 0.34, x, 0.8, STERN - 0.15, { tint: steel });
    // the coxswain's armoured box, and a hash mark painted either side of the stern
    b.box(this.hull, 1.2, 1.25, 0.5, x + half * 0.5, 2.15, STERN - 0.25, { tint: steel });
    b.box(m.char, 0.8, 0.16, 0.05, x + half * 0.5, 2.45, STERN - 0.52);
    for (const dx of [-0.18, 0.18]) b.box(m.rust, 0.07, 0.6, 0.02, x - half * 0.4 + dx, 0.95, STERN - 0.33, { rz: -0.2, tint: 0xffb040 });
    for (const dy of [-0.12, 0.12]) b.box(m.rust, 0.62, 0.07, 0.02, x - half * 0.4, 0.95 + dy, STERN - 0.33, { tint: 0xffb040 });
    this.collision.add(x, STERN - 0.15, half * 2 + 0.2, 0.34, 1.6, 0, 'boat');
  }

  landing() {
    const b = this.stretch(45).b;
    for (const [x, half] of BOATS) this.boat(b, x, half);
    // ramps: one instanced mesh, hinged at each bow; purely for show, so they never trap anyone
    const parts = [new THREE.BoxGeometry(1, RAMP, 0.13).translate(0, RAMP / 2, 0)];
    for (let y = 0.2; y < RAMP - 0.1; y += 0.27) parts.push(new THREE.BoxGeometry(0.9, 0.05, 0.19).translate(0, y, 0));
    for (const s of [-0.47, 0.47]) parts.push(new THREE.BoxGeometry(0.045, RAMP, 0.24).translate(s, RAMP / 2, 0));
    this.ramps = new THREE.InstancedMesh(mergeGeometries(parts), this.boatMat, BOATS.length);
    this.ramps.castShadow = this.ramps.receiveShadow = true;
    this.ramps.frustumCulled = false;
    this.stretch(45).group.add(this.ramps);
    this.ramp = { angle: -1, speed: 0 };
    this.setRamp(0);
    for (const wreck of WRECKS) this.wreck(...wreck);
  }

  /** A landing craft burnt out and canted over; those far enough up block the way. */
  wreck(x, z, ry, roll, sunk) {
    const b = this.stretch(z).b, m = this.mats;
    const at = new THREE.Matrix4().makeRotationY(ry).setPosition(x, -sunk, z).multiply(_m.makeRotationZ(roll));
    const own = new Builder();
    own.box(m.rust, 4.2, 0.2, 6.4, 0, 0.1, 0, { tint: 0x8a8478 });
    for (const side of [-1, 1]) own.box(m.steel, 0.24, 1.5, 6.4, side * 2.1, 0.8, 0, { tint: 0x6d736b });
    own.box(m.steel, 4.4, 1.6, 0.3, 0, 0.85, 3.1, { tint: 0x6d736b });
    // the ramp torn half off, the wheelhouse gutted and ribs sprung from the hull
    own.box(m.steel, 3.6, 0.16, 2.3, 0.3, 0.55, -4, { rx: 0.5, rz: 0.16, tint: 0x5c625c });
    own.box(m.char, 2.6, 0.9, 2, 0.4, 0.6, 0.6, { ry: 0.4 });
    own.box(m.char, 1.5, 1.3, 0.9, -0.9, 1.5, 2.4, { ry: -0.2, rz: 0.12 });
    for (let i = 0; i < 6; i++) limb(own, m.rust, [(i % 2 ? 2.1 : -2.1), 1.4, -2.4 + i], [(i % 2 ? 2.7 : -2.8), 2.2 + (i % 3) * 0.4, -2.2 + i * 0.9], 0.06);
    limb(own, m.char, [0.2, 0.6, 0.4], [-1.7, 3.8, -0.6], 0.09, 0.05);
    for (const [mat, list] of own.parts) for (const g of list) addRaw(b, mat, g.applyMatrix4(at));
    if (z < 49) this.collision.add(x, z, 5.4, 5.4, 1.5, 0, 'boat');
  }

  setRamp(angle) {
    if (angle === this.ramp.angle) return;
    this.ramp.angle = angle;
    BOATS.forEach(([x, half], i) => this.ramps.setMatrixAt(i, matrix(x, 0.13, BOW, -angle, 0, 0, half * 2 - 0.28, 1, 1)));
    this.ramps.instanceMatrix.needsUpdate = true;
  }

  /** The ramps drop when the first wave starts. */
  updateRamps(dt, game, fx, audio) {
    const ramp = this.ramp;
    if (game.wave < 1) { ramp.speed = 0; this.setRamp(0); return; }
    if (ramp.angle >= RAMP_DOWN && ramp.speed === 0) return;
    if (ramp.angle === 0 && ramp.speed === 0) audio.play('ramp', null, 0.9);
    ramp.speed += 3.4 * dt;
    let angle = ramp.angle + ramp.speed * dt;
    if (angle >= RAMP_DOWN) {
      angle = RAMP_DOWN;
      if (ramp.speed > 0.8) {
        ramp.speed = -ramp.speed * 0.2;
        for (const [x, half] of BOATS) {
          for (let i = 0; i < 12 * fx.density; i++) {
            const px = x + (Math.random() - 0.5) * half * 2;
            fx.smoke.emit({ x: px, y: 0.2, z: BOW - 2 + Math.random() * 0.5, vx: (Math.random() - 0.5) * 2, vy: 1 + Math.random() * 2.6, vz: -Math.random() * 1.6, grav: 7, drag: 1, life: 0.7 + Math.random() * 0.5, s0: 0.25, s1: 1, a: 0.8, r: 0.72, g: 0.78, b: 0.82 });
          }
        }
        audio.play('land', null, 1);
      } else ramp.speed = 0;
    }
    this.setRamp(angle);
  }

  hedgehog(x, z) {
    const r = this.r, s = r.range(0.9, 1.1);
    this.put('hog', x, 0.6 * s, z, r.range(-0.1, 0.1), r() * TAU, r.range(-0.1, 0.1), s, s, s, r.pick([0x8a7466, 0x6f665e, 0x9a735a]));
    this.collision.add(x, z, 1.25, 1.25, 1.15, 0, 'hedgehog');
    for (const side of [-1, 1]) this.coverPoints.push(new THREE.Vector3(x, 0, z + side * 1.35));
  }

  /** Sandbag walls, as instances: the same shape and cover as the city's. */
  sandbags(b, x, z, alongX, n) {
    const r = this.r;
    for (let row = 0; row < 4; row++) {
      for (let i = 0; i < n - (row % 2); i++) {
        const a = (i - (n - 1 - (row % 2)) / 2) * 0.74;
        this.put('bag', x + (alongX ? a : r.range(-0.04, 0.04)), 0.13 + row * 0.25, z + (alongX ? r.range(-0.04, 0.04) : a),
          r.range(-0.05, 0.05), (alongX ? 0 : Math.PI / 2) + r.range(-0.09, 0.09), r.range(-0.06, 0.06), 1, 1, 1, r.pick([0xd9cba6, 0xb9ab88, 0x9c9676, 0xc4b48e]));
      }
    }
    const len = n * 0.74;
    this.collision.add(x, z, alongX ? len : 0.55, alongX ? 0.55 : len, 1.05, 0, 'sandbag');
    for (const s of [-1, 1]) this.coverPoints.push(new THREE.Vector3(x + (alongX ? 0 : s * 0.95), 0, z + (alongX ? s * 0.95 : 0)));
  }

  obstacles() {
    const r = this.r;
    for (const [x, z] of HEDGEHOGS) this.hedgehog(x, z);
    for (const [x, z, n] of WIRE) {
      for (let i = 0; i < n; i++) {
        const cx = x + i * 3 + 1.5, cz = z + r.range(-0.2, 0.2);
        this.put('coil', cx, 0.5, cz, 0, r.range(-0.05, 0.05), r.range(-0.03, 0.03), 1, 1, 1, 0x8b8f92);
        for (const dx of [-1.45, 0]) this.put('post', cx + dx, 0, cz, r.range(-0.14, 0.14), 0, r.range(-0.14, 0.14), 1, 1, 1, 0x6d5e52);
        // bodies are stopped, bullets pass through
        this.collision.add(cx, cz, 3, 0.8, 1, 0, 'void');
      }
    }
    for (const [x, z, ax, n] of SANDBAGS) this.sandbags(null, x, z, ax, n);
    for (const [x, z, yaw, , , backing] of WOUNDED) {
      const bx = x - Math.sin(yaw) * 1.1, bz = z - Math.cos(yaw) * 1.1;
      if (backing === 'bags') this.sandbags(null, bx, bz, 1, 3);
      else if (backing === 'hog') this.hedgehog(bx, bz - 0.15);
    }
    for (const [x, z, s] of BOULDERS) {
      this.put('rock', x, s * 0.7, z, 0.1, r() * TAU, -0.12, s * 1.9, s * 1.8, s * 1.8, 0x968d80);
      this.put('rock', x + s * 0.8, s * 0.3, z + s * 0.5, 0.3, r() * TAU, 0.2, s, s * 0.8, s, 0x857d72);
      this.collision.add(x, z, s * 1.7, s * 1.6, s * 1.5, 0, 'boulder');
      for (const side of [-1, 1]) this.coverPoints.push(new THREE.Vector3(x + side * (s * 0.85 + 0.9), 0, z));
    }
    for (const [x, z] of [[-11, 26], [11.5, 20], [-25, -2], [21, -27], [-8, -58], [24, -97], [-24, -141], [27, -168], [-20, -202], [13, -217], [-30, -246]]) {
      this.crate(this.stretch(z).b, x, z);
      if (this.r() < 0.7) this.crate(this.stretch(z).b, x + 1.05, z + 0.25);
    }
    for (const [x, z] of [[-14.5, 14], [24, -12], [-34, -52], [17, -57], [-19, -118], [33, -124], [-27, -168], [38, -204]]) this.barrel(this.stretch(z).b, x, z);
  }

  /** A concrete seawall across the whole beach, breached in three places. */
  seawall() {
    const m = this.mats, r = this.r, z = -46, b = this.stretch(z).b;
    for (const [a, c] of [[-49, -33], [-25, -5], [5.2, 24], [32, 49]]) {
      const w = c - a, x = (a + c) / 2;
      b.box(m.concrete, w, 2.4, 1.2, x, 1.2, z, { tint: 0xa7a8a2 });
      b.box(m.concrete, w + 0.1, 0.24, 1.55, x, 2.5, z - 0.1, { tint: 0xbcbbb2 });
      b.box(m.char, w, 0.05, 0.03, x, 1.55, z + 0.61);
      for (let px = a + 1.6; px < c - 1; px += 4.4) b.box(m.concrete, 0.7, 2.1, 0.7, px, 0.95, z - 0.85, { rx: 0.18, tint: 0x8f908a });
      for (let px = a + 2; px < c - 1; px += 2.3) {
        if (r() < 0.45) b.box(m.char, r.range(0.15, 0.55), r.range(0.1, 0.45), 0.03, px, r.range(0.5, 2.1), z + 0.61, { rz: r.range(-0.8, 0.8) });
        if (r() < 0.35) limb(b, m.rust, [px, 2.6, z], [px + r.range(-0.4, 0.4), r.range(3, 3.5), z + r.range(-0.3, 0.3)], 0.025);
      }
      this.collision.add(x, z - 0.25, w, 1.7, 2.6, 0, 'seawall');
      for (let px = a + 2; px < c - 1; px += 5) this.coverPoints.push(new THREE.Vector3(px, 0, z + 1.3), new THREE.Vector3(px, 0, z - 1.9));
      // the broken ends of each stretch
      for (const [end, side] of [[a, -1], [c, 1]]) {
        if (Math.abs(end) > 48) continue;
        for (let i = 0; i < 9; i++) {
          const s = r.range(0.25, 0.75);
          this.put('rock', end + side * r.range(0, 1.1), s * 0.25, z + r.range(-2.2, 2.2), r(), r() * TAU, r(), s, s * 0.7, s, 0xb4b2aa);
        }
        b.box(m.concrete, 0.7, 1.3, 1.15, end + side * 0.15, 1.9, z, { rz: side * -0.35, tint: 0x8f908a });
        limb(b, m.rust, [end, 2.2, z + 0.3], [end + side * 1.1, 2.7, z + 0.5], 0.03);
      }
    }
  }

  dune(x, z, radius, height) {
    const r = this.r;
    const g = new THREE.SphereGeometry(1, 20, 7, 0, TAU, 0, Math.PI / 2);
    const p = g.attributes.position, uv = g.attributes.uv;
    for (let i = 0; i < p.count; i++) {
      const k = 1 + 0.09 * Math.sin(p.getX(i) * 7 + x) * Math.cos(p.getZ(i) * 5 + z);
      // a soft foot that spreads into the flat
      const y = Math.pow(Math.max(0, p.getY(i)), 1.35);
      p.setXYZ(i, p.getX(i) * radius * k, y * height * k - 0.05, p.getZ(i) * radius * 0.75 * k);
      uv.setXY(i, p.getX(i) / 9, p.getZ(i) / 9);
    }
    g.computeVertexNormals();
    this.stretch(z).b.add(this.sand, g, x, 0, z, 0, 0, 0, 1, 1, 1, 0xe9dcc2);
    this.collision.add(x, z, radius * 1.35, radius * 0.62, height * 0.75, 0, 'dune');
    this.collision.add(x, z, radius * 0.85, radius * 0.95, height * 0.75, 0, 'dune');
    for (let i = 0; i < radius * 7; i++) {
      const a = r() * TAU, d = Math.sqrt(r()) * 0.8;
      this.tuft(x + Math.cos(a) * radius * d, z + Math.sin(a) * radius * 0.75 * d, r.range(0.55, 1.05), Math.pow(Math.sqrt(1 - d * d), 1.35) * height - 0.15);
    }
    for (const side of [-1, 1]) this.coverPoints.push(new THREE.Vector3(x + side * (radius * 0.7 + 0.9), 0, z));
  }

  dunes() {
    for (const d of DUNES) this.dune(...d);
    const m = this.mats, r = this.r;
    // the mempool: racks of unconfirmed transactions, half swallowed by the sand
    for (const [x, z, ry, lean] of [[-20, -73, 0.5, 0.16], [8.5, -67, -0.3, -0.2], [-1.5, -96, 1.2, 0.12], [20, -80.5, 0.9, 0.24], [-27, -67, -0.8, -0.14]]) {
      const b = this.stretch(z).b, c = Math.abs(Math.cos(ry)), s = Math.abs(Math.sin(ry));
      b.box(m.steel, 2.8, 1.9, 1, x, 0.75, z, { ry, rz: lean, tint: 0x9aa4ac });
      for (let k = 0; k < 22; k++) {
        const lx = r.range(-1.2, 1.2), ly = r.range(0.3, 1.5);
        b.box(m.ember, 0.17, 0.045, 0.03, x + Math.cos(ry) * lx + Math.sin(ry) * 0.53, ly + lean * lx, z - Math.sin(ry) * lx + Math.cos(ry) * 0.53, { ry, rz: lean, tint: r.pick([0x806020, 0x183c48, 0x482808]) });
      }
      this.collision.add(x, z, 2.8 * c + s, 2.8 * s + c, 1.6);
    }
  }

  /** The relay mast on the first bluff. */
  bluffNode() {
    const m = this.mats, x = 23.5, z = -102.5, b = this.stretch(z).b;
    b.box(m.concrete, 2.6, 0.7, 2.6, x, 0.35, z, { tint: 0x9a9b95 });
    const foot = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
    for (let level = 0; level < 5; level++) {
      const y0 = 0.7 + level * 2.5, y1 = y0 + 2.5, s0 = 1.05 - level * 0.17, s1 = s0 - 0.17;
      foot.forEach(([a, c], i) => {
        const [na, nc] = foot[(i + 1) % 4];
        limb(b, m.rust, [x + a * s0, y0, z + c * s0], [x + a * s1, y1, z + c * s1], 0.08);
        limb(b, m.steel, [x + a * s1, y1, z + c * s1], [x + na * s1, y1, z + nc * s1], 0.045);
        limb(b, m.steel, [x + a * s0, y0, z + c * s0], [x + na * s1, y1, z + nc * s1], 0.03);
      });
      b.box(this.neon, 0.22, 0.22, 0.22, x, y1, z, { tint: level % 2 ? 0x20a0c0 : 0xc03010 });
    }
    for (const [y, ry] of [[9.5, 0.4], [11.5, 2.6]]) b.add(m.steel, cyl(0.8, 0.45, 0.22, 16), x + Math.sin(ry) * 0.8, y, z + Math.cos(ry) * 0.8, Math.PI / 2, ry, 0);
    this.collision.add(x, z, 2.6, 2.6, 3);
  }

  /** A raised revetment along a run of points: sand bank, timber boards and posts, bags on top. */
  trench(points) {
    const m = this.mats, r = this.r, h = 1.1, timber = 0xb08458;
    for (let i = 0; i + 1 < points.length; i++) {
      const [ax, az] = points[i], [bx, bz] = points[i + 1];
      const x = (ax + bx) / 2, z = (az + bz) / 2, len = Math.hypot(bx - ax, bz - az), ry = Math.atan2(bx - ax, bz - az), b = this.stretch(z).b;
      const dx = (bx - ax) / len, dz = (bz - az) / len, nx = dz, nz = -dx;
      b.box(this.sand, 0.62, h - 0.12, len + 0.3, x, (h - 0.12) / 2, z, { ry, tint: 0xcdbd9e, uv: 0.12 });
      for (const side of [-1, 1]) {
        for (const y of [0.18, 0.5, 0.82]) b.box(m.cloth, 0.09, 0.24, len + 0.15, x + nx * side * 0.39, y + r.range(-0.02, 0.02), z + nz * side * 0.39, { ry, tint: timber });
        for (let d = 0.2; d <= len; d += 1.25) b.box(m.cloth, 0.17, h + r.range(0.15, 0.45), 0.17, ax + dx * d + nx * side * 0.48, h / 2 + 0.08, az + dz * d + nz * side * 0.48, { ry, tint: 0x7d5c3e });
      }
      // duckboards on the far side of the bank
      for (let d = 0.4; d < len; d += 0.55) b.box(m.cloth, 1.15, 0.05, 0.24, ax + dx * d - 1.25 * Math.sign(nz || 1) * nx, 0.03, az + dz * d - 1.25 * Math.sign(nz || 1) * nz, { ry, tint: 0x8a684a });
      for (let d = 0.35; d < len; d += 0.74) this.put('bag', ax + dx * d, h, az + dz * d, 0, ry + Math.PI / 2 + r.range(-0.12, 0.12), 0, 0.98, 0.95, 1, r.pick([0xd9cba6, 0xb9ab88, 0x9c9676]));
      const steps = Math.ceil(len / 0.6);
      for (let k = 0; k <= steps; k++) this.collision.add(ax + (dx * len * k) / steps, az + (dz * len * k) / steps, 0.8, 0.8, 1.15, 0, 'trench');
      for (const side of [-1, 1]) this.coverPoints.push(new THREE.Vector3(x + nx * side * 1.3, 0, z + nz * side * 1.3));
    }
  }

  trenches() { for (const run of TRENCHES) this.trench(run); }

  /** A concrete gun position facing `ry`, its dark slit looking down the beach. */
  pillbox(x, y, z, ry, w) {
    const m = this.mats, b = this.stretch(z).b, grey = 0x9c9d97;
    const c = Math.cos(ry), s = Math.sin(ry);
    const at = (lx, ly, lz) => [x + c * lx + s * lz, y + ly, z - s * lx + c * lz];
    b.box(m.concrete, w, 2.3, 3.6, ...at(0, 1.15, 0), { ry, tint: grey });
    b.box(m.concrete, w + 0.9, 0.75, 4.3, ...at(0, 0.37, 0), { ry, tint: 0x85867f });
    b.box(m.concrete, w + 0.7, 0.5, 4.2, ...at(0, 2.5, 0.1), { ry, tint: 0xaeaea6 });
    b.box(m.concrete, w * 0.6, 0.35, 2.4, ...at(0, 2.9, -0.4), { ry, tint: grey });
    for (const side of [-1, 1]) b.box(m.concrete, 0.8, 1.9, 0.8, ...at(side * (w / 2), 1.2, 1.65), { ry: ry + side * 0.6, tint: grey });
    // the firing slit: black and deep between pale lips, with the twin barrels poking out
    b.box(this.dark, w * 0.74, 0.58, 0.1, ...at(0, 1.6, 1.82), { ry });
    b.box(m.concrete, w * 0.84, 0.2, 0.5, ...at(0, 1.2, 1.98), { ry, tint: 0xd2d2c8 });
    b.box(m.concrete, w * 0.84, 0.2, 0.42, ...at(0, 2.0, 1.95), { ry, tint: 0xdcdcd2 });
    for (const side of [-1, 1]) b.box(m.concrete, 0.24, 0.66, 0.4, ...at(side * w * 0.4, 1.6, 1.95), { ry: ry + side * 0.35, tint: 0xc6c6bc });
    for (const dx of [0.05, 0.38]) limb(b, m.char, at(dx, 1.56, 1.7), at(dx, 1.52, 2.62), 0.075);
    b.box(this.neon, 0.34, 0.09, 0.04, ...at(-w * 0.2, 1.57, 1.89), { ry, tint: 0xa01408 });
    // scorching above the slit from all that firing, and sandbags on the roof
    b.box(m.char, w * 0.5, 0.2, 0.03, ...at(0.2, 2.5, 2.22), { ry, tint: 0x2a2a2a });
    for (let k = -2; k <= 2; k++) this.put('bag', ...at(k * 0.78 * (w / 5), 2.86, 1.55), 0, ry, 0, 1, 1.1, 1, 0xa89a78);
    // a pole at the roof's corner and the army's flag streaming off it, facing the beach
    const pole = -w * 0.4;
    limb(b, m.char, at(pole, 2.75, 1.0), at(pole, 4.7, 1.0), 0.04);
    addBanner(b, this.banner, ...at(pole + 0.82, 4.05, 1.0), ry, 1.5, 1.2, true);
    const muzzle = at(0.2, 1.52, 2.65);
    this.nests.push({ x: muzzle[0], y: muzzle[1], z: muzzle[2] });
  }

  pillboxes() {
    for (const [x, z, ry, w] of PILLBOXES) {
      this.pillbox(x, 0, z, ry, w);
      const ac = Math.abs(Math.cos(ry)), as = Math.abs(Math.sin(ry)), fw = w + 0.5, fd = 3.9;
      this.collision.add(x, z, fw * ac + fd * as, fw * as + fd * ac, 3, 0, 'bunker');
      for (const side of [-1, 1]) this.coverPoints.push(new THREE.Vector3(x + side * (w / 2 + 1.7), 0, z - 1));
    }
    for (const [side, z, y, w] of BLUFF_BOXES) this.perch(side * 43.7, y, z, -side * 1.02, w, side);
    for (const [side, z, y, w] of SHORE_BOXES) this.perch(side * 47.9, y, z, -side * 1.12, w, side);
  }

  /** A pillbox set into the face of a bluff: a concrete shelf, a buttress under it and rock around. */
  perch(x, y, z, ry, w, side) {
    const m = this.mats, r = this.r, b = this.stretch(z).b;
    this.pillbox(x, y, z, ry, w);
    b.box(m.concrete, w + 1.6, 0.55, 5, x, y - 0.22, z, { ry, tint: 0x9a9a92 });
    for (const dx of [-w * 0.32, w * 0.32]) b.box(m.concrete, 0.7, y, 1, x + side * 0.9 + Math.cos(ry) * dx, y / 2 - 0.4, z - Math.sin(ry) * dx, { ry, tint: 0x7d7d76 });
    for (let i = 0; i < 6; i++) {
      const s = r.range(1.8, 3.2);
      this.put('rock', x + side * r.range(0.9, 3.2), y - r.range(1.6, 3.6), z + r.range(-3.8, 3.8), r(), r() * TAU, r(), s, s * 1.2, s, r.pick([0x8c857a, 0x777068]));
    }
  }

  /** The guns on the seawall, looking straight down the flats. */
  wallGuns() {
    const m = this.mats;
    for (const [x, w] of WALL_BOXES) {
      const z = -47.3, b = this.stretch(z).b;
      this.pillbox(x, 2.55, z, 0, w);
      b.box(m.concrete, w + 0.9, 2.6, 1.7, x, 1.3, z - 1.1, { tint: 0x8a8b84 });
      this.collision.add(x, z - 1.1, w + 0.9, 1.7, 5.4, 0, 'bunker');
    }
  }

  /** The hill of the halving: a colossal coin split in two and driven into the sand. */
  halvingHill() {
    const m = this.mats, r = this.r;
    for (const [x, z, ry, lean] of [[5, -178.5, 0.25, -0.2], [12.5, -182, -0.35, 0.26]]) {
      const b = this.stretch(z).b, radius = 4.3;
      const place = new THREE.Matrix4().makeRotationY(ry).setPosition(x, -0.2, z).multiply(_m.makeRotationZ(lean));
      const own = new Builder();
      const flip = x < 8 ? 1 : -1;
      own.add(m.rust, new THREE.CylinderGeometry(radius, radius, 0.9, 30, 1, false, 0, Math.PI), 0, 0, 0, Math.PI / 2, flip > 0 ? Math.PI / 2 : -Math.PI / 2, 0, 1, 1, 1, 0xffc258);
      own.add(m.rust, torus(radius, 0.2, 6, 30), 0, 0, 0, 0, 0, 0, 1, 1, 1, 0xffd070);
      for (const face of [-1, 1]) {
        own.box(m.rust, 0.35, 2.8, 0.12, -flip * 1.7, 1.8, face * 0.5, { tint: 0x8a5a18 });
        for (const y of [0.6, 1.8, 3]) own.box(m.rust, 1.1, 0.32, 0.12, -flip * 1.25, y, face * 0.5, { tint: 0x8a5a18 });
        own.box(this.neon, 0.08, 3.6, 0.04, -flip * 0.06, 1.9, face * 0.49, { tint: 0xc06008 });
      }
      for (const [mat, list] of own.parts) for (const g of list) addRaw(b, mat, g.applyMatrix4(place));
      this.collision.add(x - flip * 2, z, 4, 1.8, 3.4);
    }
    for (let i = 0; i < 40; i++) {
      const s = r.range(0.2, 0.8), x = r.range(0, 18), z = r.range(-185, -175);
      if (Math.hypot(x - 8.8, z + 180) < 6) this.put('rock', x, s * 0.15, z, r(), r() * TAU, r(), s, s * 0.6, s, 0x9b9284);
    }
  }

  /** The wall before the core, and the great cliff-top bunker it sits in. */
  coreBunker() {
    const m = this.mats, r = this.r, grey = 0x96978f;
    const front = -211, bf = this.stretch(front).b;
    for (const [a, c] of [[-49, -38], [-28, -15], [15, 28], [38, 49]]) {
      const w = c - a, x = (a + c) / 2;
      bf.box(m.concrete, w, 4.2, 1.8, x, 2.1, front, { tint: grey });
      bf.box(m.concrete, w + 0.3, 0.55, 2.5, x, 4.45, front + 0.15, { tint: 0xaaaaa2 });
      for (let px = a + 2.4; px < c - 1.5; px += 4.2) {
        bf.box(m.char, 2, 0.42, 0.1, px, 2.7, front + 0.92, { tint: 0x222222 });
        bf.box(m.concrete, 2.4, 0.2, 0.45, px, 2.36, front + 1.02, { tint: 0xb4b4ac });
      }
      bf.box(this.neon, w, 0.09, 0.05, x, 3.7, front + 0.93, { tint: 0x901008 });
      // banners hung in the gaps between the slits
      for (let px = a + 4.5; px < c - 1; px += 4.2) addBanner(bf, this.banner, px, 2.75, front + 1.06, 0, 1.3, 2.6);
      this.collision.add(x, front, w, 1.8, 4.7, 0, 'bunker');
      if (Math.abs(x) < 30) this.nests.push({ x: x + 0.3, y: 2.7, z: front + 1.3 });
    }
    for (const side of [-1, 1]) {
      const x = side * 12.8;
      bf.box(m.concrete, 5.2, 9, 5.2, x, 4.5, front, { tint: 0x8d8e87 });
      bf.box(m.concrete, 6.4, 0.8, 6.4, x, 9.3, front, { tint: 0xaaaaa2 });
      for (const y of [3.4, 7]) {
        bf.box(m.char, 3.2, 0.48, 0.1, x, y, front + 2.62, { tint: 0x222222 });
        bf.box(m.concrete, 3.6, 0.22, 0.45, x, y - 0.42, front + 2.74, { tint: 0xb4b4ac });
      }
      for (const dx of [-2.2, 2.2]) bf.box(this.neon, 0.16, 7.5, 0.07, x + dx, 4.6, front + 2.62, { tint: 0xb01408 });
      limb(bf, m.char, [x - 2.4, 9.7, front + 2.2], [x - 2.4, 12.2, front + 2.2], 0.05);
      addBanner(bf, this.banner, x - 2.4 + 1.1, 11.4, front + 2.2, 0, 2.1, 1.6, true);
      this.collision.add(x, front, 5.2, 5.2, 9, 0, 'bunker');
      this.nests.push({ x, y: 7, z: front + 2.9 });
    }
    bf.box(m.concrete, 21, 1.6, 3, 0, 10.4, front, { tint: 0x83847d });
    bf.box(this.neon, 21, 0.13, 0.06, 0, 9.55, front + 1.53, { tint: 0xc01408 });
    // the bunker itself, a fortress face behind the core, standing on the cliff
    const z = -255.4, b = this.stretch(z).b;
    b.box(m.concrete, 68, 15, 4, 0, 7.5, z - 0.4, { tint: 0x86877f });
    b.box(m.concrete, 72, 1.8, 7, 0, 15.6, z - 0.4, { tint: 0xa4a49c });
    b.box(m.concrete, 40, 5, 5, 0, 19, z - 1.4, { tint: 0x7e7f78 });
    b.box(m.concrete, 44, 1.2, 6.4, 0, 22, z - 1.4, { tint: 0x9c9c94 });
    for (let x = -30; x <= 30; x += 10) b.box(m.concrete, 1.8, 15, 1.4, x, 7.5, z + 2.1, { tint: 0x74756e });
    for (const [y, xs] of [[4.2, [-25, -15, 15, 25]], [9.6, [-25, -15, -5, 5, 15, 25]]]) {
      for (const x of xs) {
        b.box(m.char, 5.4, 0.7, 0.12, x, y, z + 1.64, { tint: 0x1c1c1c });
        b.box(m.concrete, 6, 0.3, 0.7, x, y - 0.6, z + 1.8, { tint: 0xb0b0a8 });
        this.nests.push({ x: x + r.range(-1, 1), y, z: z + 2.4 });
      }
    }
    b.box(m.char, 24, 1.1, 0.12, 0, 19.2, z + 1.14, { tint: 0x1c1c1c });
    // the great banners: down every buttress of the cliff-top bunker, and two across its upper block
    for (let x = -30; x <= 30; x += 10) addBanner(b, this.banner, x, 10.4, z + 2.9, 0, 1.7, 8.6);
    for (const x of [-16.5, 16.5]) addBanner(b, this.banner, x, 19.2, z + 1.17, 0, 4.2, 4.2);
    for (const y of [6.7, 13.1]) b.box(this.neon, 68, 0.13, 0.06, 0, y, z + 1.66, { tint: 0x901008 });
    this.collision.add(0, -255.3, 68, 3.8, 17, 0, 'bunker');
    // cover round the core, kept low and off the straight line to it
    const arena = this.stretch(CORE.z).b;
    b.add(m.concrete, new THREE.CircleGeometry(17, 40), CORE.x, 0.025, CORE.z, -Math.PI / 2, 0, 0, 1, 1, 1, 0x8f9089);
    for (const side of [-1, 1]) {
      this.barrier(arena, CORE.x + side * 10, CORE.z + 10, false);
      this.barrier(arena, CORE.x + side * 12, CORE.z - 10, false);
      this.sandbags(arena, CORE.x + side * 6.5, CORE.z + 13, true, 4);
      this.sandbags(arena, CORE.x + side * 8, CORE.z - 15, true, 4);
      this.crate(arena, CORE.x + side * 15, CORE.z + 3);
      this.barrel(arena, CORE.x + side * 23, CORE.z - 17);
      limb(arena, m.rust, [CORE.x + side * 12.5, 0.25, CORE.z - 2], [CORE.x + side * 32, 0.25, CORE.z - 2], 0.22);
    }
  }

  /** Craters, pebbles, driftwood and grass. */
  dressing() {
    const r = this.r, m = this.mats;
    for (const [x, z, s] of CRATERS) {
      const b = this.stretch(z).b;
      // the scorched bowl: sand turned dark brown (on the ground's own texture), not a flat black disc
      const bowl = new THREE.CircleGeometry(s * 0.72, 16), uv = bowl.attributes.uv, at = bowl.attributes.position;
      for (let i = 0; i < uv.count; i++) uv.setXY(i, (x + at.getX(i)) / 9, (at.getY(i) - z) / 9);
      b.add(this.sand, bowl, x, 0.021 + r() * 0.004, z, -Math.PI / 2, 0, 0, 1, 1, 1, 0x3b3026);
      b.add(this.sand, new THREE.RingGeometry(s * 0.7, s * 1.25, 18), x, 0.016, z, -Math.PI / 2, 0, 0, 1, 1, 1, 0x8a7760);
      for (let i = 0; i < 15; i++) {
        const a = (i / 15) * TAU + r() * 0.3, d = s * r.range(0.9, 1.15), k = r.range(0.22, 0.5);
        this.put('lump', x + Math.cos(a) * d, 0.04, z + Math.sin(a) * d, r(), r() * TAU, r(), k * 1.4, k * 0.5, k, r.pick([0xc9b694, 0xa8967a, 0x8a7a64]));
      }
    }
    for (let i = 0; i < 1500; i++) {
      const x = r.range(-48, 48), z = r.range(-254, 37), k = r.range(0.05, 0.22) * (r() < 0.03 ? 2 : 1);
      this.put('lump', x, k * 0.12, z, r(), r() * TAU, r(), k, k * 0.6, k, r.pick([0xbcb09a, 0x8f8576, 0x6e675c, 0xd8cdb4]));
    }
    // grass in clumps, thicker the further inland, and never on the marked spots
    for (let i = 0; i < 190; i++) {
      const z = r.range(-205, -48), x = r() < 0.55 ? (r() < 0.5 ? -1 : 1) * r.range(24, 41) : r.range(-40, 40);
      if (BEACH.areas.some((a) => Math.hypot(a.at[0] - x, a.at[1] - z) < 6) || BEACH_SPAWNS.some((p) => Math.hypot(p[0] - x, p[1] - z) < 1.5)) continue;
      for (let k = 0; k < 5; k++) this.tuft(x + r.range(-1.2, 1.2), z + r.range(-1.2, 1.2), r.range(0.4, 0.85));
    }
    // timber and steel flung about the tide line
    for (let i = 0; i < 46; i++) {
      const x = r.range(-47, 47), z = r.range(-30, 39), b = this.stretch(z).b;
      b.box(r() < 0.6 ? m.cloth : m.rust, r.range(0.5, 1.8), 0.07, r.range(0.09, 0.22), x, 0.06, z, { ry: r() * TAU, rz: r.range(-0.08, 0.08), tint: 0x8d7458 });
    }
  }

  cull(z) {
    super.cull(z);
    const range = Math.min(this.ranges.detail, RANGE_WOUNDED);
    for (const w of this.wounded.groups) {
      const d = this.showAll ? -Infinity : Math.max(w.minZ - z, z - w.maxZ);
      w.group.visible = d < range;
    }
  }

  /** The ramps, the battle going on round the squad (for show), and this frame's machines and bolts. */
  /** Slides a coin that has just gone down off the dressings and other casualties, so no two lie inside each other. */
  settleDowned(pos, others) {
    const gap = 1.3 * 1.6, here = [...this.wounded.items.map((a) => [a.x, a.z, a.r]), ...others.map((p) => [p.x, p.z, 0.8])];
    for (let it = 0; it < 6; it++) {
      let moved = false;
      for (const [x, z, r] of here) {
        const dx = pos.x - x, dz = pos.z - z, d = Math.hypot(dx, dz), need = Math.max(gap, r + 0.9);
        if (d >= need) continue;
        if (d > 1e-3) { pos.x += (dx / d) * (need - d); pos.z += (dz / d) * (need - d); } else pos.x += need;
        moved = true;
      }
      this.collision.resolve(pos, 0.5);
      if (!moved) break;
    }
  }

  ambient(dt, camera, fx, audio, game, live) {
    this.updateRamps(dt, game, fx, audio);
    if (live) this.battle.update(dt, camera, fx, audio, game);
    this.assault.syncBolts(game);
    this.robots?.sync(camera.position);
  }

  setFxLevel(level) {
    this.battle.level = level;
    this.sea.material.uniforms.detail.value = level > 0.5 ? 1 : 0;
  }

  update(t, camera) {
    this.sea.material.uniforms.time.value = t;
    this.banner.userData.time.value = t;
    this.sand.userData.time.value = t;
    super.update(t, camera);
  }

  dispose(keep) {
    this.assault.release();
    this.robots?.dispose();
    super.dispose(keep);
    releaseTexture(this.sand.userData.noise);
    releaseTexture(this.sandMaps.map);
    releaseTexture(this.sandMaps.bumpMap);
  }
}

/** Three steel girders crossed and welded: the classic beach tank trap, standing on three feet. */
function hedgehogGeometry() {
  const beam = () => [
    new THREE.BoxGeometry(2.1, 0.07, 0.2), new THREE.BoxGeometry(2.1, 0.17, 0.05),
  ];
  const parts = [
    ...beam(),
    ...beam().map((g) => g.rotateZ(Math.PI / 2)),
    ...beam().map((g) => g.rotateX(Math.PI / 2).rotateY(Math.PI / 2)),
    new THREE.BoxGeometry(0.32, 0.32, 0.32),
  ];
  const up = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(1, 1, 1).normalize(), new THREE.Vector3(0, 1, 0));
  const g = mergeGeometries(parts);
  g.applyQuaternion(up);
  return g;
}

/** Three metres of concertina wire along x. */
function coilGeometry() {
  class Helix extends THREE.Curve {
    getPoint(u, out = new THREE.Vector3()) {
      const a = u * TAU * 7;
      return out.set((u - 0.5) * 3 + Math.sin(a) * 0.1, Math.sin(a) * 0.4, Math.cos(a) * 0.4);
    }
  }
  const line = new THREE.TubeGeometry(new Helix(), 112, 0.016, 3, false);
  const spine = new THREE.CylinderGeometry(0.014, 0.014, 3, 3, 1, true).rotateZ(Math.PI / 2).translate(0, 0.38, 0);
  return mergeGeometries([line, spine]);
}

function rockGeometry() {
  const g = new THREE.IcosahedronGeometry(0.6, 1);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const k = 1 + 0.28 * Math.sin(p.getX(i) * 11.3 + p.getY(i) * 7.1 + p.getZ(i) * 9.7);
    p.setXYZ(i, p.getX(i) * k, p.getY(i) * k * 0.85, p.getZ(i) * k);
  }
  g.computeVertexNormals();
  return g;
}

/** A tuft of dune grass: a fan of thin blades, standing on y = 0. */
function grassGeometry() {
  const pos = [], r = seeded(31);
  for (let i = 0; i < 9; i++) {
    const a = r() * TAU, lean = r.range(0.08, 0.34), h = r.range(0.3, 0.62), x = Math.cos(a) * 0.1, z = Math.sin(a) * 0.1;
    const sx = -Math.sin(a) * 0.028, sz = Math.cos(a) * 0.028;
    pos.push(x - sx, 0, z - sz, x + sx, 0, z + sz, x + Math.cos(a) * lean, h, z + Math.sin(a) * lean);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  // lit as if facing the sky, from either side
  g.setAttribute('normal', new THREE.Float32BufferAttribute(pos.map((_, i) => (i % 3 === 1 ? 1 : 0)), 3));
  return g;
}
