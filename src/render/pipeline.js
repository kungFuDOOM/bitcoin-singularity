import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { IS_HANDHELD } from '../core/touch.js';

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

const TARGET_FPS = 50;
const WINDOW = 1.5; // seconds per frame-rate sample; two slow samples in a row step down
const SETTLE = 1.5; // ignored after a change, while shaders and buffers are rebuilt

/*
 * A tier is everything that costs frame time. High is the full look, Low is fixed and
 * clearly cheaper, and Auto walks from High down a ladder that changes one thing a rung:
 * pixel ratio, then shadow map, then MSAA, then bloom, and post-processing last.
 */
function makeTiers(maxRatio) {
  const floor = Math.min(0.8, maxRatio);
  const high = { ratio: maxRatio, shadow: 2048, samples: 4, bloom: true, post: true, fires: Infinity, density: 1 };
  const low = { ratio: Math.max(floor, Math.min(1, maxRatio * 0.7)), shadow: 1024, samples: 0, bloom: false, post: true, fires: 2, density: 0.6 };
  const auto = [high];
  const step = (change) => auto.push({ ...auto[auto.length - 1], ...change });
  for (let r = maxRatio; r > floor;) step({ ratio: (r = Math.max(floor, r - 0.25)) });
  step({ shadow: 1024 });
  step({ samples: 0 });
  step({ bloom: false });
  step({ post: false });
  return { auto, high: [high], low: [low] };
}

export class Pipeline {
  /** Lets the scene follow a tier change (shadows, fire lights, particles). */
  onTier = () => {};

  constructor(canvas) {
    // no antialias on the canvas: the composer has its own MSAA, and the bare path is only the last resort
    const r = (this.renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' }));
    this.maxRatio = this.ratio = Math.min(devicePixelRatio, IS_HANDHELD ? 1.25 : 1.5);
    this.tiers = makeTiers(this.maxRatio);
    this.quality = 'auto'; this.level = 0;
    r.setPixelRatio(this.ratio);
    r.setSize(innerWidth, innerHeight);
    r.shadowMap.enabled = true;
    r.shadowMap.type = THREE.PCFShadowMap;
    r.toneMapping = THREE.ACESFilmicToneMapping;
    r.toneMappingExposure = 1.12;
    r.outputColorSpace = THREE.SRGBColorSpace;
    r.info.autoReset = false; // counted per frame across every pass, for perf()
    this.post = true;
    this.frames = 0; this.elapsed = 0; this.slow = 0; this.settle = SETTLE; this.fps = null;
  }

  get tier() { return this.tiers[this.quality][this.level]; }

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

  /** 'auto', 'high' or 'low'. Auto starts again from the top. */
  setQuality(quality) {
    this.quality = Object.hasOwn(this.tiers, quality) ? quality : 'auto';
    this.level = 0;
    this.apply();
  }

  apply() {
    const t = this.tier;
    this.ratio = t.ratio;
    this.post = t.post;
    this.bloom.enabled = t.bloom;
    for (const target of [this.composer.renderTarget1, this.composer.renderTarget2]) {
      if (target.samples === t.samples) continue;
      target.samples = t.samples;
      target.dispose(); // rebuilt with the new sample count on next use
    }
    this.onTier(t);
    this.resize();
    this.frames = 0; this.elapsed = 0; this.slow = 0; this.settle = SETTLE;
  }

  resize() {
    const w = innerWidth, h = innerHeight;
    this.renderer.setPixelRatio(this.ratio);
    this.renderer.setSize(w, h);
    this.composer.setPixelRatio(this.ratio);
    this.composer.setSize(w, h);
    for (const cam of [this.camera, this.viewCamera]) { cam.aspect = w / h; cam.updateProjectionMatrix(); }
  }

  /** On Auto, steps quality down a rung when the frame rate stays low. It never climbs back by itself. */
  adapt(dt) {
    if (this.quality !== 'auto' || this.level >= this.tiers.auto.length - 1) return;
    if (this.settle > 0) { this.settle -= dt; return; }
    this.frames++; this.elapsed += dt;
    if (this.elapsed < WINDOW) return;
    this.fps = this.frames / this.elapsed;
    this.frames = 0; this.elapsed = 0;
    this.slow = this.fps < TARGET_FPS ? this.slow + 1 : 0;
    if (this.slow < 2) return;
    this.level++;
    this.apply();
  }

  /** Measurements for window.__game.perf(). */
  perf() {
    const { ratio, maxRatio, post, quality, level, fps } = this;
    const { shadow, samples, bloom } = this.tier;
    const { render, memory } = this.renderer.info;
    return { ratio, maxRatio, post, quality, level, fps, shadow, samples, bloom, render, memory };
  }

  render(time, showView) {
    this.renderer.info.reset();
    if (this.override) this.renderer.render(this.scene, this.override); // the debug overview camera
    else if (this.post) {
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
