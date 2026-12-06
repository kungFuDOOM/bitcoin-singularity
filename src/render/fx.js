import * as THREE from 'three';
import { rand, TAU } from '../core/utils.js';
import { radialTexture, smokeTexture, bulletHoleTexture, flameTexture } from './textures.js';
import { FOG_COLOR } from '../world/sky.js';
import { glyphAtlas, GLYPH_CELLS, CYAN, VIOLET } from './quantumTextures.js';

const TRACERS = 160;
const FIRE_RANGE = 95;
const _dummy = new THREE.Object3D();
const _color = new THREE.Color();
const _gone = new THREE.Matrix4().makeScale(0, 0, 0);
const _from = new THREE.Vector3();
const _to = new THREE.Vector3();
const _out = new THREE.Vector3();

/** Every tracer in one instanced draw, each with its own colour and fade in `iTint`. */
function createTracerMesh() {
  const geo = new THREE.CylinderGeometry(1, 1, 1, 5, 1, true).rotateX(Math.PI / 2);
  geo.setAttribute('iTint', new THREE.InstancedBufferAttribute(new Float32Array(TRACERS * 4), 4).setUsage(THREE.DynamicDrawUsage));
  const mat = new THREE.MeshBasicMaterial({ transparent: true, blending: THREE.AdditiveBlending, depthWrite: false });
  mat.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nattribute vec4 iTint;\nvarying vec4 vTint;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvTint = iTint;');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec4 vTint;')
      .replace('#include <color_fragment>', '#include <color_fragment>\ndiffuseColor *= vTint;');
  };
  const mesh = new THREE.InstancedMesh(geo, mat, TRACERS);
  mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  for (let i = 0; i < TRACERS; i++) mesh.setMatrixAt(i, _gone);
  mesh.frustumCulled = false;
  mesh.visible = false;
  return mesh;
}

/** Marks the first `count` instances of an attribute for upload. */
function upload(attribute, count) {
  attribute.clearUpdateRanges();
  attribute.addUpdateRange(0, count * attribute.itemSize);
  attribute.needsUpdate = true;
}

