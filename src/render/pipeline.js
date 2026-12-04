import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';

/*
 * The one full-screen pass after bloom: lens fringing, tone mapping, colour grade,
 * vignette and grain. Tone mapping happens here instead of in a pass of its own.
 */
const GradeShader = {
  uniforms: { tDiffuse: { value: null }, time: { value: 0 } },
  vertexShader: `varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,
  fragmentShader: `uniform sampler2D tDiffuse; uniform float time; varying vec2 vUv;
    void main(){
      vec2 q = vUv - 0.5;
      float edge = dot(q, q);
      // chromatic fringe that only shows towards the corners; the centre stays sharp
      vec2 ca = q * max(edge - 0.06, 0.0) * 0.016;
      vec3 hdr = texture2D(tDiffuse, vUv).rgb;
      hdr.r = texture2D(tDiffuse, vUv - ca).r;
      hdr.b = texture2D(tDiffuse, vUv + ca).b;
      gl_FragColor = vec4(hdr, 1.0);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      vec3 c = gl_FragColor.rgb;
      float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
      // split tone: teal in the shadows, amber in the highlights
      c += vec3(-0.026, 0.006, 0.030) * (1.0 - smoothstep(0.0, 0.55, l)) * smoothstep(0.0, 0.09, l);
      c *= mix(vec3(1.0), vec3(1.05, 1.0, 0.925), smoothstep(0.35, 0.95, l));
      // contrast curve with a lifted toe, so shadows deepen without crushing
      vec3 s = c * c * (3.0 - 2.0 * c);
      c = mix(c, s, 0.24);
      c += 0.014 * (1.0 - smoothstep(0.0, 0.3, c));
      l = dot(c, vec3(0.2126, 0.7152, 0.0722));
      c = mix(vec3(l), c, 1.04);
      c *= 1.0 - smoothstep(0.16, 0.7, edge * 1.35) * 0.5;
      // film grain, strongest in the mid tones
      float g = fract(sin(dot(gl_FragCoord.xy + fract(time * 7.31) * 113.0, vec2(12.9898, 78.233))) * 43758.5453) - 0.5;
      c += g * (0.034 - 0.018 * l);
      gl_FragColor.rgb = c;
    }`,
};

export class Pipeline {
  constructor(canvas) {
    const r = (this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' }));
    this.maxRatio = this.ratio = Math.min(devicePixelRatio, 1.35);
    r.setPixelRatio(this.ratio);
    r.setSize(innerWidth, innerHeight);
    r.shadowMap.enabled = true;
    r.shadowMap.type = THREE.PCFShadowMap;
    r.toneMapping = THREE.ACESFilmicToneMapping;
    r.toneMappingExposure = 1.12;
    r.outputColorSpace = THREE.SRGBColorSpace;
    this.post = true;
    this.frames = 0; this.elapsed = 0;
  }

  setup(scene, camera, viewScene, viewCamera) {
    Object.assign(this, { scene, camera, viewScene, viewCamera });
    const target = new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: 4 });
    const c = (this.composer = new EffectComposer(this.renderer, target));
    c.addPass(new RenderPass(scene, camera));
    this.viewPass = new RenderPass(viewScene, viewCamera);
    this.viewPass.clear = false;
    this.viewPass.clearDepth = true;
    c.addPass(this.viewPass);
    this.bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.4, 0.22, 1.35);
    c.addPass(this.bloom);
    this.grade = new ShaderPass(GradeShader);
    c.addPass(this.grade);
    this.resize();
  }

  resize() {
    const w = innerWidth, h = innerHeight;
    this.renderer.setPixelRatio(this.ratio);
    this.renderer.setSize(w, h);
    this.composer.setPixelRatio(this.ratio);
    this.composer.setSize(w, h);
    for (const cam of [this.camera, this.viewCamera]) { cam.aspect = w / h; cam.updateProjectionMatrix(); }
  }

  /** Steps quality down when the frame rate stays low. */
  adapt(dt) {
    this.frames++; this.elapsed += dt;
    if (this.elapsed < 4) return;
    const fps = this.frames / this.elapsed;
    this.frames = 0; this.elapsed = 0;
    if (fps >= 38) return;
    if (this.ratio > 0.8) { this.ratio = Math.max(0.8, this.ratio - 0.25); this.resize(); }
    else this.post = false;
  }

  render(time, showView) {
    if (this.post) {
      this.viewPass.enabled = showView;
      this.grade.uniforms.time.value = time % 10;
      this.composer.render();
    } else {
      const r = this.renderer;
      r.render(this.scene, this.camera);
      if (showView) { r.autoClear = false; r.clearDepth(); r.render(this.viewScene, this.viewCamera); r.autoClear = true; }
    }
  }
}
