// CrazyGames HTML5 SDK v3 wrapper. Every call is a safe no-op when the SDK is missing or disabled,
// so the same build runs on CrazyGames, locally and on any other host.

export class Sdk {
  constructor() {
    this.sdk = null;
    this.env = 'none';
    this.settingsListeners = [];
    this.gameplay = false;
    this.gameplayWanted = undefined;
    this.loadingState = null; // null | 'loading' | 'done'
    this.adRunning = false;
    this.systemInfo = null;
    this.user = null;
  }

  dispose() {
    this._stopGameplayNow();
    this.settingsListeners.length = 0;
    try { this.sdk?.game.removeSettingsChangeListener?.(this.settingsHandler); } catch (_) { /* unavailable */ }
  }

  // On CrazyGames (always in a frame) init() also fetches a signed-in player's cloud save. That can take
  // seconds on a slow connection and starting without it shows a new career, so wait for it there; the
  // SDK gives up by itself. A page of its own is not on CrazyGames and is not held up.
  async init(timeoutMs = window.parent && window.parent !== window ? 20000 : 2500) {
    const cg = window.CrazyGames && window.CrazyGames.SDK;
    if (!cg) return this;
    let timer;
    const timeout = new Promise((res) => timer = setTimeout(() => res('timeout'), timeoutMs));
    try {
      const r = await Promise.race([cg.init().then(() => 'ok'), timeout]);
      this.env = cg.environment || 'uninitialized';
      if (r === 'timeout' && this.env !== 'crazygames' && this.env !== 'local') {
        // off-platform the SDK waits ~7 s before disabling itself; don't wait for it
        cg.init().then(() => { this.env = cg.environment; }).catch(() => {});
        return this;
      }
      if (this.env === 'crazygames' || this.env === 'local') {
        this.sdk = cg;
        try { this.systemInfo = cg.user && cg.user.systemInfo; } catch (_) { /* ignore */ }
        // signed-in player (null for guests); never holds up the boot
        try { cg.user.getUser().then((u) => { this.user = u || null; }).catch(() => {}); } catch (_) { /* ignore */ }
        try {
          this.settingsHandler = (s) => this.settingsListeners.forEach((f) => f(s));
          cg.game.addSettingsChangeListener(this.settingsHandler);
        } catch (_) { /* ignore */ }
      }
    } catch (e) {
      console.warn('CrazyGames SDK init failed', e);
    } finally { clearTimeout(timer); }
    return this;
  }

  get active() {
    return !!this.sdk;
  }

  get muteAudio() {
    try { return !!(this.sdk && this.sdk.game.settings && this.sdk.game.settings.muteAudio); } catch (_) { return false; }
  }

  onSettings(fn) {
    this.settingsListeners.push(fn);
  }

  deviceType() {
    try { return this.systemInfo && this.systemInfo.device && this.systemInfo.device.type; } catch (_) { return null; }
  }

  username() {
    const n = this.user && this.user.username;
    return typeof n === 'string' && n.trim() ? n.trim().slice(0, 24) : null;
  }

  locale() {
    try { return this.systemInfo && this.systemInfo.locale; } catch (_) { return null; }
  }

  // loadingStart()/loadingStop() go out exactly once each, in order, however often boot
  // (or an error path) calls them. Gameplay events wait until loading has stopped.
  loadingStart() {
    if (this.loadingState) return;
    this.loadingState = 'loading';
    this._call(() => this.sdk.game.loadingStart());
  }
  loadingStop() {
    if (this.loadingState !== 'loading') return;
    this.loadingState = 'done';
    this._call(() => this.sdk.game.loadingStop());
    if (this.gameplayWanted !== undefined) this._wantGameplay(this.gameplayWanted);
  }
  get loading() {
    return this.loadingState === 'loading';
  }

