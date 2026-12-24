// Haladás: heti mérés, naptár, grafikonok. A felső léptető mindent ugyanarra a 30 napos körre szűr.
import { html, useState } from '../vendor/preact-htm.js';
import {
  today, toDate, addDays, weekday, fmt, signed, parseNum, dayStatus, bestStreak, walkKm, walkKcal, walkIn, walkRatio,
  periodOf, periodDays, lastMeasure, measureDue, monthlyPace, UNITS, PERIOD,
} from './logic.js';
import { saveMeasure, update, replace, getState, LIMITS } from './store.js';
import { Icon, Stepper, Row, cx, toast, buzz } from './ui.js';
import { LineChart, BarChart } from './charts.js';

const dateText = (key, opts = { month: 'short', day: 'numeric' }) => toDate(key).toLocaleDateString('hu-HU', opts);

function MeasureForm({ measures, settings }) {
  const now = today();
  const [date, setDate] = useState(now);
  const lastW = lastMeasure(measures, 'weight');
  const lastC = lastMeasure(measures, 'waist');
  const [draft, setDraft] = useState({});
  const saved = measures[date] || {};
  // Az utolsó mért értékről indul, így általában elég pár koppintás.
  const weight = draft.weight ?? saved.weight ?? (lastW ? measures[lastW].weight : settings.weight);
  const waist = draft.waist ?? saved.waist ?? (lastC ? measures[lastC].waist : 0);
  const due = measureDue(measures, now);
  const save = () => {
    buzz();
    const before = getState();
    saveMeasure(date, { weight, ...(waist ? { waist } : saved.waist ? { waist: saved.waist } : {}) });
    setDraft({});
    setDate(now);
    toast('Mérés elmentve', () => replace(before));
  };
  return html`
    <section class="card">
      <header>
        <h2>Heti mérés</h2>
        <p>${due ? `${due} nap múlva esedékes` : html`<b>Ma esedékes</b>`}</p>
      </header>
      <${Row} label="Testsúly"><${Stepper} id="m-weight" label="Testsúly" value=${weight} onChange=${v => setDraft({ ...draft, weight: v })}
        step=${0.1} digits=${1} min=${LIMITS.weight[0]} max=${LIMITS.weight[1]} unit="kg" /><//>
      <${Row} label="Derékbőség" hint="köldökmagasságban"><${Stepper} id="m-waist" label="Derékbőség" value=${waist} onChange=${v => setDraft({ ...draft, waist: v && Math.max(LIMITS.waist[0], v) })}
        step=${0.5} digits=${1} min=${0} max=${LIMITS.waist[1]} unit="cm" placeholder="–" /><//>
      <${Row} label="Dátum"><input id="m-date" class="date" type="date" value=${date} max=${now}
        onChange=${e => { setDate(e.target.value && e.target.value <= now ? e.target.value : now); setDraft({}); }} /><//>
      <button type="button" class="btn primary" onClick=${save}>Mérés mentése</button>
    </section>`;
}

function Calendar({ days, state, openDay }) {
  const now = today();
  return html`
    <section class="card">
      <header><h2>Naptár</h2><p>Koppints egy napra a szerkesztéshez</p></header>
      <div class="calendar">
        ${['H', 'K', 'Sze', 'Cs', 'P', 'Szo', 'V'].map(d => html`<span key=${d} class="dow">${d}</span>`)}
        ${days.map((key, i) => {
          const s = dayStatus(state.days[key], state.settings);
          const future = key > now;
          const level = s.percent === 0 ? 0 : Math.min(4, Math.ceil(s.percent / 25));
          const workout = !!state.days[key]?.workout;
          return html`
            <button type="button" key=${key} disabled=${future} onClick=${() => openDay(key)}
              class=${cx('cell', `l${level}`, key === now && 'now')} style=${i === 0 ? { gridColumnStart: weekday(key) + 1 } : null}
              aria-label=${`${dateText(key, { month: 'long', day: 'numeric' })}: ${future ? 'még hátravan' : `${s.percent}%${s.complete ? ', teljesítve' : ''}${workout ? ', edzés' : ''}`}`}>
              <span>${toDate(key).getDate()}</span>
              ${s.complete && html`<${Icon} name="check" size=${18} />`}
              ${workout && html`<em></em>`}
            </button>`;
        })}
      </div>
      <div class="legend">
        <span>0% ${[0, 1, 2, 3, 4].map(l => html`<i key=${l} class=${`l${l}`}></i>`)} 100%</span>
        <span><${Icon} name="check" size=${16} /> teljesítve</span>
        <span><em></em> edzés</span>
      </div>
    </section>`;
}

const Stat = ({ label, value, unit }) => html`<div><dt>${label}</dt><dd>${value}${unit && value !== '–' && html`<small> ${unit}</small>`}</dd></div>`;

// Eltérés az első méréstől + havi ütem a célhoz mérve.
function weightNote(points) {
  const pace = monthlyPace(points);
  if (pace === null) return null;
  const text = `${signed(pace)} kg / hó`;
  if (pace < -2.5) return `${text} · gyorsabb a célnál, egyél kicsit többet`;
  if (pace <= -0.8) return `${text} · a célban`;
  return `${text} · cél: −1–2 kg`;
}

