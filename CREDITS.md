# Hardhat Valley — Credits

Game design, code, 3D models, textures, shaders and interface: made for this project. Every model and
texture is generated procedurally in code; there are no third-party art assets.

Every sound in the game is a real recording, except the interface clicks (open/close, confirm,
error) and the reversing beeper (a 1.18 kHz tone, as on real machines), which are synthesised in
`src/core/audio.js`. The files in `assets/audio/` were cut, looped, re-pitched, filtered and
level-matched from the sources below by `tools/make_audio.py` (the script lists the exact cut points).

The same attribution is shown in the game under **Credits** (pause menu and Settings) (`src/ui/menus.js`). Inside the
game every URL is plain text — there are no clickable links, so nothing opens outside the
CrazyGames frame.

## Sound effects

### Freesound.org — CC0 1.0 (public domain)

| In game | Recording | Author |
| --- | --- | --- |
| `engine_idle` | [tractor idle engine motor close2](https://freesound.org/s/637884/) | kyles |
| `engine_load` | [Truck Engine Idle Loops](https://freesound.org/s/187564/) | qubodup |
| `engine_start`, `engine_stop` | [Diesel Start-Idle-Revs MZ000004](https://freesound.org/s/443319/) | DAVESTALKER |
| `tracks` | [tracks moving](https://freesound.org/s/849062/) | christerljung |
| `machine_work` | [construction equipment tracked](https://freesound.org/s/88422/) | cognito perceptu |
| `hydraulic`, `winch` | [SFX Electric Actuator Under Load 1](https://freesound.org/s/683806/) | mpuffenbarger |
| `tip_hydraulic` | [Hydraulic Dump Truck Dumping Dirt](https://freesound.org/s/872390/) | MillennialGhost |
| `dig_*` | [Shovel_dirt](https://freesound.org/s/353907/) | dr19 |
| `dirt_drop_*` | [construction backhoe digger scoop shovel dirt into dumptruck](https://freesound.org/s/453820/) | kyles |
| `rockslide_*`, `dirt_pour` | [RockFall1b](https://freesound.org/s/381645/) | AlanCat |
| `mixer_drum` | [Concrete Mixer](https://freesound.org/s/464647/) | Breviceps |
| `air_brake` | [air_brakes_loud_fade_out](https://freesound.org/s/504865/) | rabbydaw |
| `horn` | [truck real horn honk quick polite warning](https://freesound.org/s/637923/) | kyles |
| `chain_*` | [Chain Rattling - 1](https://freesound.org/s/401622/) | Roxis_Boy |
| `amb_birds` | [Woods ambience summer UK birds light wind through trees](https://freesound.org/s/523372/) | nickmaysoundmusic |

### Oculus Audio Pack 01 — CC BY 4.0

"Oculus Audio Pack 01" by Oculus VR, LLC
(https://developers.meta.com/vr/downloads/package/oculus-audio-pack-1/), licensed under CC BY 4.0
(https://creativecommons.org/licenses/by/4.0/). Files renamed to the UCS naming convention; OGG
previews transcoded from the original WAVs (distributed via https://github.com/facebookincubator/Meta-open-sound).
**Changes made for this game:** trimmed, faded, re-pitched, filtered and transcoded to MP3 / WAV.
Used for: the distant construction-site ambience (`amb_site`), outrigger hydraulics (`hydraulic_hit`),
control lever (`lever`), cab door (`door`), dirt footsteps (`step_dirt_*`) and the slowed-down
water run that became pouring concrete (`concrete_pour`).

### Kenney — CC0 1.0 — https://kenney.nl
Pack: **Impact Sounds** (machine bumps, bucket clunks, panels landing, grass and concrete footsteps).

### Wyzowl SFX Kit — CC0 1.0 — https://github.com/wyzowl/sfx-kit
Used for: payments (`cash`, `cash_big`), placement and success jingles (`placed`, `perfect`,
`stage_done`, `fanfare`) and the confetti burst (`confetti`).

## Music — CC0 1.0 (public domain), via FreePD.com

| Track | Artist |
| --- | --- |
| "Construction" | Alexander Nakarada |
| "Funshine" | Kevin MacLeod |
| "Gotta Keep On Movin'" | Bryan Teoh |

Obtained through the SoundSafari CC0-1.0-Music collection (https://github.com/SoundSafari/CC0-1.0-Music),
loudness-normalised and re-encoded.

## Machine radio — original music

The stations Brass Yard, Golden Hour and Gravel Road play music written for this game: "Hi-Vis Parade", "Scoop and
Strut", "Sunset over Birch Lane", "Tea Break", "Six Wheels Home" and "Tailgate Two-Step". Notes, arrangements and
instruments are code in `tools/make_radio.mjs`, which renders `assets/audio/radio_*.mp3`; it uses no samples and no
third-party recordings.

## Font — SIL Open Font License 1.1

**Barlow Condensed** by Jeremy Tribby — Copyright 2017 The Barlow Project Authors
(https://github.com/jpt/barlow). The full licence is in `assets/fonts/OFL.txt`, shipped with the game.
Only the 600 and 800 weights are included, unmodified, as WOFF2.

## Libraries

- **three.js** — MIT License — Copyright © 2010-2026 three.js authors — https://threejs.org
  (bundled into `build/game.js`, nothing loads from a CDN)
- **esbuild** — MIT License — Copyright (c) 2020 Evan Wallace — build tool only, not shipped

### three.js licence

```text
The MIT License

Copyright © 2010-2026 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
```

## Platform

The CrazyGames HTML5 SDK v3 is loaded from CrazyGames' servers when the game runs on their
platform; every call is a safe no-op elsewhere.
