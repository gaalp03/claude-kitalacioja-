// Közös elemek: ikonok, léptető, pipa, értesítés, megerősítő ablak.
import { html, useState, useRef, useEffect } from '../vendor/preact-htm.js';
import { fmt, parseNum } from './logic.js';
import { getState } from './store.js';

export const cx = (...names) => names.filter(Boolean).join(' ');

export function buzz(pattern = 12) {
  if (getState().settings.vibrate) navigator.vibrate?.(pattern);
}

/* ---------- Ikonok (24×24, vonalas) ---------- */

const PATHS = {
  today: 'M4 12.5 9.5 18 20 6.5',
  workout: 'M3 9.5v5M6.5 6.5v11M17.5 6.5v11M21 9.5v5M6.5 12h11',
  progress: 'M4 19V5M4 19h16M8 14.5l3.5-4 3 2.5L20 7',
  settings: 'M4 7h9M17 7h3M4 17h3M11 17h9M15 4.5v5M9 14.5v5',
  check: 'M5 12.5 10 17.5 19.5 7',
  minus: 'M5 12h14',
  plus: 'M5 12h14M12 5v14',
  left: 'M14.5 5 8 12l6.5 7',
  right: 'M9.5 5 16 12l-6.5 7',
  close: 'M6 6l12 12M18 6 6 18',
  pause: 'M8.5 5v14M15.5 5v14',
  play: 'M8 5.5v13l10.5-6.5z',
  sound: 'M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11',
  mute: 'M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM16 9.5l5 5M21 9.5l-5 5',
};
export const Icon = ({ name, size = 24 }) => html`
  <svg class="icon" width=${size} height=${size} viewBox="0 0 24 24" aria-hidden="true"><path d=${PATHS[name]} /></svg>`;

/* ---------- Léptető: − [szám] + ---------- */

// Gépelés közben a nyers szöveget tartja meg, így a tizedesvessző sem ugrik el.
export function Stepper({ id, label, value, onChange, step = 1, min = 0, max = 9999, digits = 0, unit, placeholder, wide }) {
  const [text, setText] = useState(null);
  const clamp = n => Math.min(max, Math.max(min, Number(n.toFixed(2))));
  const nudge = dir => {
    buzz();
    setText(null);
    const base = value || 0;
    // A lépésköz következő kerek értékére ugrik (47 → 50, nem 52).
    const next = dir > 0 ? Math.floor(base / step + 1e-6) * step + step : Math.ceil(base / step - 1e-6) * step - step;
    onChange(clamp(next));
  };
  const type = e => {
    const raw = e.target.value;
    setText(raw);
    const n = parseNum(raw);
    if (n !== null && n >= min && n <= max) onChange(clamp(n));
    else if (raw.trim() === '' && min === 0) onChange(0);
  };
  const blur = () => {
    const n = text === null ? null : parseNum(text);
    if (n !== null) onChange(clamp(n));
    setText(null);
  };
  const shown = text ?? (value ? fmt(value, digits).replace(/\s/g, '') : '');
  return html`
    <div class=${cx('stepper', wide && 'wide')} role="group" aria-label=${label}>
      <button type="button" onClick=${() => nudge(-1)} disabled=${(value || 0) <= min} aria-label=${`${label}: kevesebb`}><${Icon} name="minus" /></button>
      <label>
        <input id=${id} type="text" inputmode=${digits || step % 1 ? 'decimal' : 'numeric'} autocomplete="off" enterkeyhint="done"
          aria-label=${label} placeholder=${placeholder ?? '0'} value=${shown}
          onInput=${type} onBlur=${blur} onFocus=${e => e.target.select()}
          onKeyDown=${e => e.key === 'Enter' && e.target.blur()} />
        ${unit && html`<span>${unit}</span>`}
      </label>
      <button type="button" onClick=${() => nudge(1)} disabled=${(value || 0) >= max} aria-label=${`${label}: több`}><${Icon} name="plus" /></button>
    </div>`;
}

export const Row = ({ label, hint, children }) => html`
  <div class="row"><div class="row-label">${label}${hint && html`<small>${hint}</small>`}</div>${children}</div>`;

export const Segmented = ({ label, options, value, onChange }) => html`
  <div class="segmented" role="group" aria-label=${label}>
    ${options.map(o => html`
      <button type="button" key=${o.value} aria-pressed=${o.value === value} onClick=${() => { buzz(); onChange(o.value); }}>${o.label}</button>`)}
  </div>`;

export const Switch = ({ id, label, checked, onChange }) => html`
  <label class="row switch" for=${id}>
    <span class="row-label">${label}</span>
    <input id=${id} type="checkbox" role="switch" checked=${checked} onChange=${e => { onChange(e.target.checked); buzz(); }} />
    <i aria-hidden="true"></i>
  </label>`;

export const Tick = ({ on, label, onClick }) => html`
  <button type="button" class=${cx('tick', on && 'on')} aria-pressed=${on} aria-label=${label} onClick=${() => { buzz(); onClick(); }}>
    <${Icon} name="check" size=${26} />
  </button>`;

/* ---------- Értesítés visszavonással ---------- */

let showToast = () => {};
export const toast = (text, undo) => showToast({ text, undo });

export function Toaster() {
  const [t, setT] = useState(null);
  showToast = setT;
  useEffect(() => {
    if (!t) return;
    const id = setTimeout(() => setT(null), t.undo ? 7000 : 3000);
    return () => clearTimeout(id);
  }, [t]);
  return html`
    <div class="toaster" role="status">
      ${t && html`<div class="toast">
        <span>${t.text}</span>
        ${t.undo && html`<button type="button" onClick=${() => { t.undo(); setT(null); }}>Visszavonás</button>`}
      </div>`}
    </div>`;
}

/* ---------- Megerősítés ---------- */

let openConfirm = () => Promise.resolve(false);
export const confirmBox = opts => openConfirm(opts);

export function Confirm() {
  const [opts, setOpts] = useState(null);
  const ref = useRef();
  const answer = useRef(() => {});
  openConfirm = o => new Promise(resolve => {
    answer.current = resolve;
    setOpts(o);
  });
  useEffect(() => { if (opts && !ref.current.open) ref.current.showModal(); }, [opts]);
  const close = ok => {
    answer.current(ok);
    ref.current.close();
    setOpts(null);
  };
  return html`
    <dialog ref=${ref} class="confirm" onCancel=${e => { e.preventDefault(); close(false); }} onClick=${e => e.target === ref.current && close(false)}>
      ${opts && html`<div>
        <h2>${opts.title}</h2>
        ${opts.text && html`<p>${opts.text}</p>`}
        <button type="button" class=${cx('btn', opts.danger ? 'danger' : 'primary')} onClick=${() => close(true)}>${opts.ok}</button>
        <button type="button" class="btn" autofocus=${!!opts.danger} onClick=${() => close(false)}>Mégse</button>
      </div>`}
    </dialog>`;
}
