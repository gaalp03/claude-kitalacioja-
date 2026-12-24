// SVG grafikonok: vonal (súly, derék) és oszlop (séta). Mindkettő egy adatsort mutat.
import { html, useState, useRef, useLayoutEffect } from '../vendor/preact-htm.js';
import { toDate, fmt } from './logic.js';

const M = { top: 14, right: 12, bottom: 24, left: 38 };
const shortDate = key => toDate(key).toLocaleDateString('hu-HU', { month: 'short', day: 'numeric' });

function useWidth() {
  const ref = useRef();
  const [width, setWidth] = useState(0);
  useLayoutEffect(() => {
    const measure = () => setWidth(ref.current?.clientWidth || 0);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(ref.current);
    return () => ro.disconnect();
  }, []);
  return [ref, width];
}

// Kerek osztásközök, legfeljebb kb. 4 vonal.
function ticks(lo, hi, count = 4) {
  const raw = (hi - lo) / count;
  const pow = 10 ** Math.floor(Math.log10(raw));
  const step = (pow < 1 ? [1, 2, 5, 10] : [1, 2, 2.5, 5, 10]).map(m => m * pow).find(s => s >= raw * 0.999);
  const out = [];
  for (let v = Math.ceil(lo / step - 1e-9) * step; v <= hi + 1e-9; v += step) out.push(Number(v.toFixed(6)));
  return out;
}

function XAxis({ days, x, y }) {
  return [0, 10, 19, 29].map(i => html`
    <text key=${i} class="axis" x=${x(i)} y=${y} text-anchor=${i === 0 ? 'start' : i === 29 ? 'end' : 'middle'}>${shortDate(days[i])}</text>`);
}

function Tip({ x, width, value, label }) {
  const left = Math.min(width - 62, Math.max(62, x));
  return html`<div class="tip" style=${{ left: `${left}px` }}><b>${value}</b> ${label}</div>`;
}

// Közös mutató-kezelés: ujjal, egérrel és nyilakkal is a legközelebbi pontra ugrik.
function usePick(points, width) {
  const [pick, setPick] = useState(null);
  const move = e => {
    const px = e.clientX - e.currentTarget.getBoundingClientRect().left;
    let best = 0;
    points.forEach((p, i) => { if (Math.abs(p.x - px) < Math.abs(points[best].x - px)) best = i; });
    setPick(best);
  };
  const key = e => {
    const dir = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (!dir) return;
    e.preventDefault();
    setPick(p => Math.min(points.length - 1, Math.max(0, (p ?? points.length - 1) + dir)));
  };
  const clear = () => setPick(null);
  const on = points.length ? {
    tabIndex: 0, onPointerDown: move, onPointerMove: move,
    onPointerLeave: e => e.pointerType === 'mouse' && clear(), onKeyDown: key, onBlur: clear,
  } : {};
  return [pick !== null && points[pick] ? points[pick] : null, on];
}

