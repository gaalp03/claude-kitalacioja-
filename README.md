# Hardhat Valley

A 3D construction simulator for the browser. Take an empty plot all the way to a finished house:
dig the foundation pit with an excavator, haul the spoil away in a dump truck, pour the slab with a
concrete mixer and set prefab walls and roofs with a mobile crane. Then do it again on the next
plot, until the whole valley is built.

![Hardhat Valley](docs/screenshot.jpg)

## What's in it

- **Four machines, all driveable**: a crawler excavator (tracks, 360° swing, boom / stick / bucket on
  hydraulic rams), a three-axle dump truck with a tipping body, a concrete mixer with a rotating drum
  and swinging chute, and an all-terrain mobile crane with outriggers, a telescopic boom and a hook
  that really swings.
- **Ground you can dig**: the terrain is a 0.5 m height field. The bucket cuts it, the soil goes into
  the bucket, falls out as real volume, lands in the truck body as a heap, slides out when you tip it
  and piles up where it lands at its natural angle of repose.
- **Six plots, eight designs**: bungalow, garage, two-storey house, cottage, workshop and villa, and from
  the third valley on a village school and a fire station. Each one: pit → haul → pour → walls → (floor → upper walls) → roof → landscaping.
- **Contracts and money**: you're paid for every cubic metre hauled, every phase and every element set
  (more for a perfect fit). Spend it on upgrades (bigger bucket, faster hydraulics, bigger truck body,
  turbo engines, bigger drum, faster winch, longer boom) and fleet paint jobs.
- **Easy or pro controls**: in Easy mode the excavator moves its bucket in straight lines (inverse
  kinematics) and the crane follows the hook you steer, with an anti-sway assist. Pro mode gives you
  the individual joints and a freely swinging hook.
- **A site that lives**: the supplier's flatbed drives in with each delivery and waits down the road with
  the next load while the crane sets the last parts, a small ground crew works the plot, steps out of the way of machines and signals the crane loads in, and the machines smoke,
  raise dust and beep when they reverse.
- **More valleys**: when all six plots are built you can start a new valley, keeping your cash,
  upgrades and paint, with every contract paying 25% more each time. Each one has its own light, sky
  and house colours: golden hour, summer noon, evening glow, and round again. The second one also
  puts a third level of six machine upgrades on sale ($105,500 together), each with a part of its own
  on the machine; the shop and the next-valley card announce it in the first valley.
- **Careful crane work pays**: perfect fits earn 1 to 3 stars per house. Two stars add 10% of the
  contract at the handover, three add 25%; the contract card shows what the next star is worth.
  Perfect fits in a row pay up to $250 more each, with a higher sound and more gold sparks every time.
- **Times to beat**: every build is timed from the first soil dug to the handover, without menus, pauses
  and ads. The fastest time per design stays for the whole career, and beating it in a later valley
  pays 5% of the contract on top.
- **Reasons to come back**: every house you hand over joins your rental portfolio and pays rent from
  then on, also while you are away (up to 10 hours, collected on the welcome-back card). A garden, a
  terrace and solar panels raise the rent of each house. The company
  headquarters at the depot grows in five steps, from two cabins to a clock tower ($20,000 to
  $250,000); each lets the rent box hold more, up to 24 hours, and they move on to every valley. When the shop
  closes, the camera shows what was just built there or at a house (any key skips it). A 7-day
  login streak pays a growing bonus (day 2 already buys an upgrade; a bonus left in the calendar is
  added to the next one) and comes with a copper paint job on day 2 and a gold one on day 7. One missed day
  is forgiven (the rain day, back after 7 claimed days). Three
  daily jobs (haul, pour, set panels, earn, hand over...) pay extra and reset at midnight. Every one
  finished from Monday to Sunday counts for the weekly goal: 3 and 6 jobs pay cash, 10 give one of
  four fleet paints that are not for sale, one per week in a fixed order, then a larger sum. The pause
  menu, the result screen and the calendar show what tomorrow brings in exact numbers, next to a
  drawing of the house being built or up next; during play it is one line, once per visit, while the
  first delivery is on the road. A builder rank (Apprentice
  to Tycoon) grows with everything you earn and pays a bonus at every level; its line in the calendar
  opens the career card with all eight ranks and the equipment each one brings. 24 medals (first scoop,
  full load, perfect fits, streaks, a whole valley...) pay once each, and nine of them go on in silver
  and gold for a longer career; the result screen names the next step when it is close. Rewards can be
  doubled with a rewarded ad where the platform offers one.
- **Smooth from the first second**: the first run picks Low / Medium / High from the graphics card
  (phones and Chromebooks start lighter), and the game steps down by itself if the frame rate drops.
  The note about it waits for a quiet moment, never over the first scoops.
  The first house is a short one: three buckets, one trip with the spoil and one drum of concrete.
