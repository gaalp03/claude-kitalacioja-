# Hardhat Valley — CrazyGames Launch Polish Tasks

Target: **CrazyGames submission & high D1 retention**. Read `AGENTS.md` before every task.
After every change, verify with `npm run build && npm test && npm run i18n` and commit cleanly on `crazygames-polish`.

## P0 — CrazyGames QA & SDK Compliance

- [x] Remove the non-standard `<meta name="claude:search" ...>` tag from `index.html` and audit `index.html` meta/title/viewport tags for clean CrazyGames iframe embedding (ensure no stray external URLs, proper `touch-action` / `overscroll-behavior` / text-selection prevention on game canvas).
- [x] Fix rewarded-ad pause/resume & focus audio handling: in `src/game/game.js`, `showRewardedAd()` currently mutes audio but does NOT call `setPaused(true, true)` / `setPaused(false, true)` (unlike `showMidgameAd()`), and `window.blur` does not suspend audio / pause cleanly when the iframe loses focus without `document.hidden`. Fix both cleanly, ensuring pause state is restored properly when a menu was already open during a rewarded ad and audio never unmutes if `sdkMuted` or user mute is on.
- [x] Audit `src/core/sdk.js` and `src/game/game.js` for CrazyGames SDK v3 edge cases: ensure `loadingStop()` is always called even if non-fatal restore warnings occur, `gameplayStart()` / `gameplayStop()` cannot get out of sync across rapid menu/ad/visibility transitions, `happytime()` is also triggered on major milestones (builder rank-up, valley completion), and add unit tests covering `Sdk` state transitions in `tools/test-unit.mjs`.
- [x] Verify `CREDITS.md` and the in-game Credits modal (`src/ui/menus.js`) include complete, accurate CC BY 4.0 attribution for Oculus Audio Pack 01 plus all CC0 / OFL / MIT credits, with zero clickable external links inside the CrazyGames iframe.

## P1 — First-10-Seconds Hook, Controls & Game Feel (Retention)

- [x] Polish the first-10-seconds onboarding experience (`src/game/game.js`, `src/game/tutorial.js`, `src/vehicles/excavator.js`, `src/vehicles/dig-assist.js`): verify a brand-new player immediately sees a clear, irresistible first action in the excavator over the pit, gets instant tactile/audio/visual feedback on the very first scoop (particles, floating `+$` or dirt-volume feedback, crisp sound, clear progress bar tick), and never feels confused about what key/stick to press.
- [x] Audit and polish game feel / juice across all four machines (`excavator.js`, `truck.js`, `mixer.js`, `crane.js`, `hud.js`): crisp bucket-dig & dirt-dump feedback, smooth crane anti-sway + clear green/gold snap indicator when a wall/roof panel aligns over its target slot, satisfying milestone celebration popups, and zero stuck states (ensure rescue `R` always recovers cleanly on any machine or on foot).
- [x] Audit keyboard, gamepad, and touch controls (`src/core/input.js`, `src/ui/touch.js`, `src/ui/controls.js`): ensure arrow keys / Space never scroll the CrazyGames parent iframe (`preventDefault` when playing), stuck keys cannot persist across `blur`/`visibilitychange`/menus, and all touch controls have clear labels and reliable multi-touch pointer-capture cleanup on `pointercancel`.

## P2 — Responsive Desktop, CrazyGames Frame & Mobile Portrait/Landscape HUD

- [x] Audit and harden responsive HUD layouts in `style.css`, `src/ui/hud.js`, and `src/ui/touch.js` across 4 viewports: desktop 16:9, CrazyGames embedded frame (~900×510), mobile landscape (~844×390), and mobile portrait (~390×844). Fix any overlapping panels/buttons (especially top-left money/contract, top-center tutorial card, top-right minimap/buttons, bottom fleet bar, and mobile touch sticks/buttons in `touch.js` which currently use hardcoded pixel `style="right:192px;bottom:16px"` offsets that can collide on narrow screens).
- [x] Audit all modals (Pause, Settings, Shop/Upgrades, Daily Rewards, Medals, Plot Result, Credits) in `src/ui/menus.js` and `style.css` so they fit cleanly with internal scrolling on short (~510px) and narrow (~360px) screens, have clear keyboard (`Esc`) and touch close targets, and never overflow off-screen.

## P3 — 60 FPS Performance, Memory & Asset Footprint

- [x] Profile and optimize hot per-frame loops (`src/game/game.js`, `src/world/grass.js`, `src/game/dirt.js`, `src/core/post.js`, `src/ui/hud.js`): eliminate unnecessary per-frame heap allocations (`new THREE.Vector3/Color/Matrix4`, per-frame `innerHTML` DOM rebuilds when values haven't changed, redundant shadow/terrain mesh updates), and verify the FPS watchdog smoothly steps down quality on slow GPUs without visual glitches.
- [x] Audit WebGL resource cleanup and memory leaks on `newValley()` / reset / resize (`src/game/game.js`, `src/core/post.js`, `src/world/`): ensure render targets, geometries, materials, textures, event listeners, and `setTimeout`/`setInterval` timers are properly disposed/cleared so long sessions and valley resets never leak GPU or JS memory.
- [x] Audit `tools/build.mjs`, `tools/release.mjs`, and `.gitignore`: ensure `release/` is gitignored, check asset sizes in `assets/audio/` (the WAV loops are ~1.3 MB total — verify whether any unused assets exist in `assets/` and document/keep the zip well under CrazyGames size limits).

## P4 — Automated Quality Gate & Final Verification

- [ ] Expand `tools/test-unit.mjs` with regression tests covering save/restore round-trip, job/plot progression math, upgrade/economy calculations, and SDK/ad pause state machine, and ensure `npm test && npm run i18n && npm run build && npm run release` all pass cleanly with zero warnings/errors.
- [ ] Note on Analytics: ByteBrew SDK is NOT configured yet because Péter's ByteBrew Game ID / Secret Key are not present in the repo. Do NOT invent credentials; add a concise section in `README.md` documenting where ByteBrew hooks would go once Péter supplies his keys, and run a final full audit of `git status`, `npm run build`, `npm test`, `npm run i18n`.
- [ ] `package.json` defines `npm run smoke` but `tools/smoke.mjs` does not exist (the command crashes with MODULE_NOT_FOUND). Add a headless boot smoke test using the installed `playwright-core` (reuse the launch flags from `tools/shot.mjs`, serve via `tools/serve.mjs`) that boots `index.html`, plays ~10 s (enter the excavator, scoop, open/close Pause, Settings and Shop with `Esc`, resize to 900×510 and 390×844), and fails on any console error, page error or unhandled rejection; when no Chromium binary is installed it must print a clear skip message and exit 0. Verify: `npm run smoke` exits 0 with zero errors on a machine with Chromium, and exits 0 with a skip notice without it.
