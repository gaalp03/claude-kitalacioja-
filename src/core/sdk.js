// CrazyGames HTML5 SDK v3 wrapper. Every call is a safe no-op when the SDK is missing or disabled,
// so the same build runs on CrazyGames, locally and on any other host.

export class Sdk {
  constructor() {
    this.sdk = null;
    this.env = 'none';
    this.settingsListeners = [];
    this.gameplay = false;
    this.adRunning = false;
    this.systemInfo = null;
    this.user = null;
  }

  async init(timeoutMs = 2500) {
    const cg = window.CrazyGames && window.CrazyGames.SDK;
    if (!cg) return this;
    const timeout = new Promise((res) => setTimeout(() => res('timeout'), timeoutMs));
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
        try {
          cg.game.addSettingsChangeListener((s) => this.settingsListeners.forEach((f) => f(s)));
        } catch (_) { /* ignore */ }
      }
    } catch (e) {
      console.warn('CrazyGames SDK init failed', e);
    }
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

  locale() {
    try { return this.systemInfo && this.systemInfo.locale; } catch (_) { return null; }
  }

  loadingStart() { this._call(() => this.sdk.game.loadingStart()); }
  loadingStop() { this._call(() => this.sdk.game.loadingStop()); }

  gameplayStart() {
    if (this.gameplay) return;
    this.gameplay = true;
    this._call(() => this.sdk.game.gameplayStart());
  }
  gameplayStop() {
    if (!this.gameplay) return;
    this.gameplay = false;
    this._call(() => this.sdk.game.gameplayStop());
  }
  happytime() { this._call(() => this.sdk.game.happytime()); }

  // type: 'midgame' | 'rewarded'. Resolves true when the ad finished (reward may be given).
  requestAd(type, hooks = {}) {
    return new Promise((resolve) => {
      if (!this.sdk) { resolve(false); return; }
      let done = false;
      const finish = (ok) => {
        if (done) return;
        done = true;
        this.adRunning = false;
        hooks.end && hooks.end();
        resolve(ok);
      };
      try {
        this.sdk.ad.requestAd(type, {
          adStarted: () => { this.adRunning = true; hooks.start && hooks.start(); },
          adFinished: () => finish(true),
          adError: () => finish(false),
        });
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
    try { return window.localStorage.getItem(key); } catch (_) { return null; }
  }
  setItem(key, value) {
    if (this.sdk) {
      try { this.sdk.data.setItem(key, value); return; } catch (_) { /* fall back */ }
    }
    try { window.localStorage.setItem(key, value); } catch (_) { /* storage full or blocked */ }
  }
  removeItem(key) {
    if (this.sdk) {
      try { this.sdk.data.removeItem(key); } catch (_) { /* ignore */ }
    }
    try { window.localStorage.removeItem(key); } catch (_) { /* ignore */ }
  }

  _call(fn) {
    if (!this.sdk) return;
    try { fn(); } catch (e) { /* the SDK throws when disabled; ignore */ }
  }
}
