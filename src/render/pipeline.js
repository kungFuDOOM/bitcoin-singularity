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
const HEADROOM_FPS = 57; // sustained at or above this (or 95% of a slower display), Auto climbs back
const WINDOW = 1.5; // seconds per frame-rate sample; two slow samples in a row step down
const SETTLE = 1.5; // ignored after a change, while shaders and buffers are rebuilt
const STALL = 0.5; // a frame this long is a stall (hidden tab, rebuild), not the frame rate
const CLIMB_AFTER = 8; // seconds of headroom before a step up
const PROBATION = 15; // a step back down this soon after a step up bans that rung
const MAX_CLIMBS = 3; // per session
const SAMPLES = 512; // frame times kept per sample window, for the median
const JUMP = 3; // metres the camera can't cover in a frame: a teleport, so shadows are redrawn at once
const SOFTWARE = /swiftshader|llvmpipe|software|microsoft basic/i;

/*
 * A tier is everything that costs frame time. High is the full look, Low is fixed and
 * clearly cheaper, and Auto moves along a ladder that changes one thing a rung, the
 * least visible first: shadow rate, bloom resolution, pixel ratio down to 1, MSAA,
 * shadow map, bloom, pixel ratio down to the floor, and post-processing last.
 * No Auto rung changes light counts or which lights cast, so none of them recompiles
 * the scene's shaders, except the last: drawing straight to the screen needs its own.
 */
function makeTiers(maxRatio) {
  const floor = Math.min(0.8, maxRatio), middle = Math.min(1, maxRatio);
  const high = { ratio: maxRatio, shadow: 2048, shadowEvery: 1, samples: 4, bloom: true, bloomScale: 1, post: true, fires: Infinity, density: 1, aniso: 8 };
  const low = { ...high, ratio: Math.max(floor, Math.min(1, maxRatio * 0.7)), shadow: 1024, shadowEvery: 2, samples: 0, bloom: false, fires: 2, density: 0.6, aniso: 1 };
  const auto = [high];
  const step = (change) => auto.push({ ...auto[auto.length - 1], ...change });
  step({ shadowEvery: 2 });
  step({ bloomScale: 0.5 });
  for (let r = maxRatio; r > middle;) step({ ratio: (r = Math.max(middle, r - 0.25)) });
  step({ samples: 2 });
  step({ samples: 0 });
  step({ shadow: 1024 });
  step({ bloom: false });
  if (middle > floor) step({ ratio: floor });
  step({ post: false });
  // wreckage and battle effects (`fx`: share of the full amount) thin out as Auto steps down
  const share = [1, 0.85, 0.75, 0.65, 0.55, 0.45, 0.34];
  auto.forEach((t, i) => { t.fx = share[Math.min(i, share.length - 1)]; });
  high.fx = 1; low.fx = 0.34;
  return { auto, high: [high], low: [low] };
}

/**
 * The rung Auto starts on. Browsers may hide or randomise what is read here, so anything
 * missing counts as a good desktop, and a pessimistic guess is made up by the climb back.
 */
function guessStart(renderer, ladder) {
  const rung = (test) => Math.max(0, ladder.findIndex(test));
  let level = IS_HANDHELD ? rung((t) => t.ratio <= 1 && t.shadowEvery > 1) : 0;
  try {
    const { hardwareConcurrency: cores, deviceMemory: memory } = navigator;
    if (cores <= 4 || memory <= 4) level = Math.max(level, 1);
  } catch { /* unknown */ }
  try {
    const gl = renderer.getContext();
    const info = gl.getExtension('WEBGL_debug_renderer_info');
    if (SOFTWARE.test(String(gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER)))) level = rung((t) => !t.bloom);
  } catch { /* unknown */ }
  return level;
}

export class Pipeline {
  /** Lets the scene follow a tier change (shadows, fire lights, particles). */
  onTier = () => {};

