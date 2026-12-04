import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';

const GradeShader = {
  uniforms: { tDiffuse: { value: null }, time: { value: 0 } },
  vertexShader: `varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,
  fragmentShader: `uniform sampler2D tDiffuse; uniform float time; varying vec2 vUv;
    void main(){
      vec3 c = texture2D(tDiffuse, vUv).rgb;
      float l = dot(c, vec3(0.299,0.587,0.114));
      c = mix(vec3(l), c, 1.08);
      c += vec3(-0.008, 0.0, 0.012) * (1.0 - smoothstep(0.0, 0.5, l));
      c = mix(c, c*c*(3.0-2.0*c), 0.16);
      vec2 q = vUv - 0.5;
      c *= 1.0 - smoothstep(0.18, 0.72, dot(q,q)*1.35) * 0.55;
      c += (fract(sin(dot(vUv*(1.0+fract(time)), vec2(12.9898,78.233)))*43758.5453) - 0.5) * 0.028;
      gl_FragColor = vec4(c, 1.0);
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
    r.toneMappingExposure = 1.08;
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
    this.bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.42, 0.4, 1.3);
    c.addPass(this.bloom);
    c.addPass(new OutputPass());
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
