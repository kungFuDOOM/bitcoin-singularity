import * as THREE from 'three';
import { seeded } from '../core/utils.js';
import { radialTexture } from '../render/textures.js';

/** Soft occlusion pooled under static props, merged into one draw call. */
export function contactShadows(boxes) {
  const pos = [], uv = [], index = [];
  for (const b of boxes) {
    if (b.miny > 0.05 || b.kind === 'void') continue;
    const w = b.maxx - b.minx, d = b.maxz - b.minz;
    const grow = Math.min(0.85, 0.35 + Math.min(w, d) * 0.3);
    const cx = (b.minx + b.maxx) / 2, cz = (b.minz + b.maxz) / 2, hw = w / 2 + grow, hd = d / 2 + grow;
    // nine-slice, so long walls get the same soft edge as small barrels
    const xs = [-hw, -hw + grow * 2, hw - grow * 2, hw], zs = [-hd, -hd + grow * 2, hd - grow * 2, hd], t = [0, 0.5, 0.5, 1];
    if (xs[1] > 0) xs[1] = xs[2] = 0;
    if (zs[1] > 0) zs[1] = zs[2] = 0;
    const base = pos.length / 3, y = Math.max(w, d) > 8 ? 0.068 : 0.031; // buildings stand on sidewalks
    for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { pos.push(cx + xs[i], y, cz + zs[j]); uv.push(t[i], t[j]); }
    for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) {
      const a = base + j * 4 + i;
      index.push(a, a + 4, a + 1, a + 1, a + 4, a + 5);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(index);
  const mesh = new THREE.Mesh(g, shadowMaterial(0.62));
  mesh.renderOrder = 1;
  return mesh;
}

function shadowMaterial(opacity) {
  return new THREE.MeshBasicMaterial({
    map: radialTexture([[0, 'rgba(0,0,0,1)'], [0.35, 'rgba(0,0,0,.82)'], [0.7, 'rgba(0,0,0,.3)'], [1, 'rgba(0,0,0,0)']], 64),
    transparent: true, opacity, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
  });
}

/** A dark pool under every standing fighter, so feet sit on the street. One instanced draw. */
export class ActorShadows {
  constructor(scene, max = 40) {
    this.max = max;
    this.mesh = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), shadowMaterial(0.6), max);
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 1;
    this.mesh.count = 0;
    this.m = new THREE.Matrix4();
    scene.add(this.mesh);
  }

  /** Pools under everyone still standing. */
  update(squad, machines, collision) {
    const n = this.add(machines, collision, this.add(squad, collision, 0));
    this.mesh.count = n;
    this.mesh.instanceMatrix.needsUpdate = true;
  }

  add(actors, collision, n) {
    for (const a of actors) {
      if (n >= this.max) break;
      if (!a.alive) continue;
      const { x, y, z } = a.pos;
      const floor = collision.floorAt(x, z, y + 0.05, 0.3);
      const lift = Math.max(0, y - floor);
      if (lift > 2) continue;
      const s = (a.T ? 1.55 * a.T.scale : 1.4) * (1 - lift * 0.25);
      this.m.makeScale(s, 1, s).setPosition(x, floor + 0.045, z);
      this.mesh.setMatrixAt(n++, this.m);
    }
    return n;
  }
}

const SPAN = new THREE.Vector3(36, 9, 36);

/** Dust motes and drifting ash that follow the camera; animated entirely on the GPU. */
export class Motes {
  constructor(count = 420) {
    this.pixelRatio = 1; // the renderer's, so point sizes hold when quality changes
    const r = seeded(4242);
    const pos = new Float32Array(count * 3), seed = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      pos.set([r() * SPAN.x, r() * SPAN.y, r() * SPAN.z], i * 3);
      seed[i] = r();
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('seed', new THREE.BufferAttribute(seed, 1));
    this.material = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      uniforms: { time: { value: 0 }, span: { value: SPAN }, scale: { value: 500 } },
      vertexShader: `
        attribute float seed; uniform float time, scale; uniform vec3 span; varying vec4 vCol;
        void main(){
          vec3 drift = vec3(0.55 + seed*0.5, (seed > 0.86 ? 0.34 : -0.05), 0.18 - seed*0.3) * time;
          drift += vec3(sin(time*0.7 + seed*40.0), sin(time*0.9 + seed*71.0)*0.4, cos(time*0.6 + seed*23.0)) * 0.35;
          vec3 origin = vec3(cameraPosition.x - span.x*0.5, 0.0, cameraPosition.z - span.z*0.5);
          vec3 p = origin + mod(position + drift - origin, span);
          vec4 mv = viewMatrix * vec4(p, 1.0);
          float dist = -mv.z;
          bool ember = seed > 0.86;
          float flick = 0.65 + 0.35*sin(time*7.0 + seed*90.0);
          vCol = ember ? vec4(2.6, 0.8, 0.16, 0.85*flick) : vec4(0.9, 0.68, 0.5, 0.2);
          vCol.a *= smoothstep(0.8, 2.5, dist) * (1.0 - smoothstep(11.0, 18.0, dist)) * smoothstep(0.0, 0.5, p.y) * (1.0 - smoothstep(6.0, 9.0, p.y));
          gl_PointSize = clamp((ember ? 0.035 : 0.022) * scale / max(dist, 0.1), 1.0, 7.0);
          gl_Position = projectionMatrix * mv;
        }`,
      fragmentShader: `
        varying vec4 vCol;
        void main(){
          vec2 q = gl_PointCoord - 0.5;
          float a = vCol.a * smoothstep(0.5, 0.12, length(q));
          if (a < 0.004) discard;
          gl_FragColor = vec4(vCol.rgb, a);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    });
    this.points = new THREE.Points(g, this.material);
    this.points.frustumCulled = false;
    this.points.renderOrder = 3;
  }

  update(time) {
    this.material.uniforms.time.value = time;
    this.material.uniforms.scale.value = innerHeight * this.pixelRatio;
  }
}