  /** With `guess` false, Auto starts on its top rung whatever the device. */
  constructor(canvas, { guess = true } = {}) {
    // no antialias on the canvas: the composer has its own MSAA, and the bare path is only the last resort
    const r = (this.renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' }));
    this.maxRatio = this.ratio = Math.min(devicePixelRatio, IS_HANDHELD ? 1.25 : 1.5);
    this.tiers = makeTiers(this.maxRatio);
    this.quality = 'auto'; this.level = 0;
    r.setPixelRatio(this.ratio);
    r.setSize(innerWidth, innerHeight);
    r.shadowMap.enabled = true;
    r.shadowMap.type = THREE.PCFShadowMap;
    r.shadowMap.autoUpdate = false; // render() decides which frames redraw it
    r.toneMapping = THREE.ACESFilmicToneMapping;
    r.toneMappingExposure = 1.12;
    r.outputColorSpace = THREE.SRGBColorSpace;
    r.info.autoReset = false; // counted per frame across every pass, for perf()
    this.post = true;
    this.shadowDirty = true; this.shadowAge = 0;
    this.eye = new THREE.Vector3(); // where the camera was at the last frame drawn
    /** Where Auto starts on this device. */
    this.startLevel = guess ? guessStart(r, this.tiers.auto) : 0;
    // what Auto remembers for the session
    this.climbs = 0; this.banned = new Set(); this.probation = false; this.sinceClimb = 0;
    this.forced = false; this.refresh = null; this.fps = null;
    this.deltas = new Float32Array(SAMPLES);
    this.restart(SETTLE);
    canvas.addEventListener('webglcontextrestored', () => this.invalidateShadows());
    document.addEventListener('visibilitychange', () => this.restart(SETTLE));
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
    // the composer sizes bloom with the frame; some tiers run it smaller than that
    this.bloomScale = 1;
    const sizeBloom = this.bloom.setSize.bind(this.bloom);
    this.bloom.setSize = (w, h) => {
      const k = this.bloomScale;
      if (k === 1) sizeBloom(w, h);
      else sizeBloom(Math.max(1, Math.round(w * k)), Math.max(1, Math.round(h * k)));
    };
    c.addPass(this.bloom);
    this.grade = new ShaderPass(GradeShader);
    this.grade.needsSwap = false; // it is last and draws to the screen, so one buffer serves every frame
    c.addPass(this.grade);
    this.resize();
  }

  /** 'auto', 'high' or 'low'. Auto starts again from this device's starting rung. */
  setQuality(quality) {
    this.quality = Object.hasOwn(this.tiers, quality) ? quality : 'auto';
    this.level = this.quality === 'auto' ? this.startLevel : 0;
    this.forced = false; this.probation = false;
    this.apply();
  }

  /** For measurements, on Auto only: holds rung `n` until the quality is set again. */
  setLevel(n) {
    if (this.quality !== 'auto') return false;
    this.level = Math.max(0, Math.min(this.tiers.auto.length - 1, n | 0));
    this.forced = true; this.probation = false;
    this.apply();
    return true;
  }

  apply() {
    const t = this.tier;
    this.ratio = t.ratio;
    this.post = t.post;
    this.bloom.enabled = t.bloom;
    this.bloomScale = t.bloomScale;
    for (const target of [this.composer.renderTarget1, this.composer.renderTarget2]) {
      if (target.samples === t.samples) continue;
      target.samples = t.samples;
      target.dispose(); // rebuilt with the new sample count on next use
    }
    this.onTier(t);
    this.resize();
    this.invalidateShadows();
    this.restart(SETTLE);
  }

  resize() {
    const w = innerWidth, h = innerHeight;
    this.renderer.setPixelRatio(this.ratio);
    this.renderer.setSize(w, h);
    this.composer.setPixelRatio(this.ratio);
    this.composer.setSize(w, h);
    for (const cam of [this.camera, this.viewCamera]) { cam.aspect = w / h; cam.updateProjectionMatrix(); }
  }

  /** Redraws the shadow map on the next frame, whatever the tier's rate. */
  invalidateShadows() { this.shadowDirty = true; }

  /** Starts the frame-rate sampling afresh, ignoring the next `settle` seconds. */
  restart(settle) {
    this.frames = 0; this.elapsed = 0; this.slow = 0; this.headroom = 0;
    this.settle = settle;
  }

  /** Play is starting or resuming: its first moments say nothing about the frame rate. */
  hold() { this.restart(Math.max(this.settle, SETTLE)); }

  /** On Auto, steps down a rung when the frame rate stays low, and back up when there is room to spare. */
  adapt(dt) {
    if (this.quality !== 'auto' || this.forced) return;
    if (dt >= STALL) { this.restart(Math.max(this.settle, 0.5)); return; }
    if (this.settle > 0) { this.settle -= dt; return; }
    this.sinceClimb += dt;
    if (this.frames < SAMPLES) this.deltas[this.frames] = dt;
    this.frames++; this.elapsed += dt;
    if (this.elapsed < WINDOW) return;
    const span = this.elapsed, count = Math.min(this.frames, SAMPLES);
    const median = this.deltas.subarray(0, count).sort()[count >> 1];
    this.fps = this.frames / span;
    this.frames = 0; this.elapsed = 0;
    // the fastest typical rate seen is taken for the display's refresh rate
    if (1 / median > TARGET_FPS - 1) this.refresh = Math.max(this.refresh || 0, 1 / median);
    const refresh = this.refresh || 60;
    if (this.fps < Math.min(TARGET_FPS, refresh * 0.9)) {
      this.headroom = 0;
      if (++this.slow >= 2 && this.level < this.tiers.auto.length - 1) this.stepDown();
      return;
    }
    this.slow = 0;
    this.headroom = this.fps >= Math.min(HEADROOM_FPS, refresh * 0.95) ? this.headroom + span : 0;
    if (this.headroom >= CLIMB_AFTER && this.level > 0 && this.climbs < MAX_CLIMBS && !this.banned.has(this.level - 1)) this.stepUp();
  }

  stepDown() {
    if (this.probation && this.sinceClimb < PROBATION) this.banned.add(this.level); // couldn't hold the rung it climbed to
    this.probation = false;
    this.level++;
    this.apply();
  }

  stepUp() {
    this.level--;
    this.climbs++;
    this.probation = true; this.sinceClimb = 0;
    this.apply();
  }

  /** Measurements for window.__game.perf(). */
  perf() {
    const { ratio, maxRatio, post, quality, level, fps } = this;
    const { shadow, shadowEvery, samples, bloom, bloomScale } = this.tier;
    const { render, memory } = this.renderer.info;
    const auto = {
      levels: this.tiers.auto.length, startLevel: this.startLevel, climbs: this.climbs, maxClimbs: MAX_CLIMBS,
      banned: [...this.banned], probation: this.probation && this.sinceClimb < PROBATION,
      headroom: this.headroom, refresh: this.refresh, forced: this.forced,
    };
    return { ratio, maxRatio, post, quality, level, fps, shadow, shadowEvery, samples, bloom, bloomScale, auto, render, memory };
  }

  render(time, showView) {
    this.renderer.info.reset();
    this.scheduleShadows();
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

  /** Every frame on High; on cheaper tiers every few, and always straight after a jump or a change. */
  scheduleShadows() {
    const jumped = this.eye.distanceToSquared(this.camera.position) > JUMP * JUMP;
    this.eye.copy(this.camera.position);
    this.shadowAge++;
    if (!this.shadowDirty && !jumped && this.shadowAge < this.tier.shadowEvery) return;
    // a skipped frame keeps the last map and the matrix it was drawn with, so the two stay matched
    this.renderer.shadowMap.needsUpdate = true;
    this.shadowDirty = false; this.shadowAge = 0;
  }
}
