import * as THREE from 'three';
import { Builder, rbox, cyl, torus, limb, freeze } from '../render/builder.js';
import { damp, rand, TAU } from '../core/utils.js';
import { QuantumHalo } from './coreQuantum.js';
import { CoreBeacon } from './coreBeacon.js';
import { CORE } from '../world/layout.js';

/** Past this distance the fine detail of the core isn't drawn: only the landmark reads from there. */
const DETAIL_RANGE = 110;
/** And past this one the fog has taken the core itself: the beacon and the shield's glow stand in. */
const BODY_RANGE = 150;

const MAX_HP = 4200;
// normal, cyan slip, violet slip
const SLIP_LIGHT = [0xff1a0c, 0x22c8ff, 0x9a30ff];
const SLIP_CAGE = [[2.2, 0.06, 0.03], [0.1, 1.7, 2.4], [1.3, 0.15, 2.6]];
const SLIP_ORB = [0xe00c04, 0x0a6ce0, 0x7a10d8];

/** The Singularity Core objective at the far end of the map. */
export class SingularityCore {
  constructor(scene, world, M) {
    const { x: cx, z: cz } = CORE;
    this.pos = new THREE.Vector3(cx, 0, cz);
    this.aimPoint = new THREE.Vector3(cx, 4.7, cz);
    this.hitRadius = 1.65;
    this.shieldRadius = 3.2;
    this.maxHp = MAX_HP;
    const col = world.collision;
    col.add(cx, cz, 6, 6, 1.1, 0, 'core');
    const b = new Builder();
    b.add(M.darkMetal, cyl(3.4, 4.3, 0.55, 8), 0, 0.27, 0, 0, TAU / 16, 0);
    b.add(M.darkMetal, cyl(2.2, 3.1, 0.7, 8), 0, 0.85, 0, 0, TAU / 16, 0);
    b.add(M.chrome, cyl(0.9, 1.7, 1.2, 8), 0, 1.75, 0);
    b.add(M.redGlow, torus(2.65, 0.06, 6, 48), 0, 0.92, 0, Math.PI / 2, 0, 0);
    b.add(M.redGlow, cyl(0.55, 0.55, 0.08, 24), 0, 2.38, 0);
    for (let i = 0; i < 4; i++) {
      const a = TAU / 8 + (i * TAU) / 4, c = Math.cos(a), s = Math.sin(a);
      const pts = [[4.7, 0], [5.1, 2.6], [4.5, 5.4], [3.0, 7.7]];
      for (let k = 0; k < 3; k++) {
        const [r0, y0] = pts[k], [r1, y1] = pts[k + 1];
        limb(b, M.darkMetal, [c * r0, y0, s * r0], [c * r1, y1, s * r1], 0.42 - k * 0.1, 0.32 - k * 0.1);
        b.add(M.chrome, rbox(0.78 - k * 0.17, 0.35, 0.78 - k * 0.17, 0.08), c * r1, y1, s * r1, 0, -a, 0);
        limb(b, M.redGlow, [c * (r0 - 0.45 + k * 0.1), y0, s * (r0 - 0.45 + k * 0.1)], [c * (r1 - 0.35 + k * 0.1), y1, s * (r1 - 0.35 + k * 0.1)], 0.035);
      }
      col.add(cx + c * 4.8, cz + s * 4.8, 0.8, 0.8, 5, 0, 'pylon');
      // power cables
      let prev = [c * 5, 0.1, s * 5];
      for (let k = 1; k <= 8; k++) {
        const r = 5 + k * 0.9, w = a + Math.sin(k * 1.3 + i) * 0.14;
        const next = [Math.cos(w) * r, 0.09, Math.sin(w) * r];
        limb(b, M.gunPoly, prev, next, 0.09);
        prev = next;
      }
    }
    this.structure = b.build(new THREE.Group());
    this.structure.position.copy(this.pos);
    scene.add(this.structure);
    freeze(this.structure);

    this.orbMat = new THREE.MeshStandardMaterial({ color: 0x25080a, metalness: 0.7, roughness: 0.3, emissive: 0xe00c04, emissiveIntensity: 1.2, flatShading: true });
    this.orb = new THREE.Mesh(new THREE.IcosahedronGeometry(1.25, 1), this.orbMat);
    this.cage = new THREE.Mesh(new THREE.IcosahedronGeometry(1.6, 1), new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 0.06, 0.03), wireframe: true }));
    this.orb.position.copy(this.aimPoint); this.cage.position.copy(this.aimPoint);
    this.rings = [2.0, 2.35, 2.7].map((r, i) => {
      const m = new THREE.Mesh(torus(r, 0.07 - i * 0.012, 8, 64), i === 1 ? M.redGlow.clone() : M.chrome.clone());
      m.material.vertexColors = false;
      m.position.copy(this.aimPoint);
      return m;
    });
    this.beacon = new CoreBeacon(scene, world.collision, this.pos);

    this.shieldMat = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
      uniforms: { time: { value: 0 }, power: { value: 1 }, flash: { value: 0 } },
      vertexShader: `varying vec3 n, v, p; void main(){ p = position; vec4 mv = modelViewMatrix*vec4(position,1.0); n = normalize(normalMatrix*normal); v = -mv.xyz; gl_Position = projectionMatrix*mv; }`,
      fragmentShader: `uniform float time, power, flash; varying vec3 n, v, p;
        float hex(vec2 q){ vec2 r=vec2(1.0,1.732), h=r*0.5; vec2 a=mod(q,r)-h, b=mod(q-h,r)-h; vec2 g=dot(a,a)<dot(b,b)?a:b; g=abs(g); return smoothstep(0.43,0.5,max(g.x, dot(g,normalize(r)))); }
        void main(){
          float f = pow(1.0 - abs(dot(normalize(n), normalize(v))), 2.2);
          vec2 q = vec2(atan(p.z,p.x)*8.0/3.14159*1.5, p.y*3.2);
          float pulse = 0.6 + 0.4*sin(p.y*3.0 - time*3.0);
          float a = (f*0.85 + hex(q)*(0.12 + 0.2*pulse) + flash*0.25) * power;
          gl_FragColor = vec4(vec3(0.25,0.6,1.8)*(1.0+flash), a);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    });
    this.shield = new THREE.Mesh(new THREE.SphereGeometry(this.shieldRadius, 48, 32), this.shieldMat);
    this.shield.position.copy(this.aimPoint);
    this.light = new THREE.PointLight(0xff1a0c, 90, 30, 1.6);
    this.light.position.set(cx, 5.2, cz);
    scene.add(this.orb, this.cage, ...this.rings, this.shield, this.light);
    this.quantum = new QuantumHalo(scene, this.aimPoint, M.glowTex);
    this.reset();
  }

  get alive() { return this.hp > 0; }
  get vulnerable() { return this.alive && !this.shielded; }

  reset() {
    this.hp = this.maxHp;
    this.shielded = true;
    this.hitFlash = 0; this.shieldFlash = 0; this.shieldPower = 1;
    for (const o of [this.orb, this.cage, this.beacon, this.shield, this.quantum, ...this.rings]) o.visible = true;
  }

  destroy() {
    for (const o of [this.orb, this.cage, this.beacon, this.shield, this.quantum, ...this.rings]) o.visible = false;
  }

  /** `viewer` is the camera position, when detail too far off to see may be skipped. */
  update(dt, t, fx, viewer) {
    this.hitFlash = damp(this.hitFlash, 0, 10, dt);
    this.shieldFlash = damp(this.shieldFlash, 0, 8, dt);
    this.shieldPower = damp(this.shieldPower, this.shielded ? 1 : 0, 1.6, dt);
    this.shieldMat.uniforms.time.value = t;
    this.shieldMat.uniforms.power.value = this.shieldPower;
    this.shieldMat.uniforms.flash.value = this.shieldFlash;
    this.shield.visible = this.alive && this.shieldPower > 0.01;
    this.shield.scale.setScalar(1 + (1 - this.shieldPower) * 0.7);
    const range = viewer ? Math.hypot(viewer.x - this.pos.x, viewer.z - this.pos.z) : 0;
    this.structure.visible = range < BODY_RANGE;
    this.orb.visible = this.cage.visible = this.alive && range < BODY_RANGE;
    if (!this.alive) { this.light.intensity = damp(this.light.intensity, 0, 2, dt); return; }
    const urgency = this.shielded ? 1 : 1 + (1 - this.hp / this.maxHp) * 3;
    const pulse = 0.5 + 0.5 * Math.sin(t * 2.6 * urgency);
    this.orbMat.emissiveIntensity = 0.5 + pulse * 1.1 + this.hitFlash * 4;
    this.orb.scale.setScalar(0.96 + pulse * 0.08);
    this.orb.rotation.set(t * 0.3, t * 0.5, 0);
    this.cage.rotation.set(-t * 0.2, -t * 0.35, t * 0.1);
    this.rings.forEach((r, i) => r.rotation.set(t * (0.5 + i * 0.23) + i, t * (0.31 - i * 0.2), i * 1.1));
    this.beacon.update(t, pulse);
    const near = range < DETAIL_RANGE;
    this.quantum.visible = near;
    for (const r of this.rings) r.visible = near;
    this.light.intensity = 60 + pulse * 70;
    // interference: the red stutters into cyan and violet for an instant
    const beat = Math.sin(t * 7.3) * Math.sin(t * 2.9) + Math.sin(t * 19.1) * 0.25;
    const slip = beat > 0.72 ? 1 : beat < -0.82 ? 2 : 0;
    this.light.color.setHex(SLIP_LIGHT[slip]);
    this.cage.material.color.setRGB(...SLIP_CAGE[slip]);
    this.orbMat.emissive.setHex(SLIP_ORB[slip]);
    if (near) this.quantum.update(dt, t, fx, { shielded: this.shielded, hurt: 1 - this.hp / this.maxHp });
    if (!this.shielded && Math.random() < dt * (2 + urgency * 4)) {
      const a = rand(TAU);
      fx.sparks({ x: this.pos.x + Math.cos(a) * 1.4, y: 4.7 + rand(-1, 1), z: this.pos.z + Math.sin(a) * 1.4 },{ x: Math.cos(a), y: 0.4, z: Math.sin(a) }, [4, 0.7, 0.3], 7, 6, 0.1);
    }
  }
}
