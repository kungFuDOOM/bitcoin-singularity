import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { torus } from '../render/builder.js';
import { CYAN, VIOLET } from '../render/quantumTextures.js';
import { rand, TAU } from '../core/utils.js';

const PAIRS = 22; // particle pairs per stream
const TRAIL = 70; // segments per strand

/**
 * What makes the core read as a quantum computer: tilted qubit rings, entangled
 * particle streams to three pylons, interference flicker over the red heart, and
 * code glyphs being dragged in to be decrypted.
 */
export class QuantumHalo {
  constructor(scene, center, glowTex) {
    this.center = center;
    this.group = new THREE.Group();
    scene.add(this.group);
    const additive = (r, g, b, opacity = 1) => new THREE.MeshBasicMaterial({ color: new THREE.Color(r, g, b), transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false });
    const cyan = additive(0.05, 1.05, 1.7), violet = additive(0.85, 0.1, 1.9);

    // qubit rings: kept inside the pylons, outside the shield, each carrying bright qubits
    const bead = new THREE.SphereGeometry(0.11, 12, 8), white = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.5, 2.6, 3.4) });
    this.rings = [[3.42, 1.2, 0.25, 0.55, cyan], [3.66, 0.55, -0.6, -0.4, violet], [3.9, 1.9, 0.75, 0.29, cyan]].map(([r, tiltX, tiltZ, speed, mat], i) => {
      const pivot = new THREE.Group(), spin = new THREE.Group();
      pivot.position.copy(center);
      pivot.add(spin);
      // the pair of hoops is one mesh and its qubits another: nothing in them moves apart
      spin.add(new THREE.Mesh(mergeGeometries([torus(r, 0.032, 6, 120), torus(r + 0.11, 0.008, 4, 120)]), mat));
      spin.add(new THREE.Mesh(mergeGeometries(Array.from({ length: 2 + i }, (_, k) => {
        const a = (k / (2 + i)) * TAU;
        return bead.clone().translate(Math.cos(a) * r, Math.sin(a) * r, 0);
      })), white));
      this.group.add(pivot);
      return { pivot, spin, tiltX, tiltZ, speed };
    });

    // entangled streams: two mirrored strands per pylon, with faint threads tying each pair
    this.ends = [0, 1, 3].map((i) => {
      const a = TAU / 8 + (i * TAU) / 4;
      return new THREE.Vector3(center.x + Math.cos(a) * 3.0, 7.75, center.z + Math.sin(a) * 3.0);
    });
    // the third pylon feeds in low, from its middle joint
    this.ends[2].set(center.x + Math.cos(TAU / 8 + (3 * TAU) / 4) * 4.25, 2.7, center.z + Math.sin(TAU / 8 + (3 * TAU) / 4) * 4.25);
    const n = this.ends.length * PAIRS * 2;
    const dyn = (count) => new THREE.BufferAttribute(new Float32Array(count * 3), 3).setUsage(THREE.DynamicDrawUsage);
    const pg = new THREE.BufferGeometry();
    pg.setAttribute('position', dyn(n));
    const colors = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) colors.set((i % 2 ? VIOLET : CYAN).map((c) => c * 0.65), i * 3);
    pg.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    this.points = new THREE.Points(pg, new THREE.PointsMaterial({ size: 0.36, map: glowTex, vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
    const lg = new THREE.BufferGeometry();
    lg.setAttribute('position', dyn(this.ends.length * PAIRS * 2));
    this.threads = new THREE.LineSegments(lg, new THREE.LineBasicMaterial({ color: new THREE.Color(0.7, 0.8, 1.8), transparent: true, opacity: 0.3, blending: THREE.AdditiveBlending, depthWrite: false }));
    // every strand in one buffer of segments, told apart by colour
    const strands = this.ends.length * 2, ends = strands * TRAIL * 2;
    const sg = new THREE.BufferGeometry();
    sg.setAttribute('position', dyn(ends));
    const hues = new Float32Array(ends * 3);
    for (let i = 0; i < ends; i++) hues.set((Math.floor(i / (TRAIL * 2)) % 2 ? VIOLET : CYAN).map((c) => c * 0.55), i * 3);
    sg.setAttribute('color', new THREE.BufferAttribute(hues, 3));
    this.strands = new THREE.LineSegments(sg, new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.7, blending: THREE.AdditiveBlending, depthWrite: false }));
    for (const o of [this.points, this.threads, this.strands]) { o.frustumCulled = false; this.group.add(o); }

    // interference fringes: two wave sources beating over the surface of the orb
    this.fringeMat = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      uniforms: { time: { value: 0 }, power: { value: 1 } },
      vertexShader: `varying vec3 p, n, v; void main(){ p = position; vec4 mv = modelViewMatrix*vec4(position,1.0); n = normalize(normalMatrix*normal); v = -mv.xyz; gl_Position = projectionMatrix*mv; }`,
      fragmentShader: `uniform float time, power; varying vec3 p, n, v;
        void main(){
          float a = sin(length(p - vec3(1.4, 0.7, 0.6))*17.0 - time*7.0);
          float b = sin(length(p - vec3(-1.2, -0.5, 1.0))*17.0 - time*5.3);
          float fringe = smoothstep(0.8, 1.9, abs(a + b));
          float slice = step(0.93, fract(sin(floor(p.y*9.0) + floor(time*11.0)*7.31)*43758.5));
          float rim = pow(1.0 - abs(dot(normalize(n), normalize(v))), 2.0);
          vec3 col = mix(vec3(0.1, 1.5, 2.2), vec3(1.2, 0.15, 2.4), 0.5 + 0.5*sin(time*1.7 + p.y*2.0));
          float flick = 0.7 + 0.3*sin(time*23.0)*sin(time*3.1);
          gl_FragColor = vec4(col, (fringe*0.42 + slice*0.55 + rim*0.2) * flick * power);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    });
    this.fringe = new THREE.Mesh(new THREE.SphereGeometry(1.42, 40, 28), this.fringeMat);
    this.fringe.position.copy(center);
    this.group.add(this.fringe);
    this.suckT = 0;
  }

  set visible(v) { this.group.visible = v; }

  /** Point `u` (0 at the pylon, 1 at the core) along one strand of stream `s`. */
  strandPoint(s, side, u, t, out) {
    const a = this.ends[s], c = this.center;
    const dx = c.x - a.x, dy = c.y - a.y, dz = c.z - a.z, len = Math.hypot(dx, dy, dz), h = Math.hypot(dx, dz) || 1;
    // two axes across the stream
    const sx = -dz / h, sz = dx / h;
    const ux = (-dx * dy) / (h * len), uy = h / len, uz = (-dz * dy) / (h * len);
    const stop = u * (1 - 1.35 / len); // ends at the orb's surface
    const r = Math.sin(Math.PI * Math.min(1, u * 0.92 + 0.04)) * 0.55, q = u * TAU * 2.5 - t * 3.2 + s * 2 + side * Math.PI;
    const co = Math.cos(q) * r, si = Math.sin(q) * r;
    // streams bow upward and outward so they arc clear of the shield
    const bow = Math.sin(Math.PI * u) * 0.8;
    return out.set(a.x + dx * stop + sx * co + ux * si - (dx / h) * bow * 0.3, a.y + dy * stop + uy * si + bow, a.z + dz * stop + sz * co + uz * si - (dz / h) * bow * 0.3);
  }

  update(dt, t, fx, { shielded, hurt }) {
    const v = _v, pos = this.points.geometry.attributes.position, thread = this.threads.geometry.attributes.position;
    const strand = this.strands.geometry.attributes.position;
    let n = 0, m = 0;
    for (let s = 0; s < this.ends.length; s++) {
      for (let k = 0; k < PAIRS; k++) {
        const u = (t * 0.2 + k / PAIRS) % 1;
        for (let side = 0; side < 2; side++) {
          this.strandPoint(s, side, u, t, v);
          pos.setXYZ(n++, v.x, v.y, v.z);
          if (k % 2 === 0) thread.setXYZ(m++, v.x, v.y, v.z);
        }
      }
      for (let side = 0; side < 2; side++) {
        let at = (s * 2 + side) * TRAIL * 2;
        for (let i = 0; i <= TRAIL; i++) {
          this.strandPoint(s, side, i / TRAIL, t, v);
          if (i > 0) strand.setXYZ(at++, v.x, v.y, v.z);
          if (i < TRAIL) strand.setXYZ(at++, v.x, v.y, v.z);
        }
      }
    }
    pos.needsUpdate = true; thread.needsUpdate = true; strand.needsUpdate = true;
    this.threads.geometry.setDrawRange(0, m);

    const rush = shielded ? 1 : 1.8 + hurt * 2;
    for (const r of this.rings) {
      r.pivot.rotation.set(r.tiltX + Math.sin(t * r.speed * 0.7) * 0.18, t * r.speed * 0.55 * rush, r.tiltZ);
      r.spin.rotation.z = t * r.speed * 2.4 * rush;
    }
    this.fringeMat.uniforms.time.value = t;
    this.fringeMat.uniforms.power.value = shielded ? 0.6 : 0.85;

    // hex and key glyphs spiralling in to be chewed on
    this.suckT -= dt;
    let burst = 0;
    while (this.suckT <= 0 && burst++ < 4) {
      this.suckT += 0.045;
      const a = rand(TAU), r = rand(5.5, 10), c = this.center;
      const x = c.x + Math.cos(a) * r, z = c.z + Math.sin(a) * r, y = rand(1.2, 10.5), life = rand(1.1, 1.9);
      const swirl = rand(0.8, 1.8), k = 0.9 / life;
      fx.glyph({
        x, y, z, life, fadeIn: 0.2, color: Math.random() < 0.55 ? BRIGHT_CYAN : BRIGHT_VIOLET,
        vx: (c.x - x) * k - Math.sin(a) * swirl, vy: (c.y - y) * k, vz: (c.z - z) * k + Math.cos(a) * swirl,
        s0: rand(0.55, 0.9), s1: 0.14, a: 1.4,
      });
    }
    if (this.suckT < 0) this.suckT = 0;
  }
}

const _v = new THREE.Vector3();
const BRIGHT_CYAN = CYAN.map((c) => c * 1.35), BRIGHT_VIOLET = VIOLET.map((c) => c * 1.35);
