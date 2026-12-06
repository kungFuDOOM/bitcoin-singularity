import * as THREE from 'three';
import { FOG_COLOR, SUN_DIR, HAZE_GLSL } from '../../render/atmosphere.js';

/** The pale sun coming up behind the bluffs, to the north-east. */
const DAWN = new THREE.Vector3(0.42, 0.13, -0.9).normalize();

/** An overcast grey dawn: heavy cloud, with a low smear of light on the horizon. */
export function createBeachSky() {
  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: { time: { value: 0 }, fogColor: { value: FOG_COLOR }, sunDir: { value: SUN_DIR }, dawn: { value: DAWN } },
    vertexShader: `varying vec3 dir; void main(){ dir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
    fragmentShader: `
      uniform float time; uniform vec3 fogColor, dawn; varying vec3 dir;
      ${HAZE_GLSL}
      float h(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
      float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f);
        return mix(mix(h(i),h(i+vec2(1,0)),f.x), mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x), f.y); }
      float fbm(vec2 p){ float v=0.0, a=0.5; for(int i=0;i<4;i++){ v+=a*n(p); p=p*2.07+17.0; a*=0.5; } return v; }
      void main(){
        vec3 d = normalize(dir);
        float y = max(d.y, 0.0);
        float sun = max(dot(d, dawn), 0.0);
        vec3 haze = hazeColor(fogColor, d);
        vec3 col = mix(haze * 1.1, vec3(0.2, 0.235, 0.29), smoothstep(0.03, 0.5, y));
        col = mix(col, vec3(0.095, 0.115, 0.16), smoothstep(0.45, 0.95, y));
        vec2 uv = d.xz / (y + 0.2);
        float c = fbm(uv * 1.15 + vec2(time * 0.009, 0.0));
        float c2 = fbm(uv * 2.9 - vec2(time * 0.016, 4.0));
        float heavy = smoothstep(0.42, 0.72, c * 0.72 + c2 * 0.36);
        col = mix(col, vec3(0.14, 0.155, 0.185), heavy * smoothstep(0.02, 0.2, y) * 0.8);
        col += vec3(0.22, 0.23, 0.25) * smoothstep(0.55, 0.3, c) * smoothstep(0.05, 0.35, y) * 0.5;
        // the low sun, mostly hidden: a warm band under the cloud and a soft disc
        float band = exp(-pow((d.y - 0.085) * 15.0, 2.0));
        col += vec3(1.0, 0.62, 0.34) * (pow(sun, 9.0) * 0.4 * (0.4 + band) + pow(sun, 260.0) * 1.5 * (1.0 - heavy * 0.75));
        // crepuscular rays: shafts fanning out of the cloud bank from the hidden sun, thickest nearest it
        vec3 rt = normalize(cross(dawn, vec3(0.0, 1.0, 0.0))), up2 = cross(rt, dawn), tt = d - dawn * dot(d, dawn);
        float ang = atan(dot(tt, up2), dot(tt, rt));
        float rays = smoothstep(0.42, 0.86, n(vec2(ang * 5.0 + time * 0.012, 3.1)) * 0.65 + n(vec2(ang * 13.0 - time * 0.02, 7.7)) * 0.35);
        col += vec3(1.0, 0.7, 0.42) * rays * pow(sun, 2.5) * 0.3 * (1.0 - heavy * 0.45) * smoothstep(0.0, 0.1, d.y);
        col = mix(haze, col, smoothstep(-0.02, 0.08, d.y));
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
