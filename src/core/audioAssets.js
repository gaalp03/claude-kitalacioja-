export const BASE = 'assets/audio/';
export const VARIANTS = {
  dig: ['dig_0', 'dig_1', 'dig_2', 'dig_3'],
  dirtThud: ['dirt_drop_0', 'dirt_drop_1'],
  rockslide: ['rockslide_0', 'rockslide_1', 'rockslide_2'],
  chain: ['chain_0', 'chain_1'],
  panelDown: ['panel_down', 'panel_down_1'],
  step_grass: ['step_grass_0', 'step_grass_1', 'step_grass_2', 'step_grass_3'],
  step_concrete: ['step_concrete_0', 'step_concrete_1', 'step_concrete_2', 'step_concrete_3'],
  step_dirt: ['step_dirt_0', 'step_dirt_1', 'step_dirt_2', 'step_dirt_3'],
};
export const ALIAS = {
  engineStart: 'engine_start', bump: 'bump', clunk: 'clunk', bucketThud: 'bucket_thud', lever: 'lever',
  outrigger: 'hydraulic_hit', placed: 'placed', perfect: 'perfect', stageDone: 'stage_done', cash: 'cash', cashBig: 'cash_big',
  fanfare: 'fanfare', confetti: 'confetti', horn: 'horn', airBrake: 'air_brake', door: 'door',
};
export const LOOPS = ['engine_idle', 'engine_load', 'tracks', 'hydraulic', 'tip_hydraulic', 'dirt_pour', 'mixer_drum', 'concrete_pour', 'winch'];
export const FIRST = [...LOOPS, 'engine_start', 'bump', 'clunk', 'bucket_thud', 'lever', 'cash', 'door', ...VARIANTS.dig, ...VARIANTS.dirtThud, ...VARIANTS.step_grass, ...VARIANTS.step_dirt, ...VARIANTS.step_concrete];
export const LATER = ['air_brake', 'horn', 'hydraulic_hit', 'placed', 'perfect', 'stage_done', 'cash_big', 'fanfare', 'confetti', ...VARIANTS.rockslide, ...VARIANTS.chain, ...VARIANTS.panelDown, 'amb_birds', 'amb_site'];
export const MUSIC = ['music_construction', 'music_funshine', 'music_keep_moving'];

// the radio in the machines: original music, made by tools/make_radio.mjs and only fetched when it is played
export const STATIONS = [
  { id: 'brass', name: 'Brass Yard', mhz: '98.4', tracks: [['radio_brass_1', 'Hi-Vis Parade'], ['radio_brass_2', 'Scoop and Strut']] },
  { id: 'chill', name: 'Golden Hour', mhz: '91.7', tracks: [['radio_chill_1', 'Sunset over Birch Lane'], ['radio_chill_2', 'Tea Break']] },
  { id: 'country', name: 'Gravel Road', mhz: '104.2', tracks: [['radio_country_1', 'Six Wheels Home'], ['radio_country_2', 'Tailgate Two-Step']] },
];

export function audioPath(name) {
  return BASE + name + (LOOPS.includes(name) ? '.wav' : '.mp3');
}
