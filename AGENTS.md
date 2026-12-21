# Hardhat Valley — Agent Guidelines (CrazyGames Launch Quality)

You are working on **Hardhat Valley**, a 3D browser construction simulator (Three.js + esbuild) being prepared for **CrazyGames submission and launch**.

**Quality, polish, performance, and player retention are critical.**
CrazyGames QA rejects games with rough edges, console errors, broken mobile/iframe layouts, or SDK issues — and Day-1 retention and average playtime depend heavily on the **first 10 seconds** feeling immediately fun, clear, responsive, and smooth.

## Architecture & Commands

- Source: `src/` (ES modules, Three.js bundled via esbuild), `index.html`, `style.css`, `assets/`
- Built bundle: `build/game.js` (committed to repo; always rebuild after changing `src/`)
- Languages: English (default) + `de`, `es`, `fr`, `it`, `pt` in `src/lang/`. Every new/changed user-facing `t(...)` string MUST be kept in sync across all 5 translation files.
- Verification commands (run after every code change):
  - `npm run build` — bundles `src/main.js` -> `build/game.js`
  - `npm test` — unit tests (`tools/test-unit.mjs`)
  - `npm run i18n` — verifies all 5 translation files have 100% key coverage
  - `npm run release` — verifies CrazyGames zip packaging (delete `release/` afterwards or ensure it stays gitignored)

## Non-Negotiable CrazyGames Requirements

1. **Zero console errors or unhandled promise rejections** at boot, during gameplay, on resize, on tab switch, during ads, or on reset.
2. **CrazyGames SDK v3 compliance (`src/core/sdk.js`, `src/game/game.js`):**
   - `loadingStart()` / `loadingStop()` called once cleanly around boot.
   - `gameplayStart()` / `gameplayStop()` called accurately (active gameplay vs menus/pause/ads).
   - `happytime()` on genuine celebratory moments (e.g., plot handover, rank up, valley completion).
   - Respect `sdk.game.settings.muteAudio` and settings change listener.
   - Mute audio and pause gameplay cleanly during `midgame` AND `rewarded` ads (`adStarted` -> pause + mute; `adFinished`/`adError` -> unmute + restore pause state).
   - Suspend audio and pause cleanly on `visibilitychange` (hidden) and `window.blur`.
   - Zero external links, zero `window.open`, zero third-party CDNs (only CrazyGames SDK v3 script in `index.html`).
3. **CC BY 4.0 attribution preserved:** `Oculus Audio Pack 01` CC BY 4.0 credit must remain intact in both `CREDITS.md` and the in-game Credits modal (`src/ui/menus.js`).
4. **No fake credentials or keys:** Never invent ByteBrew keys, analytics tokens, or API keys. (Note: ByteBrew is not configured yet and needs Péter's own credentials before integration.)
5. **Performance & Stability (60 FPS target):**
   - Watch draw calls, shadow map updates, per-frame heap allocations (`new THREE.Vector3`, closures, DOM thrashing), and GPU resource disposal on reset / new valley.
   - Keep `release/hardhat-valley-crazygames.zip` lean (currently ~10 MB; avoid bloat).
6. **Responsive HUD & Controls:**
   - Desktop fullscreen, CrazyGames embedded frame (~900×510), tablet, mobile landscape, AND mobile portrait must have **zero overlapping panels/buttons** and comfortable hit targets.
   - Never break keyboard, gamepad, or touch controls.

7. **AAA Browser Graphics & Visual Polish:**
   - Aim for an immediately screenshot-worthy, CrazyGames-thumbnail-ready 3D look in the first 10 seconds: procedural PBR normal/roughness surface detail on machinery/concrete/asphalt/wood/dirt (no flat plastic), warm golden-hour directional sunlight + hemisphere bounce + crisp soft shadows + atmospheric depth haze + tuned ACESFilmic tone mapping (`src/world/sky.js`, `src/core/post.js`), juicy instanced/pooled dust/dirt/exhaust/spark particles + subtle camera micro-shake (`src/game/dirt.js`, `src/core/camera.js`), detailed animated hero vehicles (hydraulics, rotating emissive amber beacons, working headlights, progressive grime), and rich living valley worksite scenery (`src/world/props.js`, `src/world/foliage.js`).
   - Always scale expensive effects cleanly across `Low / Medium / High` presets and the FPS watchdog (`src/core/gpu.js`) so desktop looks AAA while weaker laptops and mobile stay smooth.

## Git & Workflow Discipline

- Always stay on the current branch (`crazygames-polish`). Never force-push, never rebase, never switch branches.
- Keep commits focused, atomic, and clean. Rebuild `build/game.js` whenever `src/` changes, and include it in the commit.
- Run `npm run build && npm test && npm run i18n` before committing.
- Only mark a task `- [x]` in `TASKS.md` when it is fully implemented and verified.
