import * as THREE from 'three';
import './ui/style.css';
import { Pipeline } from './render/pipeline.js';
import { warmUp } from './render/warmup.js';
import { makeMaterials, filterTexture, setAnisotropy } from './render/textures.js';
import { FX } from './render/fx.js';
import { Viewmodel } from './render/viewmodel.js';
import { RANGES } from './world/world.js';
import { MAPS, MAP_IDS, isMap, savedMap, saveMap } from './world/maps.js';
import { Gibs } from './entities/gibs.js';
import { setLimbLoss } from './entities/coinModel.js';
import { createSky } from './world/sky.js';
import { ActorShadows } from './world/atmosFx.js';
import { makeCharacterMaterials } from './entities/materials.js';
import { Input, idleCommand } from './core/input.js';
import { TouchControls, IS_HANDHELD } from './core/touch.js';
import { Gamepads, PAD } from './core/gamepad.js';
import { settings } from './core/settings.js';
import { clamp } from './core/utils.js';
import { applyScheme, notice } from './ui/prompts.js';
import { Audio } from './core/audio.js';
import { Music } from './core/music.js';
import { HUD } from './ui/hud.js';
import { Game } from './game/game.js';
import { setupDebug } from './game/debug.js';
import { takePhantomReturn, phantomWaiting } from './profile/phantomReturn.js';
import { RESUME_KEY } from './profile/staleBuild.js';
import { createStats, syncStats } from './profile/stats.js';
import { mountCoinCa } from './ui/coinCa.js';
import { getWallet } from './profile/wallet.js';

const $ = (id) => document.getElementById(id);
const params = new URLSearchParams(location.search);
const phantomReturn = takePhantomReturn(); // public/phantom-return.js already cleaned the address bar

async function loadAssets() {
  const loader = new THREE.TextureLoader();
  const load = async (file, srgb = true) => {
    const t = await loader.loadAsync(`${import.meta.env.BASE_URL}assets/${file}`);
    if (srgb) t.colorSpace = THREE.SRGBColorSpace;
    return filterTexture(t);
  };
  const [coinFace, robotFace, robotGlow] = await Promise.all([load('coin_face.jpg'), load('robot_face.png'), load('robot_glow.jpg')]);
  return { coinFace, robotFace, robotGlow };
}

