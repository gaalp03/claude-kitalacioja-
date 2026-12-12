// Contracts: which plot is being built, what has to be done next, and the money.
import * as THREE from 'three';
import { Plot } from './plot.js';
import { PLOTS, ZONES } from '../world/layout.js';
import { clamp, formatMoney } from '../core/util.js';

export const PRICES = {
  spoilPerM3: 45,
  pitDone: 1500,
  slabDone: 1800,
  element: 300,
  perfect: 200,
};

export class Jobs {
  constructor(game) {
    this.game = game;
    this.plots = PLOTS.map((d, i) => new Plot(game, d, i));
    this.current = 0;
    this.money = 0;
    this.earned = 0;
    this.stats = { dug: 0, hauled: 0, poured: 0, lifted: 0, perfect: 0, built: 0 };
    this.cycle = 0;
    this.notifiedWaste = false;
    this._measureT = 0;
  }

  get plot() {
    return this.plots[this.current] || null;
  }

  start() {
    const p = this.plot;
    if (p && p.state === 'locked') p.startDig();
  }

  plotNear(x, z) {
    for (const p of this.plots) if (p.inLot(x, z, 6)) return p;
    return null;
  }

  inSpoilYard(x, z, margin = 0) {
    const s = ZONES.spoil;
    return Math.abs(x - s.x) < s.w / 2 + margin && Math.abs(z - s.z) < s.d / 2 + margin;
  }

  // ---------- events ----------
  onDeposit(x, z, vol) {
    // a load tipped right at the yard's edge still counts
    if (this.inSpoilYard(x, z, 4)) {
      const p = this.plot;
      if (p && p.state === 'dig') p.spoil += vol;
      this.stats.hauled += vol;
      this._spoilPay = (this._spoilPay || 0) + vol * PRICES.spoilPerM3;
      this._spoilVol = (this._spoilVol || 0) + vol;
      this._spoilT = 0.6;
      this._spoilPos = { x, y: this.game.world.terrain.heightAt(x, z), z };
    }
  }

  onDug(vol, at) {
    this.stats.dug += vol;
    // soil taken out of the pit counts toward it, even if some falls back in later
    const p = this.plot;
    if (p && p.state === 'dig' && at && p.inPit(at.x, at.z, 0.6)) p.dugVol = (p.dugVol || 0) + vol;
  }

  onPoured(plot, vol) {
    this.stats.poured += vol;
  }

  onConcreteWasted(vol) {
    if (!this.notifiedWaste && vol > 0) {
      this.notifiedWaste = true;
      this.game.hint('Concrete is landing outside the formwork - aim the chute with Q / E.');
    }
  }

  pickupCandidate(hook) {
    let best = null, bd = 3;
    for (const p of this.plots) {
      for (const el of p.elements) {
        if (el.state !== 'laydown' && el.state !== 'free') continue;
        if (p.phases[p.phaseIndex] && !p.phases[p.phaseIndex].elements.includes(el.e)) continue;
        const c = Math.cos(el.yaw), s = Math.sin(el.yaw);
        const l = el.built.lift;
        const lx = el.pos.x + l.x * c + l.z * s, ly = el.pos.y + l.y, lz = el.pos.z - l.x * s + l.z * c;
        const dh = Math.hypot(hook.x - lx, hook.z - lz);
        const dv = hook.y - ly;
        if (dv < -0.6 || dv > 3.2 || dh > 1.6) continue;
        // prefer the closest lug, and the top of a stack
        const score = Math.hypot(dh, dv * 0.6);
        if (score < bd) { bd = score; best = el; el.plot = p; }
      }
    }
    return best;
  }

  onHook(el) {
    const p = el.plot;
    if (p) p.removeCollider(el);
    if (p) for (const o of p.elements) if (o !== el && o.ghost && o.state !== 'placed') o.ghost.visible = false;
    if (el.ghost) el.ghost.visible = true;
    this.game.audio?.play('uiTick', { volume: 0.5 });
  }

  onRelease(el) {
    const p = el.plot;
    if (!p) { el.state = 'free'; return; }
    const chk = p.checkSlot(el);
    if (chk.ok) {
      p.place(el, chk.perfect);
      this.stats.lifted++;
      let amount = PRICES.element;
      if (chk.perfect) { amount += PRICES.perfect; this.stats.perfect++; }
      this.pay(amount, chk.perfect ? 'Perfect fit!' : 'Element set', el.pos);
      this.game.audio?.play(chk.perfect ? 'perfect' : 'placed', { volume: 0.8 });
      this.game.audio?.play('panelDown', { pos: el.pos, volume: 0.9 });
      this.game.rig.shake = 0.3;
    } else {
      el.state = 'free';
      p.addCollider(el);
      if (el.ghost) el.ghost.visible = false;
      if (chk.dist < 2.5) this.game.hint(chk.dyaw > 0.22 ? 'Not quite - turn the load with Q / E to match the blue outline.' : 'Not quite - line it up with the blue outline.');
    }
  }

