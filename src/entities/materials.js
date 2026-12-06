import * as THREE from 'three';
import { coinBackTexture } from '../render/textures.js';
import { phaseFaceTextures } from '../render/quantumTextures.js';
import { rimLit } from '../render/surface.js';
import { insigniaTexture } from '../render/insignia.js';

/** Shared character materials; call once after assets are loaded. */
export function makeCharacterMaterials(assets, mats, metalEnv) {
  const std = (o) => new THREE.MeshStandardMaterial({ vertexColors: true, ...o });
  const face = (map) => std({ map, emissive: 0xffffff, emissiveMap: map, emissiveIntensity: 0.28, roughness: 0.48, metalness: 0.15 });
  const back = coinBackTexture();
  const robotFace = std({
    map: assets.robotFace, alphaTest: 0.5, metalness: 0.6, roughness: 0.34, color: 0xffffff, envMap: metalEnv, envMapIntensity: 1.5,
    emissive: 0xffffff, emissiveMap: assets.robotGlow, emissiveIntensity: 3.2, side: THREE.DoubleSide,
  });
  const metal = mats.textures.metal;
  const pf = phaseFaceTextures(assets.robotFace, assets.robotGlow);
  const phaseFace = robotFace.clone();
  phaseFace.setValues({ map: pf.map, emissiveMap: pf.glow, emissiveIntensity: 3.4 });
  const M = {
    gold: std({ color: 0xf0a81e, metalness: 0.72, roughness: 0.33, emissive: 0x3a1f00 }),
    orange: std({ color: 0xee8c12, metalness: 0.2, roughness: 0.5, emissive: 0x351600 }),
    faceFront: face(assets.coinFace),
    faceBack: std({ map: back, emissive: 0xffffff, emissiveMap: back, emissiveIntensity: 0.1, roughness: 0.55, metalness: 0.15 }),
    glove: std({ color: 0xf6f2e8, roughness: 0.65, emissive: 0x2a2824 }),
    helmet: std({ color: 0x6a7444, roughness: 0.7, metalness: 0.12, emissive: 0x0c1007, map: mats.textures.cloth.map }),
    boot: std({ color: 0x352b1e, roughness: 0.8 }),
    gunMetal: std({ color: 0x25272b, roughness: 0.42, metalness: 0.78 }),
    gunPoly: std({ color: 0x1b1c1d, roughness: 0.75, metalness: 0.2 }),
    brass: std({ color: 0xc39a3c, roughness: 0.35, metalness: 0.9 }),
    paint: std({ color: 0xffffff, roughness: 0.6 }),
    // the wounded's dressings, lifted so they read as white even under HASH BEACH's grey sky
    bandage: std({ color: 0xffffff, roughness: 0.9, emissive: 0x76726a }),
    laser: new THREE.MeshBasicMaterial({ color: new THREE.Color(5, 0.25, 0.15), vertexColors: true }),
    chrome: std({ color: 0xd2d8e2, metalness: 0.88, roughness: 0.3, map: metal.map, bumpMap: metal.bumpMap, envMap: metalEnv, envMapIntensity: 1.7 }),
    darkMetal: std({ color: 0x696f7b, metalness: 0.8, roughness: 0.42, map: metal.map, envMap: metalEnv, envMapIntensity: 1.2 }),
    // sleek robot armour: no grime colour map, so it reads as polished plate rather than rust
    armor: std({ color: 0xaab3c2, metalness: 0.9, roughness: 0.27, bumpMap: metal.bumpMap, bumpScale: 0.3, envMap: metalEnv, envMapIntensity: 1.6 }),
    gunmetal: std({ color: 0x5d6572, metalness: 0.85, roughness: 0.34, envMap: metalEnv, envMapIntensity: 1.35 }),
    sentinelArmor: std({ color: 0x5e4a52, metalness: 0.9, roughness: 0.3, bumpMap: metal.bumpMap, bumpScale: 0.3, envMap: metalEnv, envMapIntensity: 1.55 }),
    // the Warden: Sentinel plate tinted a hot gold
    eliteArmor: std({ color: 0x9a6a18, metalness: 0.9, roughness: 0.28, bumpMap: metal.bumpMap, bumpScale: 0.3, emissive: 0x2a0d00, envMap: metalEnv, envMapIntensity: 1.7 }),
    // veterans on HASH BEACH: blackened, bolted-on plate with amber lights
    veteranArmor: std({ color: 0x34302f, metalness: 0.88, roughness: 0.36, bumpMap: metal.bumpMap, bumpScale: 0.7, emissive: 0x1c0600, envMap: metalEnv, envMapIntensity: 1.5 }),
    veteranGlow: new THREE.MeshBasicMaterial({ color: new THREE.Color(2.6, 1.05, 0.02), vertexColors: true }),
    // HASH BEACH's machine army: field-grey plate, steel-pot helmets, a red armband and a black cartoon moustache
    fieldArmor: std({ color: 0x78846c, metalness: 0.62, roughness: 0.46, bumpMap: metal.bumpMap, bumpScale: 0.3, emissive: 0x0e130b, envMap: metalEnv, envMapIntensity: 1.2 }),
    fieldHeavy: std({ color: 0x5f6a58, metalness: 0.66, roughness: 0.44, bumpMap: metal.bumpMap, bumpScale: 0.3, emissive: 0x0b100a, envMap: metalEnv, envMapIntensity: 1.2 }),
    fieldElite: std({ color: 0x8a8a58, metalness: 0.7, roughness: 0.36, bumpMap: metal.bumpMap, bumpScale: 0.3, emissive: 0x1a1604, envMap: metalEnv, envMapIntensity: 1.4 }),
    armband: std({ map: insigniaTexture(), roughness: 0.85, metalness: 0, emissive: 0xffffff, emissiveMap: insigniaTexture(), emissiveIntensity: 0.35, side: THREE.DoubleSide }),
    mustache: std({ color: 0x050505, roughness: 0.7, metalness: 0 }),
    helmetShell: std({ color: 0x566236, roughness: 0.58, metalness: 0.18, emissive: 0x0b1005 }),
    strap: std({ color: 0x4a4228, roughness: 0.85 }),
    redGlow: new THREE.MeshBasicMaterial({ color: new THREE.Color(2.1, 0.04, 0.015), vertexColors: true }),
    robotRed: new THREE.MeshBasicMaterial({ color: new THREE.Color(1.35, 0.004, 0.002), vertexColors: true }),
    robotFace,
    phaseFace,
    phaseArmor: std({ color: 0x6d5aa8, metalness: 0.88, roughness: 0.25, bumpMap: metal.bumpMap, bumpScale: 0.3, emissive: 0x140a30, envMap: metalEnv, envMapIntensity: 1.7 }),
    phaseGlow: new THREE.MeshBasicMaterial({ color: new THREE.Color(0.08, 1.7, 2.3), vertexColors: true }),
    violetGlow: new THREE.MeshBasicMaterial({ color: new THREE.Color(1.25, 0.22, 2.5), vertexColors: true }),
  };
  // back-light: cold on the machines, warm on the coins, so both read against the haze
  for (const k of ['armor', 'gunmetal', 'sentinelArmor']) rimLit(M[k], 0x8cc4ff, k === 'gunmetal' ? 0.55 : 0.8);
  rimLit(M.phaseArmor, 0x66e0ff, 0.9);
  rimLit(M.eliteArmor, 0xffb040, 1.1);
  rimLit(M.veteranArmor, 0xff7a1a, 1.15);
  for (const k of ['fieldArmor', 'fieldHeavy']) rimLit(M[k], 0xcfe0b8, 0.7);
  rimLit(M.fieldElite, 0xffd070, 0.9);
  for (const k of ['gold', 'orange']) rimLit(M[k], 0xffd27a, 0.6);
  for (const k of ['helmetShell', 'helmet']) rimLit(M[k], 0xc8dcb0, 0.35);
  rimLit(M.faceBack, 0xffd27a, 0.35);
  return M;
}
