import * as THREE from 'three';

import { FOG_COLOR, SUN_DIR, HAZE_GLSL } from '../render/atmosphere.js';

export { FOG_COLOR, SUN_DIR };
const VORTEX_DIR = new THREE.Vector3(0.1, 0.5, -0.86).normalize();

export function createSky() {
  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: {
      time: { value: 0 }, vortex: { value: 1 },
      fogColor: { value: FOG_COLOR }, sunDir: { value: SUN_DIR }, vDir: { value: VORTEX_DIR },
    },
    vertexShader: `varying vec3 dir; void main(){ dir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
    fragmentShader: `
      uniform float time, vortex; uniform vec3 fogColor, sunDir, vDir; varying vec3 dir;
      ${HAZE_GLSL}
      float h(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
      float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f);
        return mix(mix(h(i),h(i+vec2(1,0)),f.x), mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x), f.y); }
      float fbm(vec2 p){ float v=0.0, a=0.5; for(int i=0;i<5;i++){ v+=a*n(p); p=p*2.03+17.0; a*=0.5; } return v; }
      void main(){
        vec3 d = normalize(dir);
        float y = max(d.y, 0.0);
        float sun = max(dot(d, sunDir), 0.0);
        vec3 haze = hazeColor(fogColor, d);
        vec3 horizon = mix(haze * 1.12, vec3(1.0,0.44,0.14), pow(sun,2.0)*0.8 + 0.06);
        vec3 col = mix(horizon, vec3(0.17,0.09,0.11), smoothstep(0.02,0.35,y));
        col = mix(col, vec3(0.014,0.03,0.055), smoothstep(0.28,0.9,y));
        vec2 uv = d.xz / (y + 0.18);
        float c = fbm(uv*1.3 + vec2(time*0.006, 0.0));
        float c2 = fbm(uv*3.1 - vec2(time*0.011, 3.0));
        float cloud = smoothstep(0.46, 0.78, c*0.75 + c2*0.35);
        vec3 lit = mix(vec3(0.07,0.045,0.05), vec3(1.15,0.38,0.12), smoothstep(0.75,0.35,c2) * (1.0-smoothstep(0.1,0.65,y)) );
        col = mix(col, lit, cloud * smoothstep(0.0,0.12,y) * 0.92);
        // broken shafts of light fanning out round the sun
        vec3 sx = normalize(cross(sunDir, vec3(0,1,0))), sy = cross(sx, sunDir);
        float sa = atan(dot(d, sy), dot(d, sx));
        float shafts = n(vec2(sa*7.0 + time*0.03, 1.5)) * n(vec2(sa*17.0 - time*0.05, 7.5));
        col += vec3(1.0,0.5,0.2) * shafts * pow(sun, 5.0) * 0.85;
        col += vec3(1.0,0.55,0.22) * (pow(sun,600.0)*6.0 + pow(sun,18.0)*0.45);
        // Singularity vortex
        vec3 rt = normalize(cross(vDir, vec3(0,1,0))), up = cross(rt, vDir);
        float facing = dot(d, vDir);
        if (facing > 0.0) {
          vec2 q = vec2(dot(d,rt), dot(d,up)) / facing;
          float r = length(q), a = atan(q.y, q.x);
          float swirl = a + log(r + 0.02)*3.2 - time*0.35;
          float turb = fbm(vec2(cos(swirl)*2.5, sin(swirl)*2.5) + r*9.0);
          float arms = pow(0.5 + 0.5*sin(swirl*5.0 + turb*5.0), 3.0);
          float rings = pow(0.5+0.5*sin(r*85.0 - time*2.0 + turb*7.0), 6.0);
          float fall = smoothstep(0.42, 0.06, r);
          vec3 v = vec3(1.0,0.07,0.04) * (arms*1.1 + rings*0.8) * fall * (0.35 + turb);
          v += vec3(1.0,0.12,0.07) * exp(-pow((r-0.055)*55.0, 2.0)) * 1.7;
          v += vec3(0.3,0.01,0.01) * exp(-r*6.0) * smoothstep(0.015, 0.06, r);
          col *= 1.0 - 0.85*smoothstep(0.065, 0.02, r)*vortex;
          col += v * vortex * smoothstep(0.0, 0.1, y);
        }
        col = mix(haze, col, smoothstep(-0.02, 0.09, d.y));
        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(300, 32, 20), mat);
  mesh.frustumCulled = false;
  mesh.renderOrder = -10;
  return mesh;
}
