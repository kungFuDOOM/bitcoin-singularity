import * as THREE from 'three';
import { valueNoiseTexture } from './textures.js';

/*
 * Small shader additions to MeshStandardMaterial. Each one is a handful of
 * instructions: no extra lights, passes or draw calls.
 */

function patch(material, key, uniforms, vertex, fragment) {
  const before = material.onBeforeCompile, beforeKey = material.userData.patchKey || '';
  material.userData.patchKey = `${beforeKey}|${key}`;
  material.onBeforeCompile = (shader, renderer) => {
    before.call(material, shader, renderer);
    Object.assign(shader.uniforms, uniforms);
    if (vertex) {
      shader.vertexShader = `varying vec3 vWorld;\n${shader.vertexShader}`.replace('#include <project_vertex>', `#include <project_vertex>\n${vertex}`);
    }
    for (const [at, code] of fragment.chunks) shader.fragmentShader = shader.fragmentShader.replace(at, code);
    shader.fragmentShader = `${fragment.head}\n${shader.fragmentShader}`;
  };
  material.customProgramCacheKey = () => material.userData.patchKey;
  return material;
}

const WORLD_VERTEX = `
  vec4 wp = vec4(transformed, 1.0);
  #ifdef USE_INSTANCING
    wp = instanceMatrix * wp;
  #endif
  vWorld = (modelMatrix * wp).xyz;`;

/** Grime and occlusion gathering where walls and props meet the street. */
export function grounded(material) {
  return patch(material, 'grounded', {}, WORLD_VERTEX, {
    head: 'varying vec3 vWorld;',
    chunks: [['#include <color_fragment>', `#include <color_fragment>
      diffuseColor.rgb *= mix(0.56, 1.0, smoothstep(0.0, 1.35, vWorld.y));`]],
  });
}

/** Rain-slicked patches: darker, glossy and flat, so they pick up the sky and the fires. */
export function wet(material) {
  const noise = { value: valueNoiseTexture() };
  return patch(material, 'wet', { wetNoise: noise }, WORLD_VERTEX, {
    head: 'varying vec3 vWorld; uniform sampler2D wetNoise; float wetness;',
    chunks: [
      ['#include <color_fragment>', `#include <color_fragment>
        {
          float n = texture2D(wetNoise, vWorld.xz / 47.0).r * 0.72 + texture2D(wetNoise, vWorld.zx / 13.0).r * 0.28;
          wetness = smoothstep(0.49, 0.64, n);
        }
        diffuseColor.rgb *= 1.0 - 0.42 * wetness;`],
      ['#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
        roughnessFactor = mix(roughnessFactor, 0.16, wetness);`],
      ['#include <normal_fragment_maps>', `#include <normal_fragment_maps>
        normal = normalize(mix(normal, nonPerturbedNormal, wetness * 0.92));`],
    ],
  });
}

/** Fresnel back-light that lifts a character's silhouette off the background. */
export function rimLit(material, color, strength, power = 3) {
  const uniforms = { rimColor: { value: new THREE.Color(color).multiplyScalar(strength) }, rimPower: { value: power } };
  return patch(material, 'rim', uniforms, null, {
    head: 'uniform vec3 rimColor; uniform float rimPower;',
    chunks: [['#include <emissivemap_fragment>', `#include <emissivemap_fragment>
      {
        float rim = pow(1.0 - saturate(dot(normal, normalize(vViewPosition))), rimPower);
        // strongest on edges that face up, like light spilling from the sky
        vec3 up = normalize((viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz);
        totalEmissiveRadiance += rimColor * rim * (0.62 + 0.38 * dot(normal, up));
      }`]],
  });
}