export function Progress({ state, openDay }) {
  const { settings, measures } = state;
  const now = today();
  const current = Math.max(0, periodOf(settings.startDate, now));
  const keys = [...Object.keys(state.days), ...Object.keys(measures)].sort();
  const first = Math.min(0, keys.length ? periodOf(settings.startDate, keys[0]) : 0);
  const [n, setN] = useState(current);
  const period = Math.min(current, Math.max(first, n));
  const days = periodDays(settings.startDate, period);
  const past = days.filter(k => k <= now);

  const series = field => days.filter(k => measures[k]?.[field]).map(key => ({ key, value: measures[key][field] }));
  const weights = series('weight');
  const waists = series('waist');
  const unit = settings.walkUnit;
  const walks = days.map(key => {
    const walk = state.days[key]?.walk;
    return { key, value: walkIn(walk, unit), met: walkRatio(walk, settings.walkGoal) >= 1, km: walkKm(walk), kcal: walkKcal(walk, settings.weight) };
  });
  const walked = walks.filter(w => w.value > 0);
  const inPeriod = Object.fromEntries(past.filter(k => state.days[k]).map(k => [k, state.days[k]]));
  const sum = (list, f) => list.reduce((a, b) => a + f(b), 0);
  const startDay = weights.length ? days.indexOf(weights[0].key) : 0;
  const left = (29 - startDay) / PERIOD;
  const band = weights.length && startDay < 29
    ? { day: startDay, from: weights[0].value, high: weights[0].value - left, low: weights[0].value - 2 * left } : null;
  const change = points => (points.length > 1 ? points.at(-1).value - points[0].value : null);

  const remove = key => {
    const before = getState();
    update(s => { delete s.measures[key]; });
    toast('Mérés törölve', () => replace(before));
  };

  return html`
    <div class="view">
      <div class="datebar">
        <button type="button" class="round" disabled=${period <= first} onClick=${() => setN(period - 1)} aria-label="Előző 30 nap"><${Icon} name="left" /></button>
        <div>
          <h1>Haladás</h1>
          <p>${dateText(days[0])} – ${dateText(days[29])}</p>
        </div>
        <button type="button" class="round" disabled=${period >= current} onClick=${() => setN(period + 1)} aria-label="Következő 30 nap"><${Icon} name="right" /></button>
      </div>

      <dl class="stats">
        <${Stat} label="Derék" value=${change(waists) === null ? '–' : signed(change(waists))} unit="cm" />
        <${Stat} label="Testsúly" value=${change(weights) === null ? '–' : signed(change(weights))} unit="kg" />
        <${Stat} label="Teljesített nap" value=${past.filter(k => dayStatus(state.days[k], settings).complete).length} unit="/ 30" />
        <${Stat} label="Legjobb sorozat" value=${bestStreak(inPeriod, settings)} unit="nap" />
        <${Stat} label="Séta" value=${fmt(sum(walks, w => w.km), 0)} unit="km" />
        <${Stat} label="Edzés" value=${past.filter(k => state.days[k]?.workout).length} unit="db" />
      </dl>

      ${period === current && html`<${MeasureForm} measures=${measures} settings=${settings} />`}
      <${Calendar} days=${days} state=${state} openDay=${openDay} />

      <section class="card">
        <header><h2>Derékbőség</h2><p>cm</p></header>
        ${waists.length ? html`<${LineChart} days=${days} points=${waists} unit="cm" label="Derékbőség alakulása centiméterben" />`
          : html`<p class="empty">Mentsd el az első derékmérést, és innen indul a görbe.</p>`}
      </section>

      <section class="card">
        <header><h2>Testsúly</h2><p>${weightNote(weights) || 'kg'}</p></header>
        ${weights.length ? html`<${LineChart} days=${days} points=${weights} band=${band} unit="kg" label="Testsúly alakulása kilogrammban, a havi 1–2 kg-os célsávval" />`
          : html`<p class="empty">Mentsd el az első mérést, és innen indul a görbe.</p>`}
      </section>

      <section class="card">
        <header><h2>Napi séta</h2><p>${UNITS[unit].unit}</p></header>
        <${BarChart} days=${days} points=${walks} goal=${settings.walkGoal[unit]} unit=${UNITS[unit].unit} digits=${UNITS[unit].digits} label="Napi séták a célhoz képest" />
        ${walked.length > 0 && html`
          <details>
            <summary>Séták listája</summary>
            <table><thead><tr><th>Nap</th><th>${UNITS[unit].label}</th><th>km</th><th>kcal</th></tr></thead>
              <tbody>${[...walked].reverse().map(w => html`
                <tr key=${w.key}><td>${dateText(w.key)}</td><td>${fmt(w.value, UNITS[unit].digits)}</td><td>${fmt(w.km)}</td><td>${w.kcal}</td></tr>`)}</tbody>
            </table>
          </details>`}
      </section>

      ${days.some(k => measures[k]) && html`
        <section class="card">
          <header><h2>Mérések</h2></header>
          <table><thead><tr><th>Nap</th><th>kg</th><th>cm</th><th><span class="sr">Törlés</span></th></tr></thead>
            <tbody>${days.filter(k => measures[k]).reverse().map(k => html`
              <tr key=${k}><td>${dateText(k)}</td><td>${measures[k].weight ? fmt(measures[k].weight) : '–'}</td><td>${measures[k].waist ? fmt(measures[k].waist) : '–'}</td>
                <td><button type="button" class="round small" onClick=${() => remove(k)} aria-label=${`${dateText(k)} törlése`}><${Icon} name="close" size=${18} /></button></td></tr>`)}</tbody>
          </table>
        </section>`}
    </div>`;
}