  payMultiplier() {
    return 1 + 0.25 * (this.cycle || 0);
  }

  pay(amount, reason, pos = null) {
    amount = Math.round(amount * this.payMultiplier());
    this.money += amount;
    this.earned += amount;
    this.game.hud?.toast('+' + formatMoney(amount), reason, 'money');
    if (pos) this.game.hud?.floatMoney(amount, pos);
    if (amount >= 250) this.game.hud?.coinBurst(amount);
    this.game.audio?.play('cash', { volume: 0.6 });
    this.game.save?.mark();
  }

  // ---------- per-frame ----------
  update(dt) {
    const p = this.plot;
    if (this._spoilT > 0) {
      this._spoilT -= dt;
      if (this._spoilT <= 0 && this._spoilPay > 0) {
        this.pay(this._spoilPay, (this._spoilVol || 0).toFixed(1) + ' m³ of spoil delivered', this._spoilPos);
        this._spoilPay = 0;
        this._spoilVol = 0;
      }
    }
    if (!p) return;
    switch (p.state) {
      case 'dig': {
        this._measureT -= dt;
        if (this._measureT <= 0) {
          this._measureT = 0.25;
          p.measurePit();
        }
        if (p.dug >= p.digTarget && p.spoil >= p.spoilTarget - 0.05) {
          this.stats.pits = (this.stats.pits || 0) + 1;
          this.pay(PRICES.pitDone, 'Foundation pit finished');
          p.startPour();
          this.game.hud?.banner('Pit done!', 'The crew levelled the floor, cleared the heaps and set up the formwork. Bring concrete from the plant.');
          this.game.audio?.play('stageDone', { volume: 0.8 });
          this.game.save?.mark(true);
        }
        break;
      }
      case 'pour':
        p.updatePour(dt);
        if (p.poured >= p.pourTarget) {
          p.startCure();
          this.game.audio?.play('stageDone', { volume: 0.8 });
        }
        break;
      case 'cure':
        p.cureTimer += dt;
        p.updatePour(dt);
        if (p.cureTimer > 2.5) {
          p.finishSlab();
          this.pay(PRICES.slabDone, 'Slab poured');
          this.requestDelivery(p, 0);
          this.game.save?.mark(true);
        }
        break;
      case 'delivery':
        break;
      case 'finish':
        if (p.updateFinish(dt)) this.completePlot(p);
        break;
      case 'done':
      case 'locked':
        break;
      default: {
        // element phases
        if (p.remaining() === 0) {
          if (p.phaseIndex + 1 < p.phases.length) {
            this.requestDelivery(p, p.phaseIndex + 1);
            this.game.audio?.play('stageDone', { volume: 0.8 });
          } else {
            p.startFinish();
            this.game.audio?.play('stageDone', { volume: 0.8 });
          }
          this.game.save?.mark(true);
        }
      }
    }
  }

  requestDelivery(p, idx) {
    p.state = 'delivery';
    p.pendingPhase = idx;
    const what = p.phases[idx].title.toLowerCase().replace('set the ', '');
    this.game.hud?.banner('Delivery on its way', 'The supplier is bringing the ' + what + '.', 3.5);
    const arrive = () => {
      p.startElements(idx);
      this.game.hud?.banner('Delivery!', 'The ' + what + ' have arrived. Set them with the crane.');
      this.game.save?.mark(true);
    };
    if (this.game.delivery) this.game.delivery.dispatch(p, arrive);
    else arrive();
  }

  completePlot(p) {
    p.state = 'done';
    this.stats.built++;
    const pay = p.design.pay;
    this.pay(pay, p.def.name + ' handed over');
    this.game.meta?.onHouseBuilt(Math.round(pay * this.payMultiplier()));
    this.game.onPlotComplete?.(p, pay);
    // next plot
    this.current++;
    if (this.current >= this.plots.length) {
      this.current = this.plots.length; // valley complete
    } else {
      this.plot.startDig();
    }
    this.game.save?.mark(true);
  }

