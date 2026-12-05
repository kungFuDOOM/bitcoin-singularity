// The shape of the map. The squad deploys in the south (+z) and pushes north (-z),
// district by district, to the Singularity Core at the far end.

/** The playable rectangle. */
export const BOUNDS = { minX: -49, maxX: 49, minZ: -257, maxZ: 49 };

/** Where the Singularity Core stands. */
export const CORE = { x: 0, z: -230 };

/** The flooded canal under the Halving Bridge, and the x ranges where it can be crossed. */
export const CANAL = { minZ: -129, maxZ: -117, crossings: [[-36, -30], [-7, 7], [30, 36]] };

/** The stretches of canal between the crossings, as [minX, maxX]. */
export const CANAL_WATER = [BOUNDS.minX, ...CANAL.crossings.flat(), BOUNDS.maxX].reduce((out, x, i, all) => (i % 2 ? out : [...out, [x, all[i + 1]]]), []);
