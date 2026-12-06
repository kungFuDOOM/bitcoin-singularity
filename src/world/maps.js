// Everything that differs between maps. Both share the playable rectangle and the core's
// position (layout.js), so navigation, netcode and the core fight work the same on each.
import { World, SPAWNS, FIRES } from './world.js';
import { AREAS, CORE_SPAWNS } from './areas.js';
import { WAVES, WAVE_NOTES } from '../game/waves.js';
import { BeachWorld } from './beach/world.js';
import { BEACH } from './beach/data.js';

export const MAPS = {
  city: {
    id: 'city', label: 'CITY', title: 'THE SINGULARITY',
    World, areas: AREAS, spawns: SPAWNS, coreSpawns: CORE_SPAWNS, fires: FIRES, waves: WAVES, notes: WAVE_NOTES,
    haze: [0.42, 0.27, 0.19], envIntensity: 0.65,
  },
  beach: { id: 'beach', label: 'HASH BEACH', title: 'OPERATION GENESIS BLOCK', World: BeachWorld, ...BEACH },
};

export * from './mapIds.js';
