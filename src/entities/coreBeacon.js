import * as THREE from 'three';
import { Builder, torus, limb } from '../render/builder.js';

/** Fog on a landmark stops thickening at `cap`, so its silhouette still reads from the far end of the map. */
function looming(material, cap) {
  material.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader.replace('#include <fog_fragment>',
      THREE.ShaderChunk.fog_fragment.replace('gl_FragColor.rgb = mix(', `fogFactor = min(fogFactor, ${cap.toFixed(2)});\n gl_FragColor.rgb = mix(`));
  };
  material.customProgramCacheKey = () => `looming-${cap}`;
  material.userData.noShadow = true;
  return material;
}

const glow = (r, g, b, opacity) => new THREE.MeshBasicMaterial({
  color: new THREE.Color(r, g, b), transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, vertexColors: true,
});

/** An open column from y = 0 whose top fades away. */
function column(top, bottom, height) {
  const g = new THREE.CylinderGeometry(top, bottom, height, 12, 12, true).translate(0, height / 2, 0);
  const p = g.attributes.position, colors = new Float32Array(p.count * 4).fill(1);
  for (let i = 0; i < p.count; i++) colors[i * 4 + 3] = Math.pow(Math.max(0, 1 - p.getY(i) / height), 0.6);
  return g.setAttribute('color', new THREE.BufferAttribute(colors, 4));
}

/**
 * What the squad pushes towards from the first second: a pillar of red light, four
 * colossal claws round the arena and a crown of rings above the core. Five draw calls,
 * no lights and no textures. The claws stay when the core dies; the light goes out.
 */
export class CoreBeacon {
  constructor(scene, collision, at) {
    const claws = looming(new THREE.MeshBasicMaterial({ color: 0x170b12 }), 0.6);
    const veins = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.4, 0.12, 0.08), fog: false });
    veins.userData.noShadow = true;
    const b = new Builder();
    for (const sx of [-1, 1]) {
      for (const dz of [-16, 15]) {
        const x = at.x + sx * 19, z = at.z + dz;
        const pts = [[x, 0, z], [at.x + sx * 22, 24, at.z + dz * 1.12], [at.x + sx * 11, 52, at.z + dz * 0.55]];
        limb(b, claws, pts[0], pts[1], 1.7, 1.15);
        limb(b, claws, pts[1], pts[2], 1.15, 0.15);
        const inner = ([px, py, pz]) => [px - sx * 1.35, py, pz];
        limb(b, veins, inner(pts[0]), inner(pts[1]), 0.16, 0.12);
        limb(b, veins, inner(pts[1]), pts[2], 0.12, 0.05);
        collision.add(x, z, 3, 3, 12, 0, 'spire');
      }
    }
    b.build(scene, { receive: false });

    this.root = new THREE.Group();
    this.root.position.set(at.x, 0, at.z);
    this.beamMat = glow(2.6, 0.12, 0.07, 0.7);
    this.haloMat = glow(1.3, 0.08, 0.16, 0.16);
    const beam = new THREE.Mesh(column(0.7, 0.9, 240), this.beamMat);
    const halo = new THREE.Mesh(column(3.8, 3.8, 190), this.haloMat);
    beam.position.y = halo.position.y = 6;
    const ringMat = glow(2.2, 0.1, 0.3, 0.8);
    ringMat.vertexColors = false;
    this.crown = new THREE.Mesh(torus(13, 0.35, 6, 56), ringMat);
    this.crown.position.y = 47;
    this.upper = new THREE.Mesh(torus(8, 0.25, 6, 44), ringMat);
    this.upper.position.y = 63;
    this.root.add(beam, halo, this.crown, this.upper);
    scene.add(this.root);
  }

  set visible(v) { this.root.visible = v; }

  /** Low graphics drops the second ring. */
  setDetail(full) { this.upper.visible = full; }

  update(t, pulse) {
    this.beamMat.opacity = 0.55 + pulse * 0.3;
    this.haloMat.opacity = 0.11 + pulse * 0.08;
    this.crown.rotation.set(Math.PI / 2 + Math.sin(t * 0.35) * 0.16, Math.cos(t * 0.27) * 0.16, t * 0.2);
    this.upper.rotation.set(Math.PI / 2 + Math.cos(t * 0.45) * 0.22, Math.sin(t * 0.33) * 0.2, -t * 0.3);
  }
}
