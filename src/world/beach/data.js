// HASH BEACH, "Operation Genesis Block": a landing from the surf (+z) up the beach and over
// the bluffs to the cliff-top bunker that houses the Singularity Core (-z).
import { spawnsAhead } from '../areas.js';

export const BEACH_SPAWNS = [
  // the lower beach, between the tide line and the seawall
  [0, 7], [-20, 6], [18, 4], [-38, 1], [40, -1], [-30, -12], [28, -14], [8, -18], [-8, -20], [42, -26], [-42, -27],
  // behind the seawall
  [-29, -54], [0, -55], [28, -54], [-14, -53], [15, -52],
  // dunes
  [-31, -70], [22, -76], [-6, -92], [6, -79], [-27, -94], [35, -90],
  // bluff
  [-29, -108], [29, -110], [2, -109], [-14, -106],
  // trenches
  [-28, -127], [24, -127], [6, -141], [-12, -141], [34, -131],
  // pillbox ridge
  [-31, -161], [26, -163], [-4, -166], [12, -169], [34, -157],
  // halving hill
  [-28, -188], [24, -186], [3, -190], [16, -195], [-19, -196], [32, -198],
  // the bunker court around the core
  [-26, -222], [26, -222], [-28, -239], [28, -239], [-14, -244], [14, -244], [0, -249], [-24, -201], [24, -201],
];

// each sector: the marked spot, how many spawn points feed its wave, and where the crates go
const AREAS = [
  { name: 'COLD WALLET SHORE', at: [0, 28], spawns: 5 },
  { name: 'TANK TRAP FLATS', at: [-14, 0], spawns: 5 },
  { name: 'SEED PHRASE SEAWALL', at: [10, -35], spawns: 6 },
  { name: 'MEMPOOL DUNES', at: [-8, -70], spawns: 6 },
  { name: 'BLUFF NODE', at: [12, -98], spawns: 6 },
  { name: 'TRENCH LEDGER', at: [-4, -123], spawns: 6 },
  { name: 'PILLBOX RIDGE', at: [14, -150], spawns: 6 },
  { name: 'HALVING HILL', at: [-10, -177], spawns: 7 },
  { name: 'CORE BUNKER', at: [0, -202], spawns: 7 },
].map(({ name, at: [x, z], spawns }) => ({
  name, at: [x, z], spawns: spawnsAhead([x, z], BEACH_SPAWNS, spawns),
  ammo: [[x - 3.5, z + 2], [x + 3.5, z - 2.5], [x - 3, z - 3.5]],
}));

/*
 * Nine waves and then the core. The running total (7, 17, 29, 43, 57, 74, 93, 110, 134) stays
 * within 10 of the city's at every wave, which is the slack of the server's 'kills_high' check
 * (supabase/migrations/20261205_bvs_p2e_games.sql); the timers alone keep clear of 'too_fast'.
 */
const WAVES = [
  { grunt: 7, sentinel: 0, alive: 5 },
  { grunt: 10, sentinel: 0, alive: 6 },
  { grunt: 8, phase: 3, sentinel: 1, alive: 7 },
  { grunt: 9, phase: 4, sentinel: 1, alive: 7 },
  { grunt: 8, phase: 4, sentinel: 1, elite: 1, eliteHp: 1, alive: 8 },
  { grunt: 10, phase: 5, sentinel: 2, alive: 8 },
  { grunt: 11, phase: 5, sentinel: 3, alive: 9 },
  { grunt: 9, phase: 5, sentinel: 2, elite: 1, eliteHp: 1.4, alive: 9 },
  { grunt: 13, phase: 7, sentinel: 4, alive: 9 },
];

const NOTES = [
  'Ramps down — get off the water', 'Tank traps ahead — move between them', 'Phase Drones over the seawall', 'The mempool is buried in the dunes',
  'Bluff node online — quantum surge', 'Trenches full of machines', 'Pillbox ridge — keep your head down', 'Halving Hill — a Warden holds the crest',
  'Final confirmation — storm the Core Bunker',
];

export const BEACH_FIRES = [
  [-40.5, 0.6, 31, 1.1], [35.5, 0.3, 17, 0.9], [-24, 0.3, -9, 0.8], [33, 0.3, -31, 1.0], [-37, 2.5, -46, 0.9],
  [27, 0.3, -66, 1.1], [-34, 0.3, -101, 1.0], [45.5, 9.6, -118, 1.3], [-35, 0.3, -119, 0.9], [22, 0.3, -157, 1.1],
  [-45.5, 10.4, -171, 1.4], [29, 0.3, -193, 1.0], [-24, 0.3, -233, 1.3], [24, 0.3, -243, 1.3], [-20, 15.5, -255.5, 1.5],
];

export const BEACH = {
  areas: AREAS,
  spawns: BEACH_SPAWNS,
  coreSpawns: BEACH_SPAWNS.filter(([, z]) => z < -195),
  fires: BEACH_FIRES,
  waves: WAVES,
  notes: NOTES,
  intro: ['SATOSHI', 'Ramps down! Get off the water!'],
  haze: [0.4, 0.43, 0.47],
  envIntensity: 0.55,
  /** The squad rides in on the middle landing craft: the player's spot, then the three AI's. */
  start: { x: 0, z: 45, squad: [[-2.1, 45.2], [1.9, 46.6], [2.1, 43.9]] },
  /** A downed squad mate is shown short a leg until revived. */
  wounded: true,
};