  // Objective list for the HUD.
  objectives() {
    const p = this.plot;
    if (!p) return { title: 'Valley complete!', sub: 'Every plot is built. Thanks for the hard work!', items: [] };
    const items = [];
    let title = 'Plot ' + p.id + ' · ' + p.def.name, sub = '';
    switch (p.state) {
      case 'dig':
        sub = 'Dig the foundation pit and haul the spoil away';
        items.push({ text: 'Dig the pit (orange area)', progress: clamp(p.dug / p.digTarget, 0, 1), label: Math.round(clamp(p.dug / p.digTarget, 0, 1) * 100) + '%' });
        items.push({ text: 'Haul spoil to the Spoil Yard', progress: clamp(p.spoil / p.spoilTarget, 0, 1), label: p.spoil.toFixed(1) + ' / ' + p.spoilTarget + ' m³' });
        break;
      case 'pour':
        sub = 'Load concrete at the plant and pour the slab';
        items.push({ text: 'Pour the slab', progress: clamp(p.poured / p.pourTarget, 0, 1), label: p.poured.toFixed(1) + ' / ' + p.pourTarget + ' m³' });
        break;
      case 'delivery':
        sub = 'The prefab elements are on their way…';
        items.push({ text: 'Delivery truck', progress: this.game.delivery ? this.game.delivery.progress() : 1, label: '' });
        break;
      case 'cure':
        sub = 'The slab is curing…';
        items.push({ text: 'Curing', progress: clamp(p.cureTimer / 2.5, 0, 1), label: '' });
        break;
      case 'finish':
        sub = 'The finishing crew is at work…';
        items.push({ text: 'Finishing', progress: clamp(p.finishTimer / 2.2, 0, 1), label: '' });
        break;
      default: {
        const ph = p.phases[p.phaseIndex];
        if (ph) {
          sub = ph.title + ' with the crane';
          const act = p.activeElements();
          const done = act.filter((e) => e.state === 'placed').length;
          items.push({ text: ph.title, progress: done / act.length, label: done + ' / ' + act.length });
        }
      }
    }
    return { title, sub, items };
  }

  // Where the player should go next (for the waypoint arrow).
  waypoint() {
    const p = this.plot;
    const g = this.game;
    if (!p) return null;
    const a = g.active;
    if (p.state === 'dig') {
      if (a && a.type === 'truck' && a.heap.volume() > Math.max(1, Math.min(4, p.spoilTarget - p.spoil - 0.3))) return { x: ZONES.spoil.x, z: ZONES.spoil.z, label: 'Spoil Yard' };
      return { x: p.def.x, z: p.def.z, label: 'Pit' };
    }
    if (p.state === 'pour') {
      if (a && a.type === 'mixer' && a.load < 0.5) return { x: 50, z: 44, label: 'Concrete Plant' };
      return { x: p.def.x, z: p.def.z, label: 'Formwork' };
    }
    if (p.state === 'cure' || p.state === 'finish') return null;
    if (p.state === 'delivery') {
      const d = this.game.delivery;
      return d && d.root.visible ? { x: d.pos.x, z: d.pos.z, label: 'Delivery' } : null;
    }
    // element phases: crane at the plot
    if (!a || a.type !== 'crane') return { x: p.def.x, z: p.def.z, label: p.def.name };
    if (a.load) return { x: a.load.slot.x, z: a.load.slot.z, y: a.load.slot.y, label: 'Target' };
    const next = p.activeElements().find((e) => e.state !== 'placed');
    if (next) return { x: next.pos.x, z: next.pos.z, y: next.pos.y + next.built.lift.y, label: 'Next element' };
    return null;
  }

  serialize() {
    return { cur: this.current, money: this.money, earned: this.earned, stats: this.stats, cycle: this.cycle, plots: this.plots.map((p) => p.serialize()) };
  }

  restore(s) {
    if (!s) return;
    this.money = s.money || 0;
    this.earned = s.earned || 0;
    this.stats = Object.assign(this.stats, s.stats || {});
    this.current = s.cur || 0;
    this.cycle = s.cycle || 0;
    (s.plots || []).forEach((ps, i) => {
      const p = this.plots[i];
      if (!p || !ps) return;
      p.spoil = ps.sp || 0;
      p.dugVol = ps.dv || 0;
      p.poured = ps.po || 0;
      const st = ps.st;
      if (st === 'done') {
        // rebuild the finished house instantly
        this.fastForward(p, ps, true);
      } else if (st === 'dig') {
        p.startDig();
      } else if (st === 'pour' || st === 'cure') {
        p.startPour();
        p.updatePour(0);
      } else if (st && st !== 'locked') {
        this.fastForward(p, ps, false);
      }
    });
  }

  // Recreate a plot's state from a save (slab + placed elements, optionally finished).
  fastForward(p, ps, finished) {
    const spoil = p.spoil;
    p.startPour();
    p.poured = p.pourTarget;
    p.updatePour(0);
    p.finishSlab();
    p.spoil = spoil;
    const target = finished ? p.phases.length : Math.max(0, ps.ph);
    const flags = ps.el || [];
    let idx = 0;
    for (let i = 0; i <= Math.min(target, p.phases.length - 1); i++) {
      p.startElements(i);
      for (const el of p.activeElements()) {
        const placed = finished || i < target || flags[idx];
        if (placed) p.place(el, !!(ps.pf && ps.pf[idx]));
        idx++;
      }
      if (i === target && !finished) break;
    }
    if (finished) {
      p.startFinish();
      p.finishTimer = 0.6;
      p.updateFinish(0);
      p.state = 'done';
    }
  }
}
