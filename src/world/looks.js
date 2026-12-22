// The look of each valley: light, sky, haze and the colours of its houses. A new valley (a higher
// `jobs.cycle`) takes the next look. Everything here is a colour or a number that existing shaders
// already read, so a look adds no draw calls and no shaders.
import { tk } from '../core/i18n.js';

// The sun's compass direction also decides how much of the site its shadow pass draws: these three
// average no more draw calls than the golden hour (a few views draw slightly more, others fewer).
export const LOOKS = [
  {
    id: 'golden', title: tk('Golden hour'),
    sunDir: [-0.7, 0.39, -0.16],
    sky: { top: 0x2a64b4, horizon: 0xdad9d1, ground: 0x7d8170, sun: 0xffce91, clouds: 0.55 },
    sun: { color: 0xffdbac, intensity: 3.85 },
    hemi: { sky: 0xabceff, ground: 0xa57951, intensity: 0.94 },
    // near and far: three's fog on Low; density and glow (haze toward the sun, linear): the post pass
    haze: { near: 52, far: 460, density: 0.00225, glow: [1.0, 0.86, 0.66] },
    house: { plaster: 0xf6eee0, plasterWarm: 0xeecfaa, plasterGrey: 0xd0d4d8, roofRed: 0xc25a40, roofGrey: 0x6e737d, roofFlat: 0x64676c },
  },
  {
    id: 'summer', title: tk('Summer noon'),
    sunDir: [0.42, 0.86, 0.38],
    sky: { top: 0x1559b8, horizon: 0xc3dcec, ground: 0x7f8a72, sun: 0xfff0d2, clouds: 0.3 },
    sun: { color: 0xfff3df, intensity: 3.5 },
    hemi: { sky: 0xb4d8ff, ground: 0x8f8a5c, intensity: 0.98 },
    haze: { near: 70, far: 540, density: 0.0016, glow: [0.95, 0.95, 0.9] },
    house: { plaster: 0xf7f6f0, plasterWarm: 0xf0dd9a, plasterGrey: 0xb9cbb4, roofRed: 0x3f6f78, roofGrey: 0x4c5a6c, roofFlat: 0x59666a },
  },
  {
    id: 'evening', title: tk('Evening glow'),
    sunDir: [0.77, 0.45, 0.45],
    sky: { top: 0x4a4f9c, horizon: 0xf0b9a0, ground: 0x7c6c6c, sun: 0xff9a62, clouds: 0.7 },
    sun: { color: 0xffbe90, intensity: 4.0 },
    hemi: { sky: 0xbdb8ec, ground: 0xa0705a, intensity: 1.05 },
    haze: { near: 48, far: 440, density: 0.0025, glow: [1.0, 0.66, 0.44] },
    house: { plaster: 0xf3dcd0, plasterWarm: 0xd98f68, plasterGrey: 0xc9b8c4, roofRed: 0x6d3b34, roofGrey: 0x54474f, roofFlat: 0x5c5458 },
  },
];

// Any number a damaged save may hold still gives a look.
export function lookFor(cycle) {
  return LOOKS[Math.max(0, Math.floor(cycle) || 0) % LOOKS.length] || LOOKS[0];
}
