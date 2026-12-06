import * as THREE from 'three';
import { SUN_DIR } from '../../render/atmosphere.js';

/** The sea off the beach: one mesh, waves in the vertex shader, foam painted by the pixel. */
export function createSea() {
  const geo = new THREE.PlaneGeometry(340, 132, 120, 56).rotateX(-Math.PI / 2).translate(0, 0, 38.6 + 66);
  const mat = new THREE.ShaderMaterial({
    fog: true,
    uniforms: THREE.UniformsUtils.merge([THREE.UniformsLib.fog, { time: { value: 0 }, detail: { value: 1 } }]),
    vertexShader: `
      uniform float time; varying vec3 vPos; varying float vCrest;
      #include <common>
      #include <fog_pars_vertex>
      void main(){
        vec3 p = position;
        // nearly flat in the shallows where the boats sit, heaving further out
        float amp = 0.022 + smoothstep(49.0, 72.0, p.z) * 0.5;
        float a = sin(p.z * 0.52 + time * 1.9 + sin(p.x * 0.085 + time * 0.2) * 2.2);
        float b = sin(p.x * 0.23 + p.z * 0.17 + time * 1.2);
        float c = sin(p.x * 0.61 - p.z * 0.44 + time * 2.7);
        vCrest = a * 0.7 + b * 0.2 + c * 0.1;
        p.y = 0.055 + (a * 0.65 + b * 0.5 + c * 0.2) * amp;
        vPos = p;
        vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mvPosition;
        #include <fog_vertex>
      }`,
    fragmentShader: `
      uniform float time, detail; varying vec3 vPos; varying float vCrest;
      #include <common>
      #include <fog_pars_fragment>
      float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
        return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }
      // slope of the same three swells the vertex shader raises, and the small ripples riding them
      vec2 slope(vec2 p, float amp){
        float sx = sin(p.x * 0.085 + time * 0.2);
        float pa = p.y * 0.52 + time * 1.9 + sx * 2.2, pb = p.x * 0.23 + p.y * 0.17 + time * 1.2, pc = p.x * 0.61 - p.y * 0.44 + time * 2.7;
        float ca = cos(pa) * 0.65, cb = cos(pb) * 0.5, cc = cos(pc) * 0.2;
        vec2 s = vec2(ca * 2.2 * 0.085 * cos(p.x * 0.085 + time * 0.2) + cb * 0.23 + cc * 0.61, ca * 0.52 + cb * 0.17 - cc * 0.44) * amp;
        if (detail < 0.5) return s; // the cheaper tiers keep the swells and drop the ripples
        vec2 q = p * 2.3 + vec2(time * 0.35, time * 0.6), r = p * 6.1 - vec2(time * 0.8, time * 0.3);
        float e = 0.12;
        vec2 g1 = vec2(n(q + vec2(e, 0.0)) - n(q - vec2(e, 0.0)), n(q + vec2(0.0, e)) - n(q - vec2(0.0, e)));
        vec2 g2 = vec2(n(r + vec2(e, 0.0)) - n(r - vec2(e, 0.0)), n(r + vec2(0.0, e)) - n(r - vec2(0.0, e)));
        return s + g1 * 0.22 + g2 * 0.12;
      }
      void main(){
        vec3 view = normalize(cameraPosition - vPos);
        float dist = length(cameraPosition - vPos);
        float amp = 0.022 + smoothstep(49.0, 72.0, vPos.z) * 0.5;
        vec2 sl = slope(vPos.xz, amp) * (1.0 - smoothstep(60.0, 190.0, dist) * 0.7);
        vec3 normal = normalize(vec3(-sl.x * 1.6, 1.0, -sl.y * 1.6));
        float ndv = clamp(dot(view, normal), 0.0, 1.0);
        float fres = pow(1.0 - ndv, 3.0);
        vec3 refl = reflect(-view, normal);
        // sandy grey-green in the shallows, down through teal to a cold deep
        float depth = smoothstep(39.0, 78.0, vPos.z);
        vec3 shallow = vec3(0.075, 0.15, 0.145), mid = vec3(0.04, 0.09, 0.105), deep = vec3(0.014, 0.036, 0.052);
        vec3 col = mix(shallow, mix(mid, deep, smoothstep(0.35, 1.0, depth)), smoothstep(0.0, 0.5, depth));
        // light caught in the body of each swell, and the sky mirrored by its face
        col += vec3(0.02, 0.07, 0.065) * smoothstep(0.1, 0.9, vCrest) * (1.0 - depth * 0.5);
        vec3 sky = mix(vec3(0.27, 0.31, 0.35), vec3(0.1, 0.13, 0.18), clamp(refl.y * 2.6, 0.0, 1.0));
        col = mix(col, sky, fres * 0.6);
        // the low sun glinting off the ripples
        vec3 sunDir = vec3(${SUN_DIR.x.toFixed(4)}, ${SUN_DIR.y.toFixed(4)}, ${SUN_DIR.z.toFixed(4)});
        float sd = max(dot(refl, sunDir), 0.0);
        col += vec3(1.0, 0.76, 0.5) * (pow(sd, 70.0) * 1.1 + pow(sd, 10.0) * 0.07) * (0.3 + fres);
        float grain = n(vPos.xz * 1.7 + vec2(time * 0.5, time * 0.9)) * 0.6 + n(vPos.xz * 5.3 - vec2(time, 0.0)) * 0.4;
        // surf: the lip along the sand, lines of foam rolling in, and flecks on the far crests
        float edge = 38.9 + sin(vPos.x * 0.31 + time * 0.8) * 0.45 + sin(time * 1.1 + vPos.x * 0.07) * 0.65;
        if (vPos.z < edge) discard;
        float s = vPos.z - edge;
        float lip = 1.0 - smoothstep(0.1, 2.2, s);
        // the shallows give way to wet sand underfoot
        col = mix(col, vec3(0.2, 0.19, 0.16), (1.0 - smoothstep(0.0, 3.2, s)) * 0.4);
        float roll = smoothstep(0.62, 0.98, vCrest) * (1.0 - smoothstep(52.0, 80.0, vPos.z));
        float fleck = smoothstep(0.88, 1.0, vCrest) * 0.4;
        float lines = 0.0;
        for (int i = 0; i < 3; i++) {
          if (detail < 0.5 && i > 0) break;
          float f = fract(s * (0.15 + float(i) * 0.03) + time * (0.05 + float(i) * 0.012) + grain * 0.1 + float(i) * 0.37);
          lines += pow(f, 7.0) * (1.0 - smoothstep(5.0, 36.0 + float(i) * 6.0, s));
        }
        float lace = smoothstep(0.38, 0.72, n(vPos.xz * 3.1 + vec2(time * 0.2, 0.0)) * 0.6 + grain * 0.4);
        float foam = clamp((lip * 1.35 + roll + fleck) * smoothstep(0.25, 0.75, grain + lip * 0.3) + lines * 0.42 * lace, 0.0, 1.0);
        col = mix(col, vec3(0.62, 0.66, 0.67), foam);
        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        #include <fog_fragment>
      }`,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.geometry.computeBoundingSphere();
  return mesh;
}
