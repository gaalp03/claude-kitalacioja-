// Belépési pont: útvonalak (#ma, #edzes, #haladas, #beallitasok), alsó menü, napváltás.
import { html, render, useState, useEffect } from '../vendor/preact-htm.js';
import { init, useStore, session, hasSaveError } from './store.js';
import { today } from './logic.js';
import { Icon, Toaster, Confirm } from './ui.js';
import { unlockAudio } from './sound.js';
import { Today } from './today.js';
import { WorkoutTab, Player } from './workout.js';
import { Progress } from './progress.js';
import { Settings } from './settings.js';

const TABS = [
  { id: 'ma', label: 'Ma', icon: 'today' },
  { id: 'edzes', label: 'Edzés', icon: 'workout' },
  { id: 'haladas', label: 'Haladás', icon: 'progress' },
  { id: 'beallitasok', label: 'Beállítások', icon: 'settings' },
];
const PLAYER = 'edzes-mod';
const route = () => location.hash.slice(1);
const goTo = (id, swap) => (swap ? location.replace(`#${id}`) : (location.hash = id));

function App() {
  const state = useStore();
  const [hash, setHash] = useState(route());
  const [dayKey, setDay] = useState(today());
  const [resume, setResume] = useState(false);

  useEffect(() => {
    const onHash = () => { setHash(route()); scrollTo(0, 0); };
    // Éjfél után, vagy ha napokkal később térsz vissza, magától a mai napra vált.
    let seen = today();
    const onWake = () => {
      if (document.visibilityState !== 'visible' || today() === seen) return;
      seen = today();
      setDay(seen);
    };
    addEventListener('hashchange', onHash);
    document.addEventListener('visibilitychange', onWake);
    const id = setInterval(onWake, 30000);
    return () => {
      removeEventListener('hashchange', onHash);
      document.removeEventListener('visibilitychange', onWake);
      clearInterval(id);
    };
  }, []);

  const start = cont => {
    unlockAudio();
    if (!cont) session.clear();
    setResume(cont);
    goTo(PLAYER);
  };

  if (hash === PLAYER) {
    return html`<${Player} state=${state} resume=${resume} onExit=${() => goTo('edzes', true)}
      onDone=${() => { setDay(today()); goTo('ma', true); }} />`;
  }

  const tab = TABS.some(t => t.id === hash) ? hash : 'ma';
  return html`
    ${hasSaveError() && html`<p class="save-error" role="alert">A böngésző nem engedi a mentést. Exportáld az adatokat a Beállításokban.</p>`}
    <main>
      ${tab === 'ma' && html`<${Today} state=${state} dayKey=${dayKey} setDay=${setDay} onStart=${() => start(!!session.get())} />`}
      ${tab === 'edzes' && html`<${WorkoutTab} state=${state} onStart=${start} />`}
      ${tab === 'haladas' && html`<${Progress} state=${state} openDay=${key => { setDay(key); goTo('ma'); }} />`}
      ${tab === 'beallitasok' && html`<${Settings} state=${state} />`}
    </main>
    <nav aria-label="Fő menü">
      ${TABS.map(t => html`
        <a key=${t.id} href=${`#${t.id}`} aria-current=${t.id === tab ? 'page' : null}
          onClick=${() => t.id === 'ma' && setDay(today())}><${Icon} name=${t.icon} /><span>${t.label}</span></a>`)}
    </nav>
    <${Toaster} />
    <${Confirm} />`;
}

init();
if (route() === PLAYER) history.replaceState(null, '', '#edzes'); // frissítés után gombnyomás kell a hanghoz
render(html`<${App} />`, document.getElementById('app'));
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