async function boot() {
  const canvas = $('game');
  // the test and screenshot presets always open Auto on its top rung
  const pipeline = new Pipeline(canvas, { guess: !params.has('shot') && !params.has('autostart') });
  const assets = await loadAssets();

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(76, innerWidth / innerHeight, 0.08, 600);
  const mats = makeMaterials();

  // environment reflections come from the same dusk sky
  const pmrem = new THREE.PMREMGenerator(pipeline.renderer);
  const envScene = new THREE.Scene();
  envScene.add(createSky());
  const envMap = pmrem.fromScene(envScene, 0.02, 0.1, 500).texture;
  scene.environment = envMap;
  /** The map being played: ?map= for tests, otherwise the one last picked. */
  let map = MAPS[isMap(params.get('map')) ? params.get('map') : savedMap()];
  scene.environmentIntensity = map.envIntensity;

  // metals get extra soft boxes so chrome stays readable against the dusk
  for (const [color, x, y, z, w, h] of [[0x9fb6e8, 60, 45, 60, 55, 30], [0xffb070, -80, 25, 30, 25, 50], [0xdfe6ff, 0, 90, 20, 60, 25], [0xff3a22, -10, 30, -90, 30, 30]]) {
    const panel = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(2.4), side: THREE.DoubleSide }));
    panel.position.set(x, y, z);
    panel.lookAt(0, 0, 0);
    envScene.add(panel);
  }
  const metalEnv = pmrem.fromScene(envScene, 0.02, 0.1, 500).texture;

  const fx = new FX(scene, map.fires);
  const M = makeCharacterMaterials(assets, mats, metalEnv);
  M.glowTex = fx.glowTex;
  let world = new map.World(scene, mats, M);
  fx.setMap(map.fires, map.haze, world.fxLook);
  fx.gibs = new Gibs(scene, M, fx);
  fx.gibs.collision = world.collision;
  /** What outlives a map: everything else a world uploaded is freed when it is swapped out. */
  const keep = {
    materials: new Set([...Object.values(mats), ...Object.values(M)].filter((v) => v?.isMaterial)),
    textures: [fx.glowTex, envMap, metalEnv, ...Object.values(mats.textures).flatMap((s) => [s.map, s.bumpMap])],
  };
  const viewmodel = new Viewmodel(M, envMap);
  pipeline.setup(scene, camera, viewmodel.scene, viewmodel.camera);
  const applyTier = (tier) => {
    world.setShadowSize(tier.shadow);
    world.setFireLights(tier.fires);
    world.motes.pixelRatio = tier.ratio;
    setAnisotropy(tier.aniso);
    fx.density = tier.density;
    // LOW, and AUTO once it has had to give up bloom, draw less of the far map
    const lean = tier.density < 1 || !tier.bloom;
    world.ranges = lean ? RANGES.lean : RANGES.full;
    coreDetail = !lean;
    game?.core.beacon.setDetail(coreDetail);
    fx.gibs.scale = tier.fx;
    fx.gibs.violent = !!map.violent;
    world.setFxLevel(tier.fx);
  };
  pipeline.onTier = applyTier;
  let game, input; // assigned below; the touch layer can call back before then
  let coreDetail = true;
  pipeline.setQuality(settings.graphics);
  const actorShadows = new ActorShadows(scene);
  const audio = new Audio();
  const music = new Music(null, null, { maxVoices: IS_HANDHELD ? 88 : 112 });
  music.prepare(); // instruments are synthesised in the background, ready for the first gesture
  audio.onReady = (ctx, input) => music.attach(ctx, input);
  audio.onEffect = (name, amount) => { if (name === 'glitch') music.glitch(); else music.duck(amount); };
  const hud = new HUD();
  const pad = new Gamepads();
  let scheme = '';
  const refreshScheme = () => {
    const next = pad.connected ? 'pad' : touch.active ? 'touch' : 'kb';
    if (next !== scheme) applyScheme((scheme = next), hud);
  };
  const toggleMute = () => {
    audio.unlock();
    audio.toggleMute();
    music.setMuted(audio.muted);
    touch.root.querySelector('.mute').classList.toggle('off', audio.muted);
    notice(audio.muted ? 'SOUND OFF' : 'SOUND ON');
  };
  const touch = new TouchControls({
    force: params.get('touch') === '1',
    onFirstTouch: (handheld) => {
      audio.unlock();
      const el = document.documentElement;
      // phones go fullscreen landscape where the browser allows it
      if (handheld && el.requestFullscreen && !document.fullscreenElement) el.requestFullscreen().then(() => screen.orientation?.lock?.('landscape').catch(() => {})).catch(() => {});
    },
    onPause: () => { if (game.state === 'playing') pause(); else if (game.state === 'paused') play(); },
    onMute: toggleMute,
    onActive: () => { if (game) { refreshScheme(); if (input.locked) document.exitPointerLock(); } },
  });
  input = new Input(canvas, { touch, pad });
  game = new Game({ scene, camera, world, map, fx, audio, music, hud, viewmodel, materials: M });
  // camera jolts are gentler on a phone, and gentler still for anyone who asks for less motion
  game.player.quakeScale = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0.3 : IS_HANDHELD || params.get('touch') === '1' ? 0.45 : 1;
  game.core.beacon.setDetail(coreDetail);
  game.invalidateShadows = () => pipeline.invalidateShadows();
  game.rumble = (strong, weak, ms) => { if (input.lastDevice === 'pad') pad.rumble(strong, weak, ms); };
  // behind the loading screen, before anything can start a match
  await warmUp({ pipeline, game, fx, actorShadows });
  pipeline.resize(); // the window may have changed while shaders compiled

  const stats = createStats(game);
  game.onReset = () => stats.end();
  addEventListener('pagehide', () => stats.end({ unloading: true }));
  let hadLock = false, endedAt = 0;
  /** The profile screen (src/profile/), loaded when first opened. */
  let profile = null, profileLoading = null;
  /** The online session (src/net/), loaded only when online play is first opened. */
  let online = null, onlineLoading = null;
  const show = (id) => {
    for (const s of ['title', 'pause', 'end']) $(s).classList.toggle('hidden', s !== id);
    $('hud').classList.toggle('hidden', game.state === 'title' || game.state === 'won' || game.state === 'lost');
  };
  const setState = (state) => {
    game.state = state;
    input.enabled = state === 'playing';
    input.reset();
    touch.setMode(state === 'playing' ? 'play' : state === 'paused' ? 'paused' : 'hidden');
    audio.hold(state === 'paused');
    music.pause(state === 'paused');
    show(state === 'title' ? 'title' : state === 'paused' ? 'pause' : state === 'playing' ? null : 'end');
    pipeline.invalidateShadows();
    if (state === 'playing') pipeline.hold();
  };
  const play = (lock = true) => { audio.unlock(); setState('playing'); if (lock) input.lock(); };
  const deploy = (lock = true) => {
    if (online?.isGuest) { audio.unlock(); notice('WAITING FOR HOST'); return; }
    game.reset();
    if (!params.has('shot')) stats.begin('solo'); // 'coop' by itself if friends are in
    music.setIntensity(1, { calm: true }); // the countdown to first contact builds from here
    play(lock);
  };
  function pause() { if (game.state !== 'playing') return; setState('paused'); if (input.locked) document.exitPointerLock(); }

  game.onEnd = (won) => {
    stats.end();
    setState(won ? 'won' : 'lost');
    endedAt = performance.now();
    if (input.locked) document.exitPointerLock();
    if (won) audio.play('win');
    $('end').classList.toggle('lost', !won);
    const cracked = game.phase === 'cracked';
    $('end-title').textContent = won ? 'DECRYPTION STOPPED\u00a0— BITCOIN IS SAFE' : cracked ? 'BITCOIN CRACKED' : 'YOU GOT REKT';
    $('end-sub').textContent = won ? 'The quantum core is scrap. Humanity keeps its keys.'
      : cracked ? 'The Singularity finished decrypting. Drop machines faster to hold it back.'
        : 'The machines overran your position, and the decryption rolls on.';
    $('end-decrypt').textContent = `${Math.floor(game.decrypt)}%`;
    $('end-kills').textContent = game.kills;
    $('end-heads').textContent = game.headshots;
    $('end-score').textContent = game.score.toLocaleString('en-US');
    $('end-wave').textContent = game.wave > game.waveCount ? 'CORE' : `${game.wave} / ${game.waveCount}`;
  };

  const slider = $('sens');
  const showSensitivity = () => { slider.value = settings.sensitivity; $('sens-value').textContent = `${settings.sensitivity.toFixed(2)}×`; };
  slider.addEventListener('input', () => { settings.setSensitivity(parseFloat(slider.value)); showSensitivity(); });
  $('options').addEventListener('click', (e) => e.stopPropagation());
  showSensitivity();

  const graphicsButtons = [...$('graphics').querySelectorAll('button')];
  const showGraphics = () => { for (const b of graphicsButtons) b.setAttribute('aria-pressed', String(b.dataset.graphics === settings.graphics)); };
  $('graphics').addEventListener('click', (e) => {
    e.stopPropagation(); // a click elsewhere on the pause screen resumes
    const button = e.target.closest('button');
    if (!button) return;
    button.blur();
    if (button.dataset.graphics === settings.graphics) return;
    settings.setGraphics(button.dataset.graphics);
    pipeline.setQuality(settings.graphics);
    showGraphics();
  });
  showGraphics();

  let drawn = false; // whether the scene behind the title art has been drawn
  const mapButtons = [...$('map-pick').querySelectorAll('button')];
  const showMap = () => { for (const b of mapButtons) b.setAttribute('aria-pressed', String(b.dataset.map === map.id)); };
  /** Throws the current world away and builds another. A match in progress is abandoned. */
  const switchMap = (id) => {
    if (!isMap(id) || id === map.id) return;
    game.clearMachines();
    world.dispose(keep);
    map = MAPS[id];
    scene.environmentIntensity = map.envIntensity;
    world = new map.World(scene, mats, M);
    fx.setMap(map.fires, map.haze, world.fxLook);
    fx.gibs.collision = world.collision;
    game.setMap(world, map);
    applyTier(pipeline.tier);
    pipeline.invalidateShadows();
    drawn = false;
    showMap();
    warmUp({ pipeline, game, fx, actorShadows });
  };
  /** A map chosen on this screen (title picker or host lobby), and remembered. */
  const pickMap = (id) => {
    if (online?.isGuest) { notice('THE HOST PICKS THE MAP'); return; }
    if (game.state !== 'title' || !isMap(id)) return;
    saveMap(id);
    switchMap(id);
  };
  const picker = $('map-pick');
  picker.addEventListener('click', (e) => {
    e.stopPropagation(); // a click elsewhere on the title screen deploys
    const button = e.target.closest('button');
    if (!button) return;
    button.blur();
    audio.unlock();
    pickMap(button.dataset.map);
  });
  picker.addEventListener('keydown', (e) => { if (e.code === 'Enter' || e.code === 'Space') e.stopPropagation(); });
  showMap();

  $('title').addEventListener('click', () => deploy());
  // using the legal links must not deploy, and the game-wide menu and selection blocks don't apply to them
  const legal = $('title').querySelector('.legal');
  for (const type of ['click', 'contextmenu', 'selectstart']) legal.addEventListener(type, (e) => e.stopPropagation());
  legal.addEventListener('keydown', (e) => { if (e.code === 'Enter') e.stopPropagation(); });
  mountCoinCa(legal);
  $('pause').addEventListener('click', () => play());
  $('restart').addEventListener('click', () => deploy());
  const toTitle = () => { game.reset(); music.setIntensity(0); setState('title'); };
  $('end-menu').addEventListener('click', (e) => { e.stopPropagation(); e.currentTarget.blur(); toTitle(); });
  $('quit').addEventListener('click', (e) => { e.stopPropagation(); if (online?.isGuest) online.leave('You left the online game.'); else toTitle(); });
  const loadOnline = () => (onlineLoading ||= import('./net/session.js').then((m) => (online = m.createSession({
    game, input, pad, touch, audio, music, hud, stats, setState, play, toTitle, openProfile, tick: (dt) => tick(dt),
    switchMap, pickMap,
    refreshPrompts: () => applyScheme(scheme, hud),
  }))).catch((err) => { onlineLoading = null; notice('COULD NOT LOAD ONLINE PLAY'); throw err; }));
  const openOnline = () => { audio.unlock(); loadOnline().then((s) => s.open()).catch(console.error); };
  $('online').addEventListener('click', (e) => { e.stopPropagation(); e.currentTarget.blur(); openOnline(); });
  const loadProfile = () => (profileLoading ||= import('./profile/screen.js').then((m) => (profile = m.createProfileScreen({
    inRoom: () => !!online?.info.role,
    onTitle: () => game.state === 'title',
    playing: () => game.state === 'playing',
    onChange: () => { paintProfileButton(); online?.profileChanged(); },
  }))).catch((err) => { profileLoading = null; notice('COULD NOT LOAD THE PROFILE'); throw err; }));
  function openProfile() { audio.unlock(); loadProfile().then((s) => { if (game.state !== 'playing') s.open(); }).catch(console.error); }
  /** Signed out, the title button says how to get a profile. */
  function paintProfileButton() {
    const button = $('profile-btn'), signedOut = !getWallet();
    button.classList.toggle('signed-out', signedOut);
    button.querySelector('.pf-main').textContent = signedOut ? 'SIGN IN WITH PHANTOM' : 'PROFILE';
    button.querySelector('.pf-sub').hidden = !signedOut;
  }
  paintProfileButton();
  $('profile-btn').addEventListener('click', (e) => { e.stopPropagation(); e.currentTarget.blur(); openProfile(); });
  canvas.addEventListener('mousedown', () => { audio.unlock(); if (game.state === 'playing' && !input.locked) input.lock(); });
  document.addEventListener('pointerlockchange', () => {
    if (input.locked) hadLock = true;
    else if (hadLock) { hadLock = false; if (!touch.active) pause(); }
  });
  addEventListener('keydown', (e) => {
    if (e.code === 'KeyM' && !e.repeat) toggleMute();
    if ((e.code === 'Escape' || e.code === 'KeyP') && !e.repeat) {
      if (game.state === 'playing') pause();
      else if (game.state === 'paused' && e.code === 'KeyP') play();
    }
    if (online?.panelOpen || profile?.isOpen) return;
    if (e.code === 'Enter' && game.state === 'title') deploy();
    if (e.code === 'KeyO' && !e.repeat && game.state === 'title') { e.preventDefault(); openOnline(); }
    if (e.code === 'KeyP' && !e.repeat && game.state === 'title') { e.preventDefault(); openProfile(); }
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      if (hadLock || touch.active || pad.connected) pause();
      audio.suspend();
    } else audio.resume();
  });
  // the first gesture of any kind starts the audio, and later ones recover it if the browser stopped it
  for (const type of ['pointerdown', 'pointerup', 'touchend', 'keydown', 'click']) addEventListener(type, () => audio.unlock(), true);
  // turning the phone upright covers the screen, so hold the fight
  matchMedia('(orientation: portrait)').addEventListener('change', (e) => { if (e.matches && touch.active && !document.body.classList.contains('rotate-ok')) pause(); });
  addEventListener('resize', () => pipeline.resize());

  pad.onConnection = (on) => {
    refreshScheme();
    notice(on ? 'Controller connected' : 'Controller disconnected');
    if (!on) pause();
  };

  /** Controller buttons that drive menus. */
  const padMenus = () => {
    if (!pad.pressed.size) return;
    const hit = (b) => pad.pressed.has(b);
    audio.unlock(true);
    const state = game.state;
    if (hit(PAD.VIEW)) toggleMute();
    if (profile?.isOpen) profile.padMenu(pad.pressed);
    else if (online?.panelOpen) online.padMenu(pad.pressed);
    else if (state === 'title' && hit(PAD.X)) openProfile();
    else if (state === 'title' && hit(PAD.Y)) openOnline();
    else if (state === 'title') {
      if (hit(PAD.A) || hit(PAD.MENU)) deploy(false);
      else if (hit(PAD.LEFT) || hit(PAD.RIGHT)) pickMap(MAP_IDS[(MAP_IDS.indexOf(map.id) + (hit(PAD.RIGHT) ? 1 : MAP_IDS.length - 1)) % MAP_IDS.length]);
    }
    else if (state === 'playing') { if (hit(PAD.MENU)) pause(); }
    else if (state === 'paused') {
      if (hit(PAD.A) || hit(PAD.MENU)) play(false);
      const step = (hit(PAD.RIGHT) ? 1 : 0) - (hit(PAD.LEFT) ? 1 : 0);
      if (step) { settings.setSensitivity(settings.sensitivity + step * 0.1); showSensitivity(); }
    } else if (hit(PAD.A) && performance.now() - endedAt > 700) deploy(false);
  };

  const idle = idleCommand();
  const listener = { x: 0, z: 0, yaw: 0 }; // reused every tick, so the loop makes less garbage
  let time = 0;
  /** One step of input and simulation, independent of rendering. */
  const tick = (dt, adapt = 0) => {
    pad.poll(dt);
    padMenus();
    const state = game.state;
    // online, the menu never stops the fight
    const running = !!online?.live;
    if (state !== 'paused' || running) {
      time += dt;
      if (state === 'playing' || (state === 'paused' && running)) {
        const cmd = state === 'playing' ? input.command(dt) : idle;
        if (online?.isGuest) online.play(dt, cmd);
        else game.update(dt, game.player.alive ? cmd : idle);
        touch.paint(game.player.sprinting || game.player.sprintLock);
        hud.update(game, dt);
        if (adapt) pipeline.adapt(adapt);
      } else if (state === 'title') {
        // slow cinematic drift behind the key art
        camera.position.set(Math.sin(time * 0.07) * 6, 3.2, 31);
        camera.lookAt(0, 4, 0);
        for (const t of game.teammates) t.model.root.position.copy(t.pos);
      }
      world.ambient(dt, camera, fx, audio, game, state !== 'title');
      // on the beach a downed AI squadmate has lost a limb until they are back up
      for (const t of game.teammates) setLimbLoss(t.model, M, t.def, !!map.wounded && !t.alive && !t.human);
      world.update(time, camera);
      world.quantum.setRecovered(game.decrypt);
      game.core.update(dt, time, fx, camera.position);
      actorShadows.update(game.teammates, game.enemies, world.collision);
      fx.update(dt, camera.position);
      const p = game.player;
      listener.x = p.pos.x; listener.z = p.pos.z; listener.yaw = p.yaw;
      audio.update(dt, listener, game.core.pos, game.core.alive);
    }
    online?.afterTick(dt);
    input.endFrame();
  };

  const debug = setupDebug(game, { deploy, params, input, tick, music, pipeline, switchMap, online: () => online });

  const clock = new THREE.Timer();
  const frame = (stamp) => {
    clock.update(stamp);
    const raw = clock.getDelta();
    tick(clamp(raw, 0, 0.05), params.has('shot') ? 0 : raw); // Auto sees the real frame time, stalls included
    // the title art covers the canvas, so skip most of that rendering cost
    const state = game.state;
    if (state !== 'title' || !drawn) { pipeline.render(time, state === 'playing' || state === 'paused'); drawn = true; }
  };

  $('loading').remove();
  refreshScheme();
  setState('title');
  $('title').style.setProperty('--art', `url("${new URL(`${import.meta.env.BASE_URL}assets/keyart.jpg`, location.href).href}")`);
  debug.start();
  if (phantomReturn || phantomWaiting()) loadProfile().then((s) => s.resumePhantom(phantomReturn)).catch(console.error);
  try { if (sessionStorage.getItem(RESUME_KEY)) { sessionStorage.removeItem(RESUME_KEY); openProfile(); } } catch { /* storage blocked */ }
  syncStats();
  // test hooks: ?host=1 opens a room, ?join=CODE joins one (?name=Foo sets the display name)
  if (params.get('host') === '1') loadOnline().then((s) => s.host()).catch(console.error);
  else if (params.get('join')) loadOnline().then((s) => s.join(params.get('join'))).catch(console.error);
  pipeline.renderer.setAnimationLoop(frame);
}

boot().catch((err) => {
  console.error(err);
  const el = document.getElementById('loading');
  if (el) el.textContent = `Failed to start: ${err.message}`;
});