/** Pooled camera-facing particles drawn in a single instanced call. */
class Particles {
  constructor(max, texture, additive, cells = 1, stretch = false) {
    this.max = max;
    this.list = [];
    this.spare = []; // dead particles, reused
    const g = new THREE.InstancedBufferGeometry();
    const q = new THREE.PlaneGeometry(1, 1);
    g.index = q.index; g.setAttribute('position', q.attributes.position); g.setAttribute('uv', q.attributes.uv);
    const attr = (n) => new THREE.InstancedBufferAttribute(new Float32Array(max * n), n).setUsage(THREE.DynamicDrawUsage);
    this.aPos = attr(3); this.aCol = attr(4); this.aDat = attr(3);
    this.stretch = stretch;
    if (stretch) { this.aAsp = attr(1); g.setAttribute('iAsp', this.aAsp); }
    g.setAttribute('iPos', this.aPos); g.setAttribute('iCol', this.aCol); g.setAttribute('iDat', this.aDat);
    g.instanceCount = 0;
    const mat = new THREE.ShaderMaterial({
      uniforms: { map: { value: texture }, fogColor: { value: FOG_COLOR }, cells: { value: cells }, lightAmt: { value: 0 }, dawn: { value: new THREE.Vector3(0.42, 0.13, -0.9).normalize() } },
      transparent: true, depthWrite: false,
      blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending,
      vertexShader: `
        attribute vec3 iPos; attribute vec4 iCol; attribute vec3 iDat; uniform float cells;${stretch ? ' attribute float iAsp;' : ''}
        ${additive ? '' : 'uniform float lightAmt; uniform vec3 dawn;'}
        varying vec2 vUv; varying vec4 vCol; varying float vFog;
        void main(){
          vUv = (uv + vec2(mod(iDat.z, cells), cells - 1.0 - floor(iDat.z / cells))) / cells; vCol = iCol;
          vec4 mv = viewMatrix * vec4(iPos, 1.0);
          float c = cos(iDat.y), s = sin(iDat.y);
          mv.xy += mat2(c, s, -s, c) * position.xy * vec2(iDat.x, iDat.x * ${stretch ? 'iAsp' : '1.0'});
          float d = -mv.z * 0.012; vFog = 1.0 - exp(-d*d);
          vCol.a *= smoothstep(0.3, 0.3 + iDat.x * 0.7, -mv.z);
          ${additive ? '' : `if (lightAmt > 0.0) {
            // smoke between the eye and the low dawn glows at its edges, and its crown catches the sky
            float f = pow(max(dot(normalize(iPos - cameraPosition), dawn), 0.0), 2.0);
            vCol.rgb += lightAmt * (vec3(1.0, 0.6, 0.34) * f * 0.42 + vec3(0.46, 0.52, 0.6) * smoothstep(0.5, 16.0, iPos.y) * 0.1);
          }`}
          gl_Position = projectionMatrix * mv;
        }`,
      fragmentShader: `
        uniform sampler2D map; uniform vec3 fogColor; varying vec2 vUv; varying vec4 vCol; varying float vFog;
        void main(){
          vec4 t = texture2D(map, vUv);
          vec3 col = t.rgb * vCol.rgb; float a = t.a * vCol.a;
          ${additive ? 'a *= 1.0 - vFog*0.8;' : 'col = mix(col, fogColor, vFog);'}
          if (a < 0.003) discard;
          gl_FragColor = vec4(col, a);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    });
    this.mesh = new THREE.Mesh(g, mat);
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = additive ? 3 : 2;
  }

  emit(p) {
    const q = (this.list.length >= this.max ? this.list.shift() : this.spare.pop()) || {};
    const rot = rand(TAU); // drawn even when `p` brings its own
    q.x = p.x ?? 0; q.y = p.y ?? 0; q.z = p.z ?? 0;
    q.vx = p.vx ?? 0; q.vy = p.vy ?? 0; q.vz = p.vz ?? 0;
    q.life = p.life ?? 1; q.age = p.age ?? 0;
    q.s0 = p.s0 ?? 1; q.s1 = p.s1 ?? 1; q.a = p.a ?? 1; q.fadeIn = p.fadeIn ?? 0.05;
    q.r = p.r ?? 1; q.g = p.g ?? 1; q.b = p.b ?? 1;
    q.asp = p.asp ?? 1; q.rot = p.rot ?? rot; q.spin = p.spin ?? 0; q.grav = p.grav ?? 0; q.drag = p.drag ?? 0; q.cell = p.cell ?? 0;
    this.list.push(q);
  }

  update(dt) {
    const L = this.list;
    let n = 0;
    for (let i = 0; i < L.length; i++) {
      const p = L[i];
      p.age += dt;
      if (p.age >= p.life) { this.spare.push(p); continue; }
      p.vy -= p.grav * dt;
      const k = Math.exp(-p.drag * dt);
      p.vx *= k; p.vy *= k; p.vz *= k;
      p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt;
      if (p.grav > 0 && p.y < 0.03) { p.y = 0.03; p.vy *= -0.35; p.vx *= 0.6; p.vz *= 0.6; }
      p.rot += p.spin * dt;
      const t = p.age / p.life;
      const alpha = p.a * Math.min(1, t / p.fadeIn) * (1 - t);
      this.aPos.setXYZ(n, p.x, p.y, p.z);
      this.aCol.setXYZW(n, p.r, p.g, p.b, alpha);
      this.aDat.setXYZ(n, p.s0 + (p.s1 - p.s0) * t, p.rot, p.cell);
      if (this.stretch) this.aAsp.setX(n, p.asp);
      L[n++] = p;
    }
    L.length = n;
    this.mesh.geometry.instanceCount = n;
    if (!n) return; // nothing to upload, and an empty range would upload the lot
    upload(this.aPos, n); upload(this.aCol, n); upload(this.aDat, n);
    if (this.stretch) upload(this.aAsp, n);
  }
}

export class FX {
  constructor(scene, fires) {
    this.scene = scene;
    this.glowTex = radialTexture([[0, 'rgba(255,255,255,1)'], [0.25, 'rgba(255,255,255,.75)'], [1, 'rgba(255,255,255,0)']]);
    this.smoke = new Particles(900, smokeTexture(), false);
    this.glow = new Particles(1600, this.glowTex, true, 1, true);
    this.code = new Particles(700, glyphAtlas(), true, GLYPH_CELLS);
    // flames blend normally: however many overlap, they never add up to a white-out
    this.flame = new Particles(420, flameTexture(), false);
    this.flame.mesh.material.uniforms.fogColor.value = new THREE.Color(0.5, 0.2, 0.1);
    this.flame.mesh.renderOrder = 2;
    scene.add(this.smoke.mesh, this.flame.mesh, this.glow.mesh, this.code.mesh);

    this.tracerMesh = createTracerMesh();
    scene.add(this.tracerMesh);
    this.tracers = Array.from({ length: TRACERS }, () => ({ life: 0, max: 1 }));
    this.ti = 0;
    /** Share of cosmetic particles emitted; below 1 on low graphics. */
    this.density = 1;

    const holeMat = new THREE.MeshBasicMaterial({ map: bulletHoleTexture(), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 });
    const holeGeo = new THREE.PlaneGeometry(0.22, 0.22);
    this.decals = Array.from({ length: 90 }, () => { const m = new THREE.Mesh(holeGeo, holeMat); m.visible = false; scene.add(m); return m; });
    this.di = 0;

    const shellMat = new THREE.MeshStandardMaterial({ color: 0xd8a53a, metalness: 0.9, roughness: 0.3 });
    const shellGeo = new THREE.CylinderGeometry(0.012, 0.012, 0.055, 6);
    this.shells = Array.from({ length: 30 }, () => { const m = new THREE.Mesh(shellGeo, shellMat); m.visible = false; scene.add(m); return { m, v: new THREE.Vector3(), life: 0 }; });
    this.si = 0;

    const chunkGeo = new THREE.TetrahedronGeometry(0.045);
    const chunkMats = [0xaab3c2, 0x5d6572, 0x7a2a22].map((color) => new THREE.MeshStandardMaterial({ color, metalness: 0.85, roughness: 0.35, flatShading: true }));
    this.chunks = Array.from({ length: 72 }, (_, i) => {
      const m = new THREE.Mesh(chunkGeo, chunkMats[i % 3]);
      m.visible = false; scene.add(m);
      return { m, v: new THREE.Vector3(), w: new THREE.Vector3(), life: 0 };
    });
    this.ci = 0;

    /** Wreckage of destroyed machines; hung here once its materials exist. */
    this.gibs = null;
    // fixed light pool: adding lights at runtime would recompile every shader
    this.lights = Array.from({ length: 3 }, () => { const l = new THREE.PointLight(0xffffff, 0, 16, 1.8); scene.add(l); return { l, life: 0, max: 1, power: 0 }; });
    this.emitT = 0;
    this.ambientT = 0;
    /** The colour of the haze drifting about, which each map sets. */
    this.haze = [0.42, 0.27, 0.19];
    this.setMap(fires);
  }

  /** Forgets everything in flight and lights the fires of a map, already burning. */
  setMap(fires, haze = this.haze, look = null) {
    this.fires = fires;
    this.haze = haze;
    /** What a map asks of the smoke and fires beyond the city's: `light` (0..1) for the smoke's dawn glow, `embers` (x the city's rate). */
    this.emberK = look?.embers ?? 1;
    this.smoke.mesh.material.uniforms.lightAmt.value = look?.light ?? 0;
    this.flame.mesh.material.uniforms.lightAmt.value = 0;
    this.clear();
    for (const pool of [this.smoke, this.flame, this.glow, this.code]) {
      pool.spare.push(...pool.list);
      pool.list.length = 0;
      pool.mesh.geometry.instanceCount = 0;
    }
    for (const s of this.shells) { s.life = 0; s.m.visible = false; }
    for (const s of this.lights) { s.life = 0; s.l.intensity = 0; }
    this.eye = { z: 40 }; // fires far up or down the map from here are not fed
    this.emitT = this.ambientT = 0;
    for (let i = 1; i <= 160; i++) this.fireStep(0.07, i * 0.07);
  }

  flashLight(pos, color, power, time) {
    const s = this.lights.reduce((a, b) => (a.life < b.life ? a : b));
    s.l.position.copy(pos); s.l.color.set(color); s.power = power; s.life = s.max = time;
  }

  tracer(a, b, color, width = 0.012, life = 0.07) {
    const i = this.ti++ % TRACERS;
    const len = a.distanceTo(b);
    if (len < 0.5) return;
    _dummy.position.copy(a).lerp(b, 0.5);
    _dummy.lookAt(b);
    _dummy.scale.set(width, width, len);
    _dummy.updateMatrix();
    const mesh = this.tracerMesh, tint = mesh.geometry.attributes.iTint;
    mesh.setMatrixAt(i, _dummy.matrix);
    _color.set(color).multiplyScalar(3);
    tint.setXYZW(i, _color.r, _color.g, _color.b, 1);
    mesh.instanceMatrix.needsUpdate = tint.needsUpdate = true;
    const t = this.tracers[i];
    t.life = t.max = life;
    mesh.visible = true;
  }

  updateTracers(dt) {
    const mesh = this.tracerMesh;
    if (!mesh.visible) return;
    const tint = mesh.geometry.attributes.iTint;
    let live = false;
    for (let i = 0; i < TRACERS; i++) {
      const t = this.tracers[i];
      if (t.life <= 0) continue;
      t.life -= dt;
      tint.setW(i, Math.max(0, t.life / t.max));
      if (t.life > 0) live = true;
      else { mesh.setMatrixAt(i, _gone); mesh.instanceMatrix.needsUpdate = true; }
    }
    tint.needsUpdate = true;
    mesh.visible = live;
  }

  clearTracers() {
    for (let i = 0; i < TRACERS; i++) { this.tracers[i].life = 0; this.tracerMesh.setMatrixAt(i, _gone); }
    this.tracerMesh.instanceMatrix.needsUpdate = true;
    this.tracerMesh.visible = false;
  }

  decal(point, normal) {
    const m = this.decals[this.di++ % this.decals.length];
    m.position.copy(point).addScaledVector(normal, 0.012);
    m.lookAt(point.x + normal.x * 2, point.y + normal.y * 2, point.z + normal.z * 2);
    m.rotateZ(rand(TAU));
    m.scale.setScalar(rand(0.7, 1.3));
    m.visible = true;
  }

  sparks(pos, normal, color, count = 8, speed = 5, size = 0.07) {
    for (let i = 0; i < count * this.density; i++) {
      this.glow.emit({
        x: pos.x, y: pos.y, z: pos.z,
        vx: normal.x * speed * rand(0.3, 1) + rand(-1, 1) * speed * 0.6,
        vy: normal.y * speed * rand(0.3, 1) + rand(-0.4, 1) * speed * 0.6,
        vz: normal.z * speed * rand(0.3, 1) + rand(-1, 1) * speed * 0.6,
        life: rand(0.18, 0.5), s0: size * rand(0.6, 1.4), s1: 0.01, grav: 12, drag: 1.5,
        r: color[0], g: color[1], b: color[2],
      });
    }
  }

  flash(pos, color, size, life = 0.1) {
    this.glow.emit({ x: pos.x, y: pos.y, z: pos.z, life, s0: size, s1: size * 1.5, fadeIn: 0.01, r: color[0], g: color[1], b: color[2] });
  }

  dust(pos, normal, count = 3) {
    for (let i = 0; i < count * this.density; i++) {
      this.smoke.emit({
        x: pos.x, y: pos.y, z: pos.z, vx: normal.x * rand(0.4, 1.6) + rand(-0.3, 0.3), vy: normal.y * rand(0.4, 1.6) + rand(0, 0.5), vz: normal.z * rand(0.4, 1.6) + rand(-0.3, 0.3),
        life: rand(0.5, 1.1), s0: 0.12, s1: rand(0.6, 1.1), a: 0.55, drag: 2, r: 0.35, g: 0.27, b: 0.2,
      });
    }
  }

  impact(hit) {
    this.sparks(hit.point, hit.normal, [4, 2.2, 0.7], 6, 4, 0.06);
    this.dust(hit.point, hit.normal, 5);
    this.decal(hit.point, hit.normal);
  }

  /** Flecks of armour knocked off a machine. */
  chunk(pos, dir, count = 3, speed = 3.5) {
    for (let i = 0; i < count; i++) {
      const c = this.chunks[this.ci++ % this.chunks.length];
      c.m.position.copy(pos);
      c.m.scale.set(rand(0.5, 1.5), rand(0.3, 0.9), rand(0.5, 1.5));
      c.v.set(dir.x * speed * rand(0.3, 1) + rand(-1.5, 1.5), dir.y * speed + rand(0.5, 2.8), dir.z * speed * rand(0.3, 1) + rand(-1.5, 1.5));
      c.w.set(rand(-14, 14), rand(-14, 14), rand(-14, 14));
      c.life = rand(1.2, 2.2); c.m.visible = true;
    }
  }

  /** One floating hex/key glyph, cyan or violet unless coloured. */
  glyph(p) {
    const tint = p.color || (Math.random() < 0.55 ? CYAN : VIOLET);
    const cell = (Math.random() * GLYPH_CELLS * GLYPH_CELLS) | 0; // drawn even when `p` brings its own
    // the defaults are filled into `p` itself, which `emit` only reads
    p.cell ??= cell; p.rot ??= 0; p.life ??= 0.7; p.s0 ??= 0.2; p.s1 ??= 0.16; p.fadeIn ??= 0.08;
    p.r ??= tint[0]; p.g ??= tint[1]; p.b ??= tint[2];
    this.code.emit(p);
  }

  /** The glitchy burst of something phasing in or out. */
  glitch(pos, scale = 1, count = 26) {
    for (let i = 0; i < count * this.density; i++) {
      this.glyph({
        x: pos.x + rand(-0.45, 0.45) * scale, y: pos.y + rand(-0.9, 0.8) * scale, z: pos.z + rand(-0.45, 0.45) * scale,
        vx: rand(-2.4, 2.4), vy: rand(-0.4, 1.8), vz: rand(-2.4, 2.4), drag: 3.5, life: rand(0.35, 0.85), s0: rand(0.13, 0.3) * scale, s1: 0.08,
      });
    }
    // horizontal tear lines
    for (let i = 0; i < 7; i++) {
      const y = pos.y + rand(-0.9, 0.8) * scale, w = rand(0.3, 0.9) * scale, x = pos.x + rand(-0.4, 0.4);
      this.tracer(_from.set(x - w, y, pos.z), _to.set(x + w, y, pos.z),i % 2 ? 0x2fd8ff : 0x9a4cff, 0.018, rand(0.08, 0.24));
    }
    this.sparks(pos, { x: 0, y: 0.5, z: 0 }, CYAN, 14, 5, 0.08);
    this.sparks(pos, { x: 0, y: 0.5, z: 0 }, VIOLET, 14, 4, 0.09);
    this.flash(pos, [0.9, 1.2, 3.2], 1.7 * scale, 0.16);
  }

  explosion(pos, scale = 1) {
    this.flash(pos, [6, 3, 1], 3.5 * scale, 0.18);
    this.flashLight(pos, 0xff7a2a, 120 * scale, 0.45);
    for (let i = 0; i < 18 * scale * this.density; i++) {
      this.glow.emit({
        x: pos.x, y: pos.y, z: pos.z, vx: rand(-3, 3) * scale, vy: rand(-1, 4) * scale, vz: rand(-3, 3) * scale,
        life: rand(0.25, 0.65), s0: 0.5 * scale, s1: rand(1, 2.2) * scale, drag: 4, r: 3, g: rand(0.7, 1.4), b: 0.15, a: 0.8,
      });
    }
    for (let i = 0; i < 14 * scale * this.density; i++) {
      this.smoke.emit({
        x: pos.x + rand(-0.4, 0.4), y: pos.y, z: pos.z + rand(-0.4, 0.4), vx: rand(-2, 2) * scale, vy: rand(0.3, 2.5), vz: rand(-2, 2) * scale,
        life: rand(1.2, 2.8), s0: 0.6 * scale, s1: rand(2.2, 3.8) * scale, a: 0.75, drag: 1.6, spin: rand(-0.6, 0.6), r: 0.07, g: 0.055, b: 0.05,
      });
    }
    this.sparks(pos, { x: 0, y: 0.7, z: 0 }, [5, 2, 0.5], 40 * scale, 9 * scale, 0.1);
  }

  shell(pos, vel) {
    const s = this.shells[this.si++ % this.shells.length];
    s.m.position.copy(pos); s.v.copy(vel); s.life = 1.4; s.m.visible = true;
  }

  fireStep(dt, preAge = 0) {
    this.emitT += dt;
    if (this.emitT < (this.density < 1 ? 0.085 : 0.065)) return;
    this.emitT = 0;
    // while pre-warming, short-lived flames start as old as their step, or they would all pile up at once
    const old = preAge ? (160 - Math.round(preAge / 0.07)) * 0.065 : 0;
    for (const [x, y, z, s] of this.fires) {
      if (Math.abs(z - this.eye.z) > FIRE_RANGE) continue;
      // outer tongues in deep orange, a smaller hotter heart, and a faint glow round both
      for (let i = 0; i < 2; i++) {
        this.flame.emit({
          age: old,
          x: x + rand(-0.48, 0.48) * s, y: y + rand(0.05, 0.3), z: z + rand(-0.48, 0.48) * s, vx: rand(-0.15, 0.25), vy: rand(0.7, 1.7) * s, vz: rand(-0.15, 0.15),
          life: rand(0.35, 0.75), s0: rand(0.75, 1.15) * s, s1: 0.2 * s, fadeIn: 0.15, a: 0.85, rot: rand(-0.25, 0.25), spin: rand(-0.4, 0.4),
          r: rand(1.15, 1.6), g: rand(0.2, 0.38), b: 0.025,
        });
      }
      this.flame.emit({
          age: old,
        x: x + rand(-0.25, 0.25) * s, y: y + rand(0, 0.12), z: z + rand(-0.25, 0.25) * s, vy: rand(0.4, 1) * s,
        life: rand(0.25, 0.45), s0: rand(0.45, 0.65) * s, s1: 0.15 * s, fadeIn: 0.2, a: 0.8, rot: rand(-0.2, 0.2),
        r: 1.9, g: rand(0.72, 0.95), b: 0.14,
      });
      if (Math.random() < 0.5) this.glow.emit({ age: old, x, y: y + 0.45 * s, z, vy: rand(0.3, 0.8), life: rand(0.4, 0.8), s0: 1.7 * s, s1: 2.1 * s, fadeIn: 0.3, a: 0.075, r: 1.6, g: 0.42, b: 0.05 });
      if (Math.random() < 0.12 * this.emberK) this.glow.emit({ age: old, x, y: y + 0.5, z, vx: rand(-0.6, 0.8), vy: rand(1.5, 3.5), vz: rand(-0.6, 0.6), life: rand(1, 2.4), s0: 0.06, s1: 0.02, r: 4, g: 1.4, b: 0.25 });
      if (Math.random() < 0.3) {
        const age = preAge ? rand(0, 5) : 0, vx = rand(0.35, 0.9), vy = rand(1.1, 1.9);
        this.smoke.emit({
          x: x + vx * age, y: y + 1 + vy * age, z, vx, vy, vz: rand(-0.2, 0.2), age, life: rand(6, 9), s0: 0.8 * s, s1: rand(4.5, 7) * s,
          a: 0.62, fadeIn: 0.12, spin: rand(-0.25, 0.25), r: 0.075, g: 0.055, b: 0.05,
        });
      }
    }
  }

  ambient(dt, center) {
    this.ambientT += dt;
    if (this.ambientT < 0.05 / this.density) return;
    this.ambientT = 0;
    this.glow.emit({ x: center.x + rand(-16, 16), y: rand(0.2, 7), z: center.z + rand(-16, 16), vx: rand(0.3, 1.2), vy: rand(-0.1, 0.45), vz: rand(-0.3, 0.3), life: rand(2, 4), s0: 0.035, s1: 0.02, fadeIn: 0.3, r: 3, g: 1.3, b: 0.4 });
    if (Math.random() < 0.2) this.smoke.emit({ x: center.x + rand(-28, 28), y: rand(0.5, 2), z: center.z + rand(-28, 28), vx: rand(0.3, 0.9), life: rand(5, 8), s0: 3, s1: 7, a: 0.12, fadeIn: 0.4, r: this.haze[0], g: this.haze[1], b: this.haze[2] });
  }

  update(dt, center) {
    this.eye = center;
    this.fireStep(dt);
    this.ambient(dt, center);
    this.smoke.update(dt);
    this.flame.update(dt);
    this.glow.update(dt);
    this.code.update(dt);
    this.updateTracers(dt);
    for (const s of this.shells) {
      if (!s.m.visible) continue;
      s.life -= dt; s.v.y -= 9.8 * dt;
      s.m.position.addScaledVector(s.v, dt);
      s.m.rotation.x += dt * 14; s.m.rotation.z += dt * 9;
      if (s.m.position.y < 0.02) { s.m.position.y = 0.02; s.v.multiplyScalar(0.4); s.v.y = Math.abs(s.v.y); }
      if (s.life <= 0) s.m.visible = false;
    }
    for (const c of this.chunks) {
      if (!c.m.visible) continue;
      c.life -= dt; c.v.y -= 10 * dt;
      c.m.position.addScaledVector(c.v, dt);
      c.m.rotation.x += c.w.x * dt; c.m.rotation.y += c.w.y * dt; c.m.rotation.z += c.w.z * dt;
      if (c.m.position.y < 0.03) { c.m.position.y = 0.03; c.v.y = Math.abs(c.v.y) * 0.35; c.v.x *= 0.6; c.v.z *= 0.6; c.w.multiplyScalar(0.5); }
      if (c.life <= 0) c.m.visible = false;
    }
    this.gibs?.update(dt);
    for (const s of this.lights) {
      s.life = Math.max(0, s.life - dt);
      s.l.intensity = s.power * (s.life / s.max);
    }
  }

  clear() {
    this.gibs?.clear();
    this.code.list.length = 0;
    for (const m of this.decals) m.visible = false;
    for (const c of this.chunks) c.m.visible = false;
    this.clearTracers();
  }
}
