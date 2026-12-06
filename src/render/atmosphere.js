import * as THREE from 'three';

export const FOG_COLOR = new THREE.Color(0x66494a);
export const SUN_DIR = new THREE.Vector3(-0.62, 0.5, 0.55).normalize();

const vec = (c) => `vec3(${c.r.toFixed(4)}, ${c.g.toFixed(4)}, ${c.b.toFixed(4)})`;

/**
 * Haze colour along a world-space view direction: warm and bright towards the sun,
 * a cooler slate blue away from it. Shared by the scene fog and the sky horizon so
 * the two always meet without a seam.
 */
export const HAZE_GLSL = `
  vec3 hazeColor(vec3 base, vec3 d) {
    vec2 s = normalize(vec2(${SUN_DIR.x.toFixed(4)}, ${SUN_DIR.z.toFixed(4)}));
    float a = dot(d.xz / max(length(d.xz), 1e-4), s) * 0.5 + 0.5;
    vec3 cool = mix(base, ${vec(new THREE.Color(0x4b5266))}, 0.62);
    vec3 col = mix(cool, base, smoothstep(0.0, 0.6, a));
    vec3 warm = mix(col, ${vec(new THREE.Color(0xc4693a))}, a * a * a * 0.85);
    // a blue-grey fog colour (the beach's overcast dawn) keeps its own hue, with a faint pale glow to the north-east
    float dusk = clamp((base.r - base.b) * 40.0, 0.0, 1.0);
    float g = max(dot(d.xz / max(length(d.xz), 1e-4), vec2(0.42, -0.9075)), 0.0);
    vec3 grey = mix(base, ${vec(new THREE.Color(0xc9b9a6))}, g * g * g * g * 0.42);
    return mix(grey, warm, dusk);
  }`;

/*
 * Replaces three's fog for every built-in material: thicker near the street, thinning
 * with height so rooftops and the skyline stay crisp, and tinted by view direction.
 * Costs a few instructions per pixel and no extra passes.
 */
THREE.ShaderChunk.fog_pars_vertex = `
  #ifdef USE_FOG
    varying float vFogDepth;
    varying vec3 vFogRay;
  #endif`;
THREE.ShaderChunk.fog_vertex = `
  #ifdef USE_FOG
    vFogDepth = - mvPosition.z;
    vFogRay = mvPosition.xyz * mat3( viewMatrix ); // view space back to world axes
  #endif`;
THREE.ShaderChunk.fog_pars_fragment = `
  #ifdef USE_FOG
    uniform vec3 fogColor;
    varying float vFogDepth;
    varying vec3 vFogRay;
    #ifdef FOG_EXP2
      uniform float fogDensity;
    #else
      uniform float fogNear;
      uniform float fogFar;
    #endif
    ${HAZE_GLSL}
  #endif`;
THREE.ShaderChunk.fog_fragment = `
  #ifdef USE_FOG
    #ifdef FOG_EXP2
      float fogY = cameraPosition.y + vFogRay.y;
      float fogThick = fogDensity * mix( 1.12, 0.62, smoothstep( 1.0, 24.0, fogY ) );
      float fogFactor = 1.0 - exp( - fogThick * fogThick * vFogDepth * vFogDepth );
      // a thin ground mist that gathers in the distance
      fogFactor += ( 1.0 - fogFactor ) * 0.16 * exp( - max( fogY, 0.0 ) * 0.75 ) * smoothstep( 12.0, 55.0, vFogDepth );
    #else
      float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
    #endif
    gl_FragColor.rgb = mix( gl_FragColor.rgb, hazeColor( fogColor, normalize( vFogRay ) ), fogFactor );
  #endif`;
