// Mai nap: haladás, séta, víz, kaja, alvás, edzés.
import { html } from '../vendor/preact-htm.js';
import {
  today, addDays, diffDays, toDate, fmt, dayStatus, streak, weekWorkouts, measureDue,
  walkKm, walkKcal, walkIn, UNITS, FOOD, PERIOD, ITEM_COUNT,
} from './logic.js';
import { updateDay, update, replace, getState } from './store.js';
import { Icon, Stepper, Segmented, Tick, cx, buzz, toast } from './ui.js';

const dayName = key => {
  const diff = diffDays(key, today());
  return diff === 0 ? 'Ma' : diff === 1 ? 'Tegnap' : toDate(key).toLocaleDateString('hu-HU', { weekday: 'long' });
};
const liters = ml => fmt(ml / 1000, 2);

// Törlés előtti állapot visszaállítható.
const undoable = (text, fn) => {
  const before = getState();
  fn();
  toast(text, () => replace(before));
};

/* A nap haladása kihúzott mérőszalagként: a tok a százalék, a szalag hossza a megtett rész. */
function Tape({ percent, done }) {
  return html`
    <div class=${cx('tape', percent === 100 && 'full')} role="img" aria-label=${`Napi haladás: ${percent}%, ${done} / ${ITEM_COUNT} kész`}>
      <div class="tape-case"><strong>${percent}<small>%</small></strong></div>
      <div class="tape-track">
        <div class="tape-band" style=${`--p:${Math.max(3, percent)}%`}><i></i></div>
        <div class="tape-scale">${[25, 50, 75].map(n => html`<span key=${n} style=${{ left: `${n}%` }}>${n}</span>`)}</div>
      </div>
    </div>`;
}

function Walk({ dayKey, day, settings, ok }) {
  const unit = settings.walkUnit;
  const u = UNITS[unit];
  const km = walkKm(day.walk);
  const direct = day.walk?.[unit] || 0;
  const set = v => updateDay(dayKey, d => {
    d.walk = { ...d.walk, [unit]: v };
    if (!v) delete d.walk[unit];
    if (!Object.keys(d.walk).length) delete d.walk;
  });
  const toggle = () => ok
    ? undoable('Séta törölve', () => updateDay(dayKey, d => { delete d.walk; }))
    : set(settings.walkGoal[unit]);
  return html`
    <section class="card">
      <header>
        <h2>Séta</h2>
        <p>${km
          ? html`${unit !== 'km' || !direct ? html`≈ ${fmt(km)} km · ` : ''}<b>≈ ${walkKcal(day.walk, settings.weight)} kcal</b>`
          : `Cél: ${fmt(settings.walkGoal[unit])} ${u.unit}`}</p>
        <${Tick} on=${ok} label="Sétacél megvolt" onClick=${toggle} />
      </header>
      <${Stepper} id="walk" wide label="Séta" value=${direct} onChange=${set} step=${u.step} max=${u.max} digits=${u.digits} unit=${u.unit}
        placeholder=${km ? `≈${fmt(walkIn(day.walk, unit), u.digits).replace(/\s/g, '')}` : '0'} />
      <${Segmented} label="Mértékegység" value=${unit} onChange=${v => update(s => { s.settings.walkUnit = v; })}
        options=${Object.entries(UNITS).map(([value, o]) => ({ value, label: o.label }))} />
    </section>`;
}

function Water({ dayKey, day, settings, ok }) {
  const { glass, waterGoal } = settings;
  const water = day.water || 0;
  const count = Math.min(16, Math.ceil(waterGoal / glass));
  const add = ml => { buzz(); updateDay(dayKey, d => { d.water = Math.min(10000, Math.max(0, water + ml)); }); };
  return html`
    <section class="card water">
      <header>
        <h2>Víz</h2>
        <p><b>${liters(water)}</b> / ${liters(waterGoal)} liter</p>
        <${Tick} on=${ok} label="Vízcél megvolt" onClick=${() => ok
          ? undoable('Víz törölve', () => updateDay(dayKey, d => { delete d.water; }))
          : updateDay(dayKey, d => { d.water = waterGoal; })} />
      </header>
      <div class="glasses" aria-hidden="true">
        ${Array.from({ length: count }, (_, i) => html`
          <i key=${i}><b style=${{ transform: `scaleY(${Math.min(1, Math.max(0, (water - i * glass) / Math.min(glass, waterGoal - i * glass)))})` }}></b></i>`)}
      </div>
      <div class="water-buttons">
        <button type="button" class="btn" disabled=${!water} onClick=${() => add(-glass)} aria-label=${`${glass} ml levonása`}><${Icon} name="minus" /></button>
        <button type="button" class="btn blue" onClick=${() => add(glass)}>+${glass} ml</button>
        <button type="button" class="btn" onClick=${() => add(glass * 2)}>+${glass * 2} ml</button>
      </div>
    </section>`;
}

