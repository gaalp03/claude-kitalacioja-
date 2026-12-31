// Where everything is on the map. Units are metres, north is -Z.
import { tk } from '../core/i18n.js';
// The playable area is the 200 x 200 m square around the origin; hills rise beyond it.

export const BOUND = 97;

export const ROADS = [
  { id: 'valley', x0: -112, z0: 0, x1: 112, z1: 0, w: 8, line: true },
  { id: 'birch', x0: -50, z0: 3.5, x1: -50, z1: -86, w: 6, line: false },
];

export const DRIVES = [
  { id: 'depot', x0: -58, z0: 3.6, x1: -58, z1: 29.5, w: 6.5 },
  { id: 'plant', x0: 58, z0: 3.6, x1: 58, z1: 31.5, w: 7 },
  { id: 'spoil', x0: 66, z0: -3.6, x1: 66, z1: -42.5, w: 7 },
  { id: 'quarry', x0: -74, z0: -3.6, x1: -74, z1: -47.5, w: 6.5 },
];

export const ZONES = {
  depot: { x: -58, z: 44, w: 40, d: 30, surface: 'gravel', name: 'Depot' },
  plant: { x: 58, z: 46, w: 38, d: 30, surface: 'concrete', name: 'Concrete Plant' },
  spoil: { x: 66, z: -62, w: 42, d: 40, surface: 'dirt', name: 'Spoil Yard', pit: { depth: 4.5, w: 28, d: 26 } },
  quarry: { x: -74, z: -64, w: 36, d: 34, surface: 'gravel', name: 'Gravel Pit' },
};

// The earth bank along the rim of the Spoil Yard's pit: `h` m high and `w` m wide. The middle of a wheel that
// comes to it from outside stays `hold` m from the rim.
export const TIP_BANK = { h: 0.42, w: 1, hold: 1.2 };

// Building plots in the order the town is built. yaw turns the building so its front faces the road.
// access = point on the road edge where the plot's gravel driveway starts.
export const PLOTS = [
  { id: 'A', name: tk('Maple Bungalow'), x: -32, z: -24, lotW: 20, lotD: 18, yaw: 0, design: 'bungalow', access: { x: -32, z: -4 } },
  // Keep the first staged pit within reach of stock machines even when the deeper Birch House moves here.
  { id: 'B', name: tk('Corner Garage'), x: -4, z: -26, lotW: 22, lotD: 20, yaw: 0, design: 'garage', maxDigVolume: 13.6, access: { x: -4, z: -4 } },
  { id: 'C', name: tk('Birch House'), x: 26, z: -26, lotW: 22, lotD: 20, yaw: 0, design: 'house2', access: { x: 26, z: -4 } },
  { id: 'D', name: tk('Sunny Cottage'), x: -12, z: 28, lotW: 20, lotD: 18, yaw: Math.PI, design: 'cottage', access: { x: -12, z: 4 } },
  { id: 'E', name: tk('Valley Workshop'), x: 20, z: 30, lotW: 24, lotD: 20, yaw: Math.PI, design: 'workshop', access: { x: 20, z: 4 } },
  { id: 'F', name: tk('Hilltop Villa'), x: -26, z: -62, lotW: 24, lotD: 22, yaw: -Math.PI / 2, design: 'villa', access: { x: -47, z: -62 } },
];

// The same plots with the houses of the second street, which swaps those of equally wide lots
// (A and D, B and C, E and F). Only the house moves, with its name; lot, driveway and letter stay.
const SWAPPED = [3, 2, 1, 0, 5, 4].map((from, i) => ({ ...PLOTS[i], name: PLOTS[from].name, design: PLOTS[from].design }));
// The third street has two new buildings on the widest lots.
const VILLAGE = PLOTS.map((p) => ({ ...p, ...{ E: { name: tk('Village School'), design: 'school' }, F: { name: tk('Fire Station'), design: 'fireStation' } }[p.id] }));
const STREETS = [PLOTS, SWAPPED, VILLAGE];
export const streetPlots = (street) => STREETS[street] || PLOTS;
// They follow each other from valley to valley.
export const streetAfter = (street) => (street + 1) % STREETS.length;
// The street a save was begun with (0 to 2). Saves from before there were several have the first one.
export const savedStreet = (save) => Math.max(0, [0, 1, 2].indexOf(save?.jobs?.street));

// Spots where parked machines start (yaw: 0 faces +Z / south).
export const SPAWNS = {
  player: { x: -16.5, z: -12.5, yaw: -Math.PI * 0.8 }, // a clear walk to the excavator, truck and pit in view
  excavator: { x: -25.6, z: -24, yaw: -Math.PI / 2 }, // right at the first pit: every scoop in reach without driving
  truck: { x: -27.3, z: -17.9, yaw: -Math.PI / 2 }, // body right beside the excavator: a 90° swing and an easy reach
  mixer: { x: -48, z: 38, yaw: Math.PI },
  crane: { x: -66, z: 40, yaw: Math.PI },
  loader: { x: -72, z: 52, yaw: Math.PI },
  flatbed: { x: -110, z: 2, yaw: Math.PI / 2 },
};

// Concrete plant loading bay: mixers stop under the chute here.
export const PLANT_BAY = { x: 50, z: 44, r: 3.4 };
// The posts of the tower over it stand this far from its middle, `r` thick.
export const PLANT_POSTS = { x: 3.3, z: 3, r: 0.4 };
// Where the crew leaves the empty mixer: beside the plant's drive, 3 m short of the bay and facing it.
export const PLANT_WAIT = { x: PLANT_BAY.x, z: 33, heading: 0 };
// Gravel Pit: dump trucks stop with their body under the chute of the screening plant (`y`: m above the ground).
export const GRAVEL_BAY = { x: -82.5, z: -63, y: 4.5 };
// Where delivery trucks drop prefab elements, in plot-local coordinates (+Z = front of the building).
export const LAYDOWN_LOCAL = { x: -6.5, z: 6.2 };