// points: [{ key, value }], band: { from, low, high } – a cél sávja az induló értéktől a 30. napig
export function LineChart({ days, points, unit, band, label, height = 180 }) {
  const [ref, width] = useWidth();
  const values = points.map(p => p.value).concat(band ? [band.from, band.low] : []);
  let lo = Math.min(...values), hi = Math.max(...values);
  const pad = Math.max(0.5, (hi - lo) * 0.15);
  lo -= pad; hi += pad;
  const innerW = Math.max(0, width - M.left - M.right);
  const innerH = height - M.top - M.bottom;
  const x = i => M.left + (i / 29) * innerW;
  const y = v => M.top + ((hi - v) / (hi - lo)) * innerH;
  const pts = points.map(p => ({ ...p, x: x(days.indexOf(p.key)), y: y(p.value) }));
  const [hit, on] = usePick(pts, width);
  const last = pts.at(-1);
  const x0 = band && x(band.day);
  // Az utolsó érték felirata a pont mellé kerül; a jobb szélen a vonallal ellentétes oldalra.
  const room = last && last.x < width - 84;
  const falling = pts.length > 1 && last.value < pts.at(-2).value;
  return html`
    <div class="chart" ref=${ref} style=${{ height: `${height}px` }}>
      ${width > 0 && html`
        <svg width=${width} height=${height} role="img" aria-label=${label} ...${on}>
          ${ticks(lo, hi).map(t => html`
            <g key=${t}><path class="grid" d=${`M${M.left} ${y(t)}H${width - M.right}`} />
            <text class="axis" x=${M.left - 6} y=${y(t) + 4} text-anchor="end">${fmt(t)}</text></g>`)}
          <${XAxis} days=${days} x=${x} y=${height - 6} />
          ${band && html`
            <path class="band" d=${`M${x0} ${y(band.from)}L${x(29)} ${y(band.high)}V${y(band.low)}Z`} />
            <text class="axis" x=${x(29) - 4} y=${y((band.low + band.high) / 2) + 4} text-anchor="end">cél</text>`}
          ${hit && html`<path class="cross" d=${`M${hit.x} ${M.top}V${height - M.bottom}`} />`}
          <path class="line" d=${'M' + pts.map(p => `${p.x} ${p.y}`).join('L')} />
          ${pts.map(p => html`<circle key=${p.key} class="dot" cx=${p.x} cy=${p.y} r=${hit?.key === p.key ? 6 : 4.5} />`)}
          ${last && !hit && html`<text class="value" x=${last.x + (room ? 11 : 4)} y=${last.y + (room ? 5 : falling ? 22 : -12)}
            text-anchor=${room ? 'start' : 'end'}>${fmt(last.value)} ${unit}</text>`}
        </svg>`}
      ${hit && html`<${Tip} x=${hit.x} width=${width} value=${`${fmt(hit.value)} ${unit}`} label=${shortDate(hit.key)} />`}
    </div>`;
}

// points: [{ key, value, met }] mind a 30 napra
export function BarChart({ days, points, goal, unit, digits, label, height = 180 }) {
  const [ref, width] = useWidth();
  const hi = Math.max(goal * 1.25, ...points.map(p => p.value)) * 1.05;
  const innerW = Math.max(0, width - M.left - M.right);
  const innerH = height - M.top - M.bottom;
  const slot = innerW / 30;
  const bar = Math.min(24, Math.max(2, slot - 2));
  const x = i => M.left + slot * (i + 0.5);
  const y = v => M.top + (1 - v / hi) * innerH;
  const base = height - M.bottom;
  const pts = points.map((p, i) => ({ ...p, x: x(i) }));
  const [hit, on] = usePick(pts, width);
  return html`
    <div class="chart" ref=${ref} style=${{ height: `${height}px` }}>
      ${width > 0 && html`
        <svg width=${width} height=${height} role="img" aria-label=${label} ...${on}>
          ${ticks(0, hi).map(t => html`
            <g key=${t}><path class="grid" d=${`M${M.left} ${y(t)}H${width - M.right}`} />
            <text class="axis" x=${M.left - 6} y=${y(t) + 4} text-anchor="end">${t >= 10000 ? `${fmt(t / 1000)}e` : fmt(t).replace(/\s/g, '')}</text></g>`)}
          <${XAxis} days=${days} x=${i => (i === 0 ? M.left : i === 29 ? width - M.right : x(i))} y=${height - 6} />
          ${pts.filter(p => p.value > 0).map(p => {
            const h = Math.max(2, base - y(p.value)), r = Math.min(4, bar / 2, h);
            const l = p.x - bar / 2;
            return html`<path key=${p.key} class=${'bar' + (p.met ? '' : ' under') + (hit?.key === p.key ? ' hit' : '')}
              d=${`M${l} ${base}V${base - h + r}q0 ${-r} ${r} ${-r}h${bar - 2 * r}q${r} 0 ${r} ${r}V${base}Z`} />`;
          })}
          <path class="goal" d=${`M${M.left} ${y(goal)}H${width - M.right}`} />
          <text class="axis goal-label" x=${width - M.right} y=${y(goal) - 6} text-anchor="end">cél: ${fmt(goal)} ${unit}</text>
        </svg>`}
      ${hit && html`<${Tip} x=${hit.x} width=${width} value=${`${fmt(hit.value, digits)} ${unit}`} label=${shortDate(hit.key)} />`}
    </div>`;
}