  // Opening and closing a menu quickly would fire start/stop pairs faster than the platform
  // accepts (it throttles and logs errors), so the wanted state settles for a moment first.
  // Whatever the order of calls, the platform only ever sees strictly alternating
  // start/stop events, never a start while loading or while an ad is on screen.
  gameplayStart() { this._wantGameplay(true); }
  gameplayStop() { this._wantGameplay(false); }
  _wantGameplay(on) {
    if (this.gameplayWanted === !!on && this._gpT != null) return;
    this.gameplayWanted = !!on;
    clearTimeout(this._gpT);
    this._gpT = null;
    if (this.loading) return; // re-applied by loadingStop()
    if (this.gameplayWanted === this.gameplay) return; // nothing to send
    if (this.gameplayWanted && this.adRunning) return; // re-applied when the ad ends
    // the very first start goes out at once; later changes wait until they have settled
    // and at least 1.1 s after the previous call
    if (this._lastGp === undefined) return this._applyGameplay();
    const wait = Math.max(350, 1100 - (performance.now() - this._lastGp));
    this._gpT = setTimeout(() => { this._gpT = null; this._applyGameplay(); }, wait);
  }
  _applyGameplay() {
    const on = !!this.gameplayWanted;
    if (on === this.gameplay || this.loading || (on && this.adRunning)) return;
    this.gameplay = on;
    this._lastGp = performance.now();
    this._call(() => (on ? this.sdk.game.gameplayStart() : this.sdk.game.gameplayStop()));
  }
  // An ad takes over the screen right now: stop gameplay without waiting for the settle delay.
  _stopGameplayNow() {
    clearTimeout(this._gpT);
    this._gpT = null;
    this.gameplayWanted = false;
    if (this.gameplay) this._applyGameplay();
  }

  // Celebrations close together (a plot handover that also ranks the player up) count once.
  happytime() {
    const now = performance.now();
    if (this._lastHappy !== undefined && now - this._lastHappy < 2000) return;
    this._lastHappy = now;
    this._call(() => this.sdk.game.happytime());
  }

  // type: 'midgame' | 'rewarded'. Resolves true when the ad finished (reward may be given).
  requestAd(type, hooks = {}) {
    return new Promise((resolve) => {
      if (!this.sdk) { resolve(false); return; }
      let done = false;
      const finish = (ok) => {
        if (done) return;
        done = true;
        const wasRunning = this.adRunning;
        this.adRunning = false;
        try { hooks.end && hooks.end(); } catch (e) { console.warn('ad end hook failed', e); }
        // a start held back during the ad goes out now (after the usual settle delay)
        if (wasRunning && this.gameplayWanted && !this.gameplay) this._wantGameplay(true);
        resolve(ok);
      };
      try {
        const request = this.sdk.ad.requestAd(type, {
          adStarted: () => {
            if (done || this.adRunning) return;
            this.adRunning = true;
            this._stopGameplayNow();
            try { hooks.start && hooks.start(); } catch (e) { console.warn('ad start hook failed', e); }
          },
          adFinished: () => finish(true),
          adError: () => finish(false),
        });
        request?.catch?.(() => finish(false));
      } catch (e) {
        finish(false);
      }
    });
  }

  async hasAdblock() {
    if (!this.sdk) return false;
    try { return await this.sdk.ad.hasAdblock(); } catch (_) { return false; }
  }

  // data module (cloud save for signed-in players, local storage otherwise)
  getItem(key) {
    if (this.sdk) {
      try { return this.sdk.data.getItem(key); } catch (_) { /* fall back */ }
    }
    return this.getLocalItem(key);
  }
  // the copy setItem() leaves in local storage when the data module rejects a write
  getLocalItem(key) {
    try { return window.localStorage.getItem(key); } catch (_) { return null; }
  }
  // Returns true when the data module took the value, false when only local storage did (always so
  // off-platform). Throws like localStorage when neither did, so the caller can keep it and retry.
  setItem(key, value) {
    if (this.sdk) {
      try { this.sdk.data.setItem(key, value); return true; } catch (_) { /* fall back */ }
    }
    window.localStorage.setItem(key, value);
    return false;
  }
  removeItem(key) {
    if (this.sdk) {
      try { this.sdk.data.removeItem(key); } catch (_) { /* ignore */ }
    }
    try { window.localStorage.removeItem(key); } catch (_) { /* ignore */ }
  }

  _call(fn) {
    if (!this.sdk) return;
    try { fn()?.catch?.(() => {}); } catch (e) { /* the SDK throws when disabled; ignore */ }
  }
}
