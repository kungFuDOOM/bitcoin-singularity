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

/**
 * Beach sand by world position: dark and glossy below the tide line with pale wrack left
 * along it, a film of sliding water and lace of foam at the swash, turning to trodden earth
 * inland. `userData.time` is the clock the swash runs on.
 */
export function tide(material) {
  const noise = { value: valueNoiseTexture() };
  const time = { value: 0 };
  material.userData.noise = noise.value;
  material.userData.time = time;
  return patch(material, 'tide', { tideNoise: noise, tideTime: time }, WORLD_VERTEX, {
    head: 'varying vec3 vWorld; uniform sampler2D tideNoise; uniform float tideTime; float wetSand; float swashFilm;',
    chunks: [
      ['#include <color_fragment>', `#include <color_fragment>
        {
          float n = texture2D(tideNoise, vWorld.xz / 31.0).r, n2 = texture2D(tideNoise, vWorld.zx / 7.0).r;
          float edge = vWorld.z + (n - 0.5) * 11.0 + (n2 - 0.5) * 2.5;
          float low = 1.0 - step(0.6, vWorld.y);
          wetSand = smoothstep(20.0, 31.0, edge) * low;
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(dot(diffuseColor.rgb, vec3(0.3, 0.59, 0.11))), 0.22 * (1.0 - wetSand));
          diffuseColor.rgb *= 1.0 - 0.58 * wetSand;
          float inland = 1.0 - smoothstep(-135.0, -62.0, vWorld.z + (n - 0.5) * 40.0);
          diffuseColor.rgb *= mix(vec3(1.0), vec3(0.66, 0.66, 0.55), clamp(inland * (0.45 + n2), 0.0, 1.0));
          float wrack = (1.0 - smoothstep(0.0, 0.4, abs(edge - 30.5))) + (1.0 - smoothstep(0.0, 0.3, abs(edge - 22.0))) * 0.6;
          diffuseColor.rgb += wrack * smoothstep(0.42, 0.7, n2) * 0.26 * low;
          // the swash: sand just landward of the water's edge (as the sea draws it) is soaked dark and glossy,
          // with a thin sheet of water sliding back down it and lace of foam left in its wake
          float wedge = 38.9 + sin(vWorld.x * 0.31 + tideTime * 0.8) * 0.45 + sin(tideTime * 1.1 + vWorld.x * 0.07) * 0.65;
          float d = wedge - vWorld.z;
          float soak = (1.0 - smoothstep(0.0, 5.5, d)) * step(-0.2, d) * low;
          swashFilm = (1.0 - smoothstep(0.0, 1.7 + n2 * 1.2, d)) * step(-0.2, d) * low;
          wetSand = max(wetSand, soak);
          diffuseColor.rgb *= 1.0 - 0.42 * soak;
          float back = fract(tideTime * 0.16 + vWorld.x * 0.013 + n * 0.5) * 3.2;
          float lace = (1.0 - smoothstep(0.0, 0.22, abs(d - back))) * step(0.0, d) * smoothstep(0.36, 0.68, n2 * 0.6 + n * 0.5) * (1.0 - back / 3.2);
          diffuseColor.rgb += lace * 0.62 * low;
        }`],
      ['#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
        roughnessFactor = mix(roughnessFactor, 0.36, wetSand);
        roughnessFactor = mix(roughnessFactor, 0.26, swashFilm);`],
    ],
  });
}

/**
 * Concrete beaten by the weather: rain and spray run down it in long dark streaks, damp and
 * lichen stain it in patches, salt blooms pale. Also the grounded darkening at its foot.
 */
export function weathered(material, noise) {
  return patch(material, 'weathered', { weatherNoise: { value: noise } }, WORLD_VERTEX, {
    head: 'varying vec3 vWorld; uniform sampler2D weatherNoise;',
    chunks: [['#include <color_fragment>', `#include <color_fragment>
      {
        float run = vWorld.x + vWorld.z;
        float streak = texture2D(weatherNoise, vec2(run * 0.37, vWorld.y * 0.045)).r * 0.65 + texture2D(weatherNoise, vec2(run * 0.91 + 0.3, vWorld.y * 0.02)).r * 0.35;
        diffuseColor.rgb *= 1.0 - 0.36 * smoothstep(0.5, 0.76, streak);
        float stain = texture2D(weatherNoise, vWorld.xz / 8.0 + vec2(vWorld.y * 0.09, 0.0)).r;
        diffuseColor.rgb *= mix(1.0, 0.78, smoothstep(0.55, 0.8, stain)) * mix(vec3(1.0), vec3(0.93, 1.0, 0.92), smoothstep(0.6, 0.85, stain));
        float salt = texture2D(weatherNoise, vWorld.xy * 0.6 + vWorld.zz * 0.3).r;
        diffuseColor.rgb += 0.07 * smoothstep(0.68, 0.86, salt) * (1.0 - smoothstep(1.0, 5.0, vWorld.y));
        diffuseColor.rgb *= mix(0.56, 1.0, smoothstep(0.0, 1.35, vWorld.y));
      }`]],
  });
}

/**
 * Bluff rock: bands of strata that wander with the height, rain streaks running down the
 * face, and the occlusion of its foot and crevices.
 */
export function strata(material, noise) {
  return patch(material, 'strata', { strataNoise: { value: noise } }, WORLD_VERTEX, {
    head: 'varying vec3 vWorld; uniform sampler2D strataNoise;',
    chunks: [['#include <color_fragment>', `#include <color_fragment>
      {
        float lump = texture2D(strataNoise, vec2(vWorld.z * 0.04 + vWorld.x * 0.025, vWorld.y * 0.1)).r;
        float layer = sin(vWorld.y * 2.3 + lump * 6.0) * 0.5 + sin(vWorld.y * 7.1 + lump * 9.0) * 0.25;
        diffuseColor.rgb *= 1.0 + 0.15 * layer;
        float run = texture2D(strataNoise, vec2((vWorld.x + vWorld.z) * 0.33, vWorld.y * 0.025)).r;
        diffuseColor.rgb *= 1.0 - 0.3 * smoothstep(0.52, 0.78, run);
        float crack = texture2D(strataNoise, vWorld.xz * 0.5 + vWorld.y * 0.3).r;
        diffuseColor.rgb *= 1.0 - 0.18 * smoothstep(0.62, 0.8, crack);
        diffuseColor.rgb *= mix(0.6, 1.0, smoothstep(0.0, 3.5, vWorld.y));
      }`]],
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
