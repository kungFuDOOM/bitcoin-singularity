import * as THREE from 'three';

/** The sea off the beach: one mesh, waves in the vertex shader, foam painted by the pixel. */
export function createSea() {
  const geo = new THREE.PlaneGeometry(340, 132, 120, 56).rotateX(-Math.PI / 2).translate(0, 0, 38.6 + 66);
  const mat = new THREE.ShaderMaterial({
    fog: true,
    uniforms: THREE.UniformsUtils.merge([THREE.UniformsLib.fog, { time: { value: 0 } }]),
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
      uniform float time; varying vec3 vPos; varying float vCrest;
      #include <common>
      #include <fog_pars_fragment>
      float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
        return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }
      void main(){
        vec3 view = normalize(cameraPosition - vPos);
        vec3 normal = normalize(cross(dFdx(vPos), dFdy(vPos)));
        if (normal.y < 0.0) normal = -normal;
        float fres = pow(1.0 - clamp(dot(view, normal), 0.0, 1.0), 3.0);
        vec3 deep = vec3(0.022, 0.05, 0.062), shallow = vec3(0.085, 0.115, 0.105), sky = vec3(0.34, 0.39, 0.45);
        vec3 col = mix(shallow, deep, smoothstep(40.0, 60.0, vPos.z));
        col = mix(col, sky, fres * 0.75);
        float grain = n(vPos.xz * 1.7 + vec2(time * 0.5, time * 0.9)) * 0.6 + n(vPos.xz * 5.3 - vec2(time, 0.0)) * 0.4;
        // surf: the lip along the sand, breakers rolling in, and flecks on the far crests
        float edge = 38.9 + sin(vPos.x * 0.31 + time * 0.8) * 0.45 + sin(time * 1.1 + vPos.x * 0.07) * 0.65;
        if (vPos.z < edge) discard;
        float lip = 1.0 - smoothstep(0.1, 2.2, vPos.z - edge);
        float roll = smoothstep(0.62, 0.98, vCrest) * (1.0 - smoothstep(52.0, 80.0, vPos.z));
        float fleck = smoothstep(0.88, 1.0, vCrest) * 0.4;
        float foam = clamp((lip * 1.35 + roll + fleck) * smoothstep(0.25, 0.75, grain + lip * 0.3), 0.0, 1.0);
        col = mix(col, vec3(0.66, 0.7, 0.72), foam);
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
