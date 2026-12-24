// Beállítások: célok, edzésjelzések, biztonsági mentés.
import { html, useRef, useState } from '../vendor/preact-htm.js';
import { UNITS, today, isKey } from './logic.js';
import { update, replace, getState, defaults, exportText, parseBackup, session, LIMITS } from './store.js';
import { Stepper, Row, Switch, toast, confirmBox, buzz } from './ui.js';
import { unlockAudio, goBeep } from './sound.js';

// Beágyazott keretben a böngésző tiltja a letöltést, ott csak a másolás működik.
const framed = self !== top;
const fileName = () => `rutin30-${today()}.json`;

async function shareOrDownload() {
  const file = new File([exportText()], fileName(), { type: 'application/json' });
  // Telefonon a megosztó lapról egyből Fájlokba vagy Drive-ba menthető.
  if (matchMedia('(pointer: coarse)').matches && navigator.canShare?.({ files: [file] })) {
    try {
      await navigator.share({ files: [file] });
      return;
    } catch (e) {
      if (e.name === 'AbortError') return;
    }
  }
  const a = document.createElement('a');
  a.href = URL.createObjectURL(file);
  a.download = file.name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 10000);
  toast('Mentés letöltve');
}

async function copy() {
  try {
    await navigator.clipboard.writeText(exportText());
    toast('Adatok a vágólapon');
  } catch {
    toast('A böngésző nem engedte a másolást');
  }
}

function Backup() {
  const input = useRef();
  const [paste, setPaste] = useState(null);
  const load = async text => {
    let next;
    try { next = parseBackup(text); } catch (e) { return toast(e.message); }
    const ok = await confirmBox({
      title: 'Betöltöd a mentést?',
      text: `${Object.keys(next.days).length} nap és ${Object.keys(next.measures).length} mérés van benne. A mostani adatokat felülírja.`,
      ok: 'Betöltés',
    });
    if (!ok) return;
    const before = getState();
    replace(next);
    setPaste(null);
    toast('Mentés betöltve', () => replace(before));
  };
  const pick = async e => {
    const file = e.target.files[0];
    e.target.value = '';
    if (file) load(await file.text());
  };
  return html`
    <section class="card">
      <header><h2>Biztonsági mentés</h2></header>
      ${!framed && html`<button type="button" class="btn" onClick=${shareOrDownload}>Exportálás fájlba</button>`}
      <button type="button" class="btn" onClick=${copy}>Másolás vágólapra</button>
      <button type="button" class="btn" onClick=${() => input.current.click()}>Importálás fájlból</button>
      <input ref=${input} id="import-file" type="file" accept=".json,application/json" hidden onChange=${pick} />
      ${paste === null
        ? html`<button type="button" class="btn" onClick=${() => setPaste('')}>Importálás szövegből</button>`
        : html`<label class="paste">Illeszd be a mentett szöveget
            <textarea id="import-text" rows="4" value=${paste} onInput=${e => setPaste(e.target.value)}></textarea></label>
          <button type="button" class="btn primary" disabled=${!paste.trim()} onClick=${() => load(paste)}>Betöltés</button>`}
    </section>`;
}

export function Settings({ state }) {
  const s = state.settings;
  const set = (k, v) => update(d => { d.settings[k] = v; });
  const field = (key, label, props, hint) => html`
    <${Row} label=${label} hint=${hint}><${Stepper} id=${`set-${key}`} label=${label} value=${s[key]} onChange=${v => set(key, v)}
      min=${LIMITS[key][0]} max=${LIMITS[key][1]} ...${props} /><//>`;

  const resetSettings = () => {
    const before = getState();
    update(d => { d.settings = { ...defaults().settings, startDate: d.settings.startDate }; });
    toast('Alapbeállítások visszaállítva', () => replace(before));
  };
  const wipe = async () => {
    if (!await confirmBox({ title: 'Minden adatot törölsz?', text: 'A napok, mérések, célok és az edzésterv is törlődik.', ok: 'Minden törlése', danger: true })) return;
    const before = getState();
    session.clear();
    replace(defaults());
    toast('Minden adat törölve', () => replace(before));
  };

  return html`
    <div class="view">
      <div class="titlebar"><h1>Beállítások</h1></div>

      <section class="card list">
        ${field('weight', 'Testsúly', { step: 0.5, digits: 1, unit: 'kg' }, 'ebből számol kalóriát')}
        ${Object.entries(UNITS).map(([u, o]) => html`
          <${Row} key=${u} label=${`Séta: ${o.label.toLowerCase()}`}><${Stepper} id=${`goal-${u}`} label=${`Sétacél, ${o.unit}`} value=${s.walkGoal[u]}
            onChange=${v => update(d => { d.settings.walkGoal[u] = v; })} step=${o.step} min=${o.step} max=${o.max} digits=${o.digits} /><//>`)}
        ${field('waterGoal', 'Víz', { step: 250, unit: 'ml' })}
        ${field('glass', 'Egy pohár', { step: 50, unit: 'ml' })}
        ${field('sleepGoal', 'Alvás legalább', { step: 0.5, digits: 1, unit: 'óra' })}
        ${field('weeklyWorkouts', 'Edzés hetente', {})}
        ${field('dayGoal', 'Teljesített nap', {}, 'ennyi pipa kell a 6-ból')}
        <${Row} label="Kezdőnap"><input id="start-date" class="date" type="date" value=${s.startDate} max=${today()}
          onChange=${e => isKey(e.target.value) && e.target.value <= today() && set('startDate', e.target.value)} /><//>
      </section>

      <section class="card list">
        <${Switch} id="sound" label="Hangjelzés edzéskor" checked=${s.sound} onChange=${v => { set('sound', v); if (v) { unlockAudio(); goBeep(); } }} />
        <${Switch} id="vibrate" label="Rezgés" checked=${s.vibrate} onChange=${v => set('vibrate', v)} />
      </section>

      <${Backup} />

      <section class="card">
        <header><h2>Visszaállítás</h2></header>
        <button type="button" class="btn" onClick=${resetSettings}>Alapbeállítások</button>
        <button type="button" class="btn danger" onClick=${wipe}>Minden adat törlése</button>
      </section>
    </div>`;
}
