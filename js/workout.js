// Edzés fül (terv szerkesztése) és a lépésről lépésre vezetett edzés mód.
import { html, useState, useEffect, useRef } from '../vendor/preact-htm.js';
import { buildSteps, planMinutes, exerciseName, EXERCISES, EXERCISE_IDS, PREP, today, weekWorkouts } from './logic.js';
import { update, updateDay, session, normalize, defaults, getState, replace, LIMITS } from './store.js';
import { Icon, Stepper, Row, Segmented, toast, buzz, cx } from './ui.js';
import { Figure } from './figure.js';
import { countBeep, goBeep, doneBeep, unlockAudio } from './sound.js';

const amount = s => (s.kind === 'reps' ? `${s.reps} ismétlés` : `${s.seconds} mp`);

export function WorkoutTab({ state, onStart }) {
  const { plan, days, settings } = state;
  const active = session.get();
  const set = (k, v) => update(s => { s.plan[k] = v; });
  const reset = () => {
    const before = getState();
    update(s => { s.plan = defaults().plan; });
    toast('Alap edzésterv visszaállítva', () => replace(before));
  };
  return html`
    <div class="view">
      <div class="titlebar">
        <h1>Edzés</h1>
        <p>${plan.rounds} kör · kb. ${planMinutes(plan)} perc · ezen a héten <b>${weekWorkouts(days, today())} / ${settings.weeklyWorkouts}</b></p>
      </div>

      ${active && html`<button type="button" class="btn primary big" onClick=${() => onStart(true)}><${Icon} name="play" /> Folytatás</button>`}
      <button type="button" class=${cx('btn big', !active && 'primary')} onClick=${() => onStart(false)}>
        ${!active && html`<${Icon} name="play" />`} ${active ? 'Újrakezdés' : 'Edzés indítása'}
      </button>

      <section class="card list">
        ${EXERCISE_IDS.map(id => {
          const ex = EXERCISES[id];
          return html`
            <div class="exercise" key=${id}>
              <${Figure} id=${id} plan=${plan} />
              <div>
                <h2>${exerciseName(id, plan)}</h2>
                ${ex.names.length > 1 && html`
                  <${Segmented} label="Változat" value=${plan.legRaise} onChange=${v => set('legRaise', v)}
                    options=${ex.names.map((label, i) => ({ label, value: i === 1 }))} />`}
                <${Stepper} id=${`ex-${id}`} wide label=${exerciseName(id, plan)} value=${plan[id]} onChange=${v => set(id, v)}
                  step=${ex.step} min=${ex.min} max=${ex.max} unit=${ex.type === 'time' ? 'mp' : 'db'} />
              </div>
            </div>`;
        })}
      </section>

      <section class="card list">
        <${Row} label="Körök"><${Stepper} id="rounds" label="Körök" value=${plan.rounds} onChange=${v => set('rounds', v)} min=${LIMITS.rounds[0]} max=${LIMITS.rounds[1]} /><//>
        <${Row} label="Pihenő"><${Stepper} id="rest" label="Pihenő" value=${plan.rest} onChange=${v => set('rest', v)} step=${5} min=${LIMITS.rest[0]} max=${LIMITS.rest[1]} unit="mp" /><//>
      </section>
      <button type="button" class="btn quiet" onClick=${reset}>Alap edzésterv visszaállítása</button>
    </div>`;
}

/* ---------- Edzés mód ---------- */

// Ismétléses lépésnél nincs óra; a többinél a határidőhöz mérünk, így háttérben sem csúszik el.
function clockFor(step) {
  if (!step || step.kind === 'reps') return { phase: 'go', total: 0, endAt: 0 };
  const seconds = step.kind === 'time' ? PREP : step.seconds;
  return { phase: step.kind === 'time' ? 'prep' : 'go', total: seconds * 1000, endAt: Date.now() + seconds * 1000 };
}