- **Money from the first bucket**: a new player sits in the excavator, over the pit, and digs with
  `Space`, a click or a tap (hold it to keep digging; after nine idle seconds the machine shows the
  first scoop itself). The first bucket and the first full load each pay a bonus on the spot, spoil
  pays while it is being tipped, every pit after the first pays at 25, 50 and 75% on the way, and the training card says what a step pays before it is done. A chip
  under the cash always shows the next thing to save up for, and opens the shop there.
- **Upgrades you can feel**: the first pit pays for the first one (after about 70 seconds), and prices
  follow the job: engines before the first concrete run, the winch before the first lifts, the excavator
  before the next, bigger pit. Each one really delivers what its card says (`tools/upgrade-test.mjs`
  drives the machines to check), and lights up the machine it was fitted to.
- **Looks**: its own post-processing chain (HDR, ambient occlusion, bloom, height haze, filmic tone
  mapping and colour grading), real grass blades that sway and get pressed flat under machines, trees
  built from leaf and needle cards, clear-coated paint with mud and dust that climb up the machines,
  a sky with lit clouds. Low / Medium / High presets, and it steps down by itself on slow machines.
- **Training**: you land straight in the game and the first house is a guided course: 22 short steps
  in five stages (on foot, digging, hauling, concrete, crane), each with a big live picture of the
  controls, an arrow in the world, a progress bar and a check mark when it's done. Do things in any
  order, skip it, or replay it from the pause menu.
- **Keyboard, gamepad and touch**: the controls card shows real keycaps that light up while held (or
  gamepad glyphs, as soon as you touch a pad, which also works every menu); on phones and tablets there are two sticks and icon
  buttons that change with the machine. One tap on SCOOP digs and loads (hold it to lock it on until
  the truck has its load), one tap on TIP empties the truck in the Spoil Yard.
- **Valley map**: the real valley drawn from its world data on the full screen (ground, roads, woods, houses,
  plots with their progress, machines, delivery points). Zoom, pan, and pick a place as your waypoint.
- Every sound is a real recording (CC0 / CC BY, see [CREDITS.md](CREDITS.md)). The engines are layered
  loops pitched with the RPM; the reversing beeper beeps.
- Progress (money, upgrades, every plot, the dug ground, machine positions) is saved, through the
  CrazyGames data module when available. A save it rejects goes to local storage; if that fails too,
  the game warns the player once and tries again at every autosave (20 s).

## Controls

| | Keyboard | Gamepad |
| --- | --- | --- |
| Walk / drive | `W` `A` `S` `D` | left stick, triggers |
| Get in / out | `F` | Y |
| Call a machine | `1` – `4` or the buttons at the bottom | |
| Camera | mouse drag, wheel; `C` cycles orbit / cab / hook camera | right stick (on foot), B |
| Excavator | `Tab` drive / dig mode · `W` `S` arm up/down · `A` `D` swing · `↑` `↓` reach · `←` scoop · `→` dump (or `I` `K` · `J` · `L`) · `T` Auto / Manual digging | sticks, X = mode, L3 = Auto / Manual |
| Dump truck | `↑` `↓` or `Z` `X` tip the body · `Space` brake · `H` horn | |
| Mixer | stop under the plant chute to load · hold `↑` or `Z` to pour · `Q` `E` swing the chute | |
| Crane | `Tab` outriggers · Easy: `W` `S` move the hook along the boom, `A` `D` around the crane, whatever the camera shows · `↑` `↓` or `Z` `X` hoist · `Q` `E` turn the load · `Space` hook / release | A = hook |
| Start the next valley (all six plots done) | `N` or the card at the top left | Back, then A |
| Valley map | `M` or a click on the small map · drag or `W` `A` `S` `D` · wheel or `+` `-` zoom · `Enter` = waypoint | Back · left stick · LT / RT zoom, A = waypoint |
| Free a stuck machine | `R` (a button also appears when you are stuck) | Back (hold it, or a tap while stuck) |
| Pause | `P` or `Esc` | Start |

Without arrow keys: `I` `K` `J` `L` work like `↑` `↓` `←` `→` on every machine, `Z` `X` like `↑` `↓`.

## Run it

It is a static site: serve the folder with any web server.

```bash
npm install
npm run build      # src/ -> build/game.js (three.js bundled, no CDN)
npm run serve      # http://localhost:8080
```

`npm run watch` rebuilds on change, `npm run release` builds and packs
`release/hardhat-valley-crazygames.zip` with `index.html` at the root. The production build
is minified and omits source maps. Git ignores `release/`.

