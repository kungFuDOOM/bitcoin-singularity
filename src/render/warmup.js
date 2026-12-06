import * as THREE from 'three';
import { createRobot } from '../entities/robotModel.js';
import { TYPES } from '../entities/enemy.js';
import { createQubit, Afterimage } from '../entities/quantum.js';

/**
 * Builds shaders while the loading screen is still up, so they don't compile in the middle
 * of a fight: first the colour programs, then one frame with everything on show, which also
 * builds the shadow and post programs and uploads geometry and textures. Never throws, and
 * skips the frame if the driver is still compiling after `timeout` ms, leaving the rest to
 * compile as it is first drawn.
 */
export async function warmUp({ pipeline, game, fx, actorShadows, timeout = 4000 }) {
  const { renderer, scene, camera, viewScene, viewCamera } = pipeline;
  let extras = null, timer;
  try {
    extras = standIns(game);
    scene.add(extras);
    // programs differ between drawing into the composer and straight to the screen
    renderer.setRenderTarget(pipeline.post ? pipeline.composer.readBuffer : null);
    const compile = (s, c) => (renderer.compileAsync ? renderer.compileAsync(s, c) : renderer.compile(s, c));
    const jobs = [compile(scene, camera), compile(viewScene, viewCamera)];
    renderer.setRenderTarget(null);
    const ready = await Promise.race([
      Promise.all(jobs).then(() => true),
      new Promise((ok) => { timer = setTimeout(ok, timeout, false); }),
    ]);
    if (ready) drawEverything(pipeline, fx, actorShadows);
  } catch (err) {
    console.warn('Shader warm-up skipped:', err);
  } finally {
    clearTimeout(timer);
    renderer.setRenderTarget(null);
    // the stand-ins' materials are deliberately not disposed: that would free their programs
    if (extras) scene.remove(extras);
    pipeline.invalidateShadows();
  }
}

/** One of each thing that only joins the scene during a fight. */
function standIns(game) {
  const M = game.M, group = new THREE.Group();
  const robots = Object.keys(TYPES).map((type) => createRobot(M, type).root);
  const beam = new THREE.Mesh(game.beamGeo, game.beamMat);
  beam.add(new THREE.Mesh(game.beamShellGeo, game.beamShellMat));
  const crate = new THREE.Mesh(game.pickupGeo, game.pickupMat);
  crate.add(game.crateTag.create());
  group.add(...robots, new THREE.Mesh(game.boltGeo, game.boltMat), beam, crate, createQubit(M.glowTex).root);
  new Afterimage(group, robots[0]);
  return group;
}

const shown = (o) => { for (; o; o = o.parent) if (!o.visible) return false; return true; };

/** Draws one frame with every hidden pool visible and nothing culled, then puts it all back. */
function drawEverything(pipeline, fx, actorShadows) {
  const saved = [];
  for (const root of [pipeline.scene, pipeline.viewScene]) {
    root.traverse((o) => saved.push([o, o.visible, o.frustumCulled]));
  }
  // a light that is off, itself or through a parent, stays off: a different number of lights would mean different programs
  const dark = saved.filter(([o]) => o.isLight && !shown(o));
  // empty instanced pools need one (zero-sized) instance to be drawn at all
  const pools = [fx.smoke, fx.flame, fx.glow, fx.code].map((p) => p.mesh.geometry);
  const counts = pools.map((g) => g.instanceCount), shadows = actorShadows.mesh.count, bloom = pipeline.bloom.enabled;
  const wreckage = fx.gibs?.meshes ?? [], pieces = wreckage.map((m) => m.count);
  try {
    for (const [o] of saved) { o.visible = true; o.frustumCulled = false; }
    for (const [light] of dark) light.visible = false;
    for (const g of pools) g.instanceCount = 1;
    actorShadows.mesh.count = 1;
    for (const m of wreckage) m.count = 1;
    pipeline.bloom.enabled = true; // a rung without bloom may climb back to it
    pipeline.invalidateShadows();
    pipeline.render(0, true);
  } finally {
    pools.forEach((g, i) => { g.instanceCount = counts[i]; });
    actorShadows.mesh.count = shadows;
    wreckage.forEach((m, i) => { m.count = pieces[i]; });
    pipeline.bloom.enabled = bloom;
    for (const [o, visible, culled] of saved) { o.visible = visible; o.frustumCulled = culled; }
  }
}