function useWakeLock() {
  useEffect(() => {
    let lock;
    const ask = () => document.visibilityState === 'visible' &&
      navigator.wakeLock?.request('screen').then(l => { lock = l; }).catch(() => {});
    ask();
    document.addEventListener('visibilitychange', ask);
    return () => {
      document.removeEventListener('visibilitychange', ask);
      lock?.release().catch(() => {});
    };
  }, []);
}

export function Player({ state, resume, onExit, onDone }) {
  const run = useRef(null);
  const [, draw] = useState(0);
  const [flash, setFlash] = useState(0);
  const [result, setResult] = useState(null);

  if (!run.current) {
    const saved = resume ? session.get() : null;
    const plan = saved ? normalize({ plan: saved.plan }).plan : structuredClone(state.plan);
    const steps = buildSteps(plan);
    const i = saved ? Math.min(Math.max(0, saved.i), steps.length - 1) : 0;
    run.current = {
      plan, steps, i,
      startedAt: saved?.startedAt || Date.now(),
      activeMs: saved?.activeMs || 0,
      finished: saved?.finished || 0, // ténylegesen elvégzett (nem kihagyott) gyakorlatok
      last: Date.now(),
      pausedLeft: null, // szünetben a hátralévő idő (ms)
      second: 0,
      ...clockFor(steps[i]),
    };
  }
  const r = run.current;
  const step = r.steps[r.i];
  useWakeLock();

  const save = () => session.set({ i: r.i, plan: r.plan, startedAt: r.startedAt, activeMs: r.activeMs, finished: r.finished });

  const finish = () => {
    const min = Math.max(1, Math.round(r.activeMs / 60000));
    if (!r.finished) { // mindent kihagyott: nincs mit elmenteni
      session.clear();
      return onExit();
    }
    updateDay(today(), d => { d.workout = { min, rounds: r.plan.rounds }; });
    session.clear();
    doneBeep();
    buzz([200, 100, 200, 100, 400]);
    setResult({ min });
  };

  const go = i => {
    if (i >= r.steps.length) return finish();
    Object.assign(r, { i: Math.max(0, i), pausedLeft: null, second: 0 }, clockFor(r.steps[Math.max(0, i)]));
    save();
    draw(n => n + 1);
  };

  const complete = () => { r.finished++; go(r.i + 1); };
  const startHold = () => {
    const total = step.seconds * 1000;
    Object.assign(r, { phase: 'go', total, endAt: Date.now() + total, second: 0, pausedLeft: null });
    draw(n => n + 1);
  };
  const back = () => go(r.i - (step.kind === 'rest' ? 1 : 2)); // mindig az előző gyakorlatra
  const skip = () => (step.kind === 'time' && r.phase === 'prep' ? startHold() : go(r.i + 1));

  const timeUp = () => {
    goBeep();
    buzz([250, 80, 250]);
    setFlash(n => n + 1);
    if (r.phase === 'prep') startHold();
    else if (step.kind === 'time') complete();
    else go(r.i + 1);
  };

  const tick = useRef();
  tick.current = () => {
    const now = Date.now();
    if (r.pausedLeft === null) r.activeMs += now - r.last;
    r.last = now;
    if (!r.endAt || r.pausedLeft !== null) return;
    const left = r.endAt - now;
    if (left <= 0) return timeUp();
    const second = Math.ceil(left / 1000);
    if (second !== r.second) {
      r.second = second;
      if (second <= 3) { countBeep(); buzz(60); }
    }
    draw(n => n + 1);
  };

  useEffect(() => {
    if (result) return;
    save();
    const id = setInterval(() => tick.current(), 100);
    return () => { clearInterval(id); if (session.get()) save(); };
  }, [result]);

  const pause = () => {
    buzz();
    unlockAudio();
    if (r.pausedLeft === null) r.pausedLeft = Math.max(1, r.endAt - Date.now());
    else {
      r.endAt = Date.now() + r.pausedLeft;
      r.pausedLeft = null;
    }
    draw(n => n + 1);
  };
  const addRest = () => {
    buzz();
    if (r.pausedLeft !== null) r.pausedLeft += 15000; else r.endAt += 15000;
    r.total += 15000;
    draw(n => n + 1);
  };

  if (result) {
    const count = weekWorkouts(getState().days, today());
    return html`
      <div class="player done">
        <div class="player-main">
          <${Icon} name="check" size=${120} />
          <h1>Kész az edzés</h1>
          <p>${r.plan.rounds} kör, ${result.min} perc. Elmentve a mai napra.</p>
          <p>Ezen a héten <b>${count} / ${state.settings.weeklyWorkouts}</b></p>
        </div>
        <div class="player-actions"><button type="button" class="btn primary huge" onClick=${onDone}>Vissza a mai naphoz</button></div>
      </div>`;
  }

  const paused = r.pausedLeft !== null;
  const left = r.endAt ? (paused ? r.pausedLeft : Math.max(0, r.endAt - Date.now())) : 0;
  const name = exerciseName(step.id, r.plan);
  const mode = step.kind === 'rest' ? 'rest' : step.kind === 'time' ? (r.phase === 'prep' ? 'prep' : 'hold') : 'reps';
  const work = r.steps.filter(s => s.kind !== 'rest');
  const doneWork = r.steps.slice(0, r.i).filter(s => s.kind !== 'rest').length;
  const heading = { rest: 'Pihenő', prep: 'Helyezkedj el', hold: name, reps: name }[mode];

  return html`
    <div class=${cx('player', mode)}>
      ${r.endAt > 0 && html`<div class="level" style=${{ transform: `scaleY(${Math.min(1, left / r.total)})` }}></div>`}
      ${flash > 0 && html`<div class="flash" key=${`f${flash}`}></div>`}
      <header>
        <button type="button" class="round" onClick=${onExit} aria-label="Kilépés"><${Icon} name="close" /></button>
        <p>${step.round}. kör / ${r.plan.rounds}</p>
        <button type="button" class="round" aria-pressed=${state.settings.sound} aria-label="Hang"
          onClick=${() => { unlockAudio(); update(s => { s.settings.sound = !s.settings.sound; }); }}>
          <${Icon} name=${state.settings.sound ? 'sound' : 'mute'} /></button>
      </header>
      <div class="segments" role="img" aria-label=${`${doneWork} / ${work.length} gyakorlat kész`}>
        ${work.map((s, i) => html`<i key=${i} class=${cx(i < doneWork && 'on', i === doneWork && 'now', i && s.id === 'squat' && 'gap')}></i>`)}
      </div>

      <div class="player-main">
        <h1>${heading}</h1>
        <${Figure} id=${step.id} plan=${r.plan} animate=${!paused} />
        <div class="count" role="timer">
          <strong>${mode === 'reps' ? step.reps : Math.ceil(left / 1000)}</strong>
          <span>${mode === 'reps' ? 'ismétlés' : 'mp'}</span>
        </div>
        ${mode === 'rest' && html`<p class="next">Következik: <b>${name}</b>, ${amount(r.steps[r.i + 1])}</p>`}
        ${mode === 'prep' && html`<p class="next"><b>${name}</b>, ${amount(step)}</p>`}
      </div>

      <div class="player-actions">
        ${mode === 'reps'
          ? html`<button type="button" class="btn primary huge" onClick=${() => { buzz(); unlockAudio(); complete(); }}><${Icon} name="check" size=${30} /> Kész</button>`
          : html`<button type="button" class=${cx('btn huge', paused && 'primary')} onClick=${pause}><${Icon} name=${paused ? 'play' : 'pause'} size=${28} /> ${paused ? 'Folytatás' : 'Szünet'}</button>`}
        <div class="player-row">
          <button type="button" class="btn" disabled=${r.i === 0} onClick=${back}><${Icon} name="left" /> Vissza</button>
          ${mode === 'rest' && html`<button type="button" class="btn" onClick=${addRest}>+15 mp</button>`}
          <button type="button" class="btn" onClick=${skip}>${mode === 'prep' ? 'Kezdem' : 'Kihagyom'} <${Icon} name="right" /></button>
        </div>
      </div>
    </div>`;
}