The audited ZIP contains 62 files (10.27 MB compressed, 11.17 MB unpacked).
[CrazyGames limits](https://docs.crazygames.com/requirements/technical/) are 250 MB
total and 1,500 files. Even the full unpacked payload is below the 20 MB mobile
homepage initial download threshold. Actual initial transfer depends on loading order.

The mixer and packager share `src/core/audioAssets.js`. Of 10.13 MB in
`assets/audio/`, the game uses nine WAV loops (1.23 MB) and 46 MP3s (8.71 MB,
including 7.50 MB of music). The unused `machine_work.wav` and `engine_stop.mp3`
remain on disk and are excluded from preload and release. Both CSS font weights
and their OFL license ship. Add any new non-audio assets to `tools/release.mjs`.

`node tools/video.mjs release/promo all` renders the CrazyGames store media from staged,
scripted gameplay (real machines on scripted sticks, stepped frame by frame): the 19-second
silent preview videos (1920x1080 and 1080x1620) and the three covers, which are the videos'
opening frame with the title. It needs a server on port 8123, Playwright's Chromium and ffmpeg.
Add `--preview --stills` for quick low-resolution test frames, or a frame range such as
`0-137` to render one part (each shot is self-contained, so ranges split at the cuts can run
in parallel).

Languages: English, Portuguese, Spanish, German, French and Italian. The English text is the key
(`t('Dig the pit')` in code, `tk()` to mark text translated later); translations live in
`src/lang/*.js`, and `npm run i18n` lists any text a language is missing or whose placeholders and
markup differ. The language comes from Settings, else the CrazyGames locale, else the browser;
`?lang=de` forces one for testing.

`tools/make_audio.py <raw-dir>` rebuilds every file in `assets/audio/` from the downloaded source
recordings and documents the exact cuts.

## Code map

```
src/main.js              entry
src/game/game.js         boot, loop, machines, ads, saving, settings
src/core/i18n.js         language pick and t(); translations in src/lang/
src/game/jobs.js         contracts, payments, phase logic, waypoints
src/game/plot.js         one building plot: pit, formwork, slab, prefab elements, landscaping
src/game/designs.js      the six building designs
src/game/elements.js     wall panels, roof halves and slabs (meshes)
src/game/dirt.js         falling soil / concrete with real volume, dust, truck-body heaps
src/game/delivery.js     the supplier's flatbed
src/game/tutorial.js     the training course (steps, checks, world arrow)
src/game/meta.js         daily streak, rent, daily jobs, weekly goal, what tomorrow brings, builder rank
src/game/achievements.js the 24 medals and their steps
src/vehicles/*.js        vehicle base (driving, suspension, collisions) and the four machines
src/vehicles/grime.js    clear-coat paint, mud and dust on the machines
src/world/terrain.js     deformable height field, digging, repose, terrain shader
src/world/world.js       the valley layout, roads, zones, props
src/world/foliage.js     card-built trees and bushes with wind
src/world/grass.js       instanced grass blades on the live height field
src/world/sky.js         sky dome, clouds, sun, shadows, environment light
src/world/looks.js       light, sky, haze and house colours of each new valley
src/core/post.js         HDR post-processing: AO, bloom, haze, tone mapping, grading
src/core/gpu.js          first-run graphics preset from the GPU
src/core/audio.js        Web Audio mixer, engine layers, positional sound, music
src/core/sdk.js          CrazyGames HTML5 SDK v3 wrapper (safe no-ops elsewhere)
src/game/nav.js          the player's own waypoint
src/ui/map-art.js        the valley from above, for the small map and the big one
src/ui/world-map.js      the big map: markers, legend, zoom, pan, waypoint
src/ui/*.js              HUD, controls card, glyphs, menus, house drawings, touch controls
```

## CrazyGames integration

SDK v3 from `https://sdk.crazygames.com/crazygames-sdk-v3.js`: `loadingStart/Stop`,
`gameplayStart/Stop` (stopped while a menu, the results screen or an ad is open), `happytime` when a
house is handed over, `muteAudio` respected (and the settings listener), a rewarded ad to double a
house's payout (optional, never during play), a midgame ad request after the results screen, the data
module for progress, and the platform's device detection for touch controls. Off-platform every call
is a no-op, so the same build runs anywhere.

## ByteBrew analytics

ByteBrew is unconfigured pending Péter’s Game ID and Secret Key. Keep credentials out of Git.
Once supplied, add an optional analytics adapter in `src/core/` and connect it in `src/game/game.js`.

- Initialize the adapter once in `boot()` without blocking startup.
- In `updatePause()`, record gameplay starts and stops only when the effective pause state changes.
- In `onPlotComplete(plot, pay)`, record the handover and payout.