const Food = ({ dayKey, day }) => html`
  <section class="card list" aria-label="Kaja">
    ${FOOD.map(f => html`
      <button type="button" key=${f.id} class=${cx('habit', day[f.id] && 'on')} aria-pressed=${!!day[f.id]}
        onClick=${() => { buzz(); updateDay(dayKey, d => { d[f.id] = !d[f.id]; }); }}>
        <span>${f.label}</span><i class=${cx('tick', day[f.id] && 'on')}><${Icon} name="check" size=${26} /></i>
      </button>`)}
  </section>`;

function Sleep({ dayKey, day, settings, ok }) {
  const set = v => updateDay(dayKey, d => { d.sleep = v; });
  return html`
    <section class="card">
      <header>
        <h2>Alvás</h2>
        <p>Cél: ${fmt(settings.sleepGoal)}–${fmt(settings.sleepGoal + 1)} óra</p>
        <${Tick} on=${ok} label="Alváscél megvolt" onClick=${() => ok
          ? undoable('Alvás törölve', () => set(0))
          : set(settings.sleepGoal)} />
      </header>
      <${Stepper} id="sleep" wide label="Alvás" value=${day.sleep || 0} onChange=${set} step=${0.5} max=${24} digits=${2} unit="óra" />
    </section>`;
}

function Workout({ dayKey, day, state, onStart }) {
  const goal = state.settings.weeklyWorkouts;
  const n = weekWorkouts(state.days, dayKey);
  const isToday = dayKey === today();
  const toggle = () => day.workout
    ? undoable('Edzés törölve', () => updateDay(dayKey, d => { delete d.workout; }))
    : updateDay(dayKey, d => { d.workout = { min: 0, rounds: state.plan.rounds }; });
  return html`
    <section class="card">
      <header>
        <h2>Edzés</h2>
        <p>${isToday ? 'Ezen a héten' : 'Azon a héten'} <b>${n} / ${goal}</b></p>
        <${Tick} on=${!!day.workout} label="Edzés megvolt" onClick=${toggle} />
      </header>
      ${isToday && !day.workout && html`<button type="button" class="btn primary" onClick=${onStart}><${Icon} name="play" /> Edzés indítása</button>`}
    </section>`;
}

export function Today({ state, dayKey, setDay, onStart }) {
  const { settings, days, measures } = state;
  const day = days[dayKey] || {};
  const status = dayStatus(day, settings);
  const now = today();
  const n = streak(days, settings, now);
  const index = diffDays(settings.startDate, dayKey);
  const props = { dayKey, day, settings };
  return html`
    <div class="view">
      <div class="datebar">
        <button type="button" class="round" onClick=${() => setDay(addDays(dayKey, -1))} aria-label="Előző nap"><${Icon} name="left" /></button>
        <div>
          <h1>${dayName(dayKey)}</h1>
          <p>${toDate(dayKey).toLocaleDateString('hu-HU', { month: 'long', day: 'numeric' })}${index >= 0 && ` · ${(index % PERIOD) + 1}. nap / 30`}</p>
        </div>
        <button type="button" class="round" disabled=${dayKey >= now} onClick=${() => setDay(addDays(dayKey, 1))} aria-label="Következő nap"><${Icon} name="right" /></button>
      </div>

      <section class="hero">
        <${Tape} percent=${status.percent} done=${status.done} />
        <div class="hero-line">
          <p><b>${n}</b> napos sorozat</p>
          <p>${status.percent === 100 ? 'Minden megvan' : html`<b>${status.done}</b> / ${ITEM_COUNT} kész`}</p>
        </div>
      </section>

      ${dayKey === now && measureDue(measures, now) === 0 && html`
        <a class="card notice" href="#haladas"><span>Heti mérés: súly és derék</span><${Icon} name="right" /></a>`}

      <${Walk} ...${props} ok=${status.parts.walk >= 1} />
      <${Water} ...${props} ok=${status.parts.water >= 1} />
      <${Food} ...${props} />
      <${Sleep} ...${props} ok=${status.parts.sleep >= 1} />
      <${Workout} ...${props} state=${state} onStart=${onStart} />
    </div>`;
}
