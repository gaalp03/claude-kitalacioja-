// Just enough of a DOM to run the game's real menus in plain Node: HTML from innerHTML, simple
// selectors, events, and a rough layout (blocks below each other, the known rows side by side).
const VOID = new Set(['input', 'br', 'img', 'path', 'rect', 'circle', 'polygon', 'line']);
const ROWS = ['wish-row', 'row2', 'setting', 'shop-item', 'hc-r', 'house-card', 'sk-row', 'seg', 'tm', 'tm-now', 'modal-bar', 'seals', 'hc-pic', 'ph-seals'];
const HIGH = { button: 44, input: 44, select: 44 };
const entity = (s) => s.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>');

function matches(el, sel) {
  return sel.split(',').some((one) => {
    const parts = one.trim().match(/^[\w-]+|#[\w-]+|\.[\w-]+|\[[^\]]+\]|:[\w-]+/g);
    if (parts.join('') !== one.trim()) throw new Error('mini-dom: selector ' + one);
    return parts.every((p) => {
      if (p[0] === '#') return el.id === p.slice(1);
      if (p[0] === '.') return el.classList.contains(p.slice(1));
      if (p === ':enabled') return !el.disabled;
      if (p[0] === '[') {
        const [, name, value] = p.match(/^\[([\w-]+)(?:="?([^"\]]*)"?)?\]$/);
        return name in el.attrs && (value === undefined || el.attrs[name] === value);
      }
      return el.tagName === p.toUpperCase();
    });
  });
}

// canvas drawings are not looked at
const ctx = new Proxy({}, { get: (_, key) => (key === 'getImageData' ? (x, y, w, h) => ({ data: new Uint8ClampedArray(w * h * 4) }) : () => ctx) });

export class El extends EventTarget {
  constructor(tag, attrs = {}) {
    super();
    Object.assign(this, { tagName: tag.toUpperCase(), attrs, nodes: [], parentElement: null, style: { setProperty() {} }, top: 0, disabled: 'disabled' in attrs, hidden: 'hidden' in attrs });
    this.dataset = new Proxy(attrs, { get: (a, k) => a['data-' + String(k)], set: (a, k, v) => { a['data-' + k] = String(v); return true; } });
    const names = () => (attrs.class || '').split(/\s+/).filter(Boolean);
    this.classList = {
      contains: (n) => names().includes(n),
      add: (...n) => { attrs.class = [...new Set([...names(), ...n])].join(' '); },
      remove: (...n) => { attrs.class = names().filter((x) => !n.includes(x)).join(' '); },
      toggle: (n, on = !names().includes(n)) => { this.classList[on ? 'add' : 'remove'](n); return on; },
    };
    if (tag === 'input') this.value = attrs.value;
    for (const k of ['min', 'max', 'step']) this[k] = attrs[k];
  }
  get id() { return this.attrs.id || ''; }
  set id(v) { this.attrs.id = v; }
  get className() { return this.attrs.class || ''; }
  set className(v) { this.attrs.class = v; }
  get children() { return this.nodes.filter((n) => n instanceof El); }
  get firstElementChild() { return this.children[0] || null; }
  get lastElementChild() { return this.children.at(-1) || null; }
  get all() { return this.children.flatMap((c) => [c, ...c.all]); }
  get options() { return this.querySelectorAll('option').map((o) => ({ value: o.attrs.value })); }
  get isConnected() { let e = this; while (e.parentElement) e = e.parentElement; return e.tagName === 'BODY'; }
  get textContent() { return this.nodes.map((n) => (n instanceof El ? n.textContent : n)).join(''); }
  set textContent(s) { this.nodes = [s]; }
  set innerHTML(html) {
    for (const c of this.children) c.parentElement = null;
    this.nodes = [];
    this.append(...parse(html));
    for (const s of this.querySelectorAll('select')) s.value = (s.querySelector('[selected]') || s.querySelector('option')).attrs.value;
  }
  append(...list) { for (const n of list) { this.nodes.push(n); if (n instanceof El) n.parentElement = this; } }
  appendChild(n) { n.remove(); this.append(n); return n; }
  prepend(n) { n.remove(); this.nodes.unshift(n); n.parentElement = this; }
  before(n) { n.remove(); const l = this.parentElement.nodes; l.splice(l.indexOf(this), 0, n); n.parentElement = this.parentElement; }
  remove() { if (this.parentElement) this.parentElement.nodes = this.parentElement.nodes.filter((n) => n !== this); this.parentElement = null; }
  setAttribute(k, v) { this.attrs[k] = String(v); }
  getAttribute(k) { return this.attrs[k] ?? null; }
  matches(sel) { return matches(this, sel); }
  closest(sel) { let e = this; while (e && !matches(e, sel)) e = e.parentElement; return e; }
  querySelectorAll(sel) {
    const [last, ...up] = sel.includes(',') ? [sel] : sel.trim().split(/\s+/).reverse();
    return this.all.filter((e) => matches(e, last) && (!up.length || e.parentElement?.closest(up[0])));
  }
  querySelector(sel) { return this.querySelectorAll(sel)[0] || null; }
  getContext() { return ctx; }
  focus() {}
  blur() {}
  scrollIntoView() {}
  click() { if (!this.disabled) this.dispatchEvent(new Event('click', { bubbles: true })); }
  dispatchEvent(e) { this['on' + e.type]?.(e); return super.dispatchEvent(e); }

  // ---------- layout ----------
  get isRow() { return ROWS.some((c) => this.classList.contains(c)); }
  get high() {
    const kids = this.children.map((c) => c.high);
    return Math.max(HIGH[this.tagName.toLowerCase()] || (this.nodes.length ? 20 : 0), this.isRow ? Math.max(0, ...kids) : kids.reduce((a, b) => a + b, 0));
  }
  get clientHeight() { return this.view || this.high; }
  get scrollTop() { return this.top; }
  set scrollTop(v) { this.top = Math.max(0, Math.min(this.high - this.clientHeight, v)); }
  getBoundingClientRect() {
    const p = this.parentElement;
    if (this.view || !p) return { left: 0, right: 600, top: 60, bottom: 60 + this.clientHeight, height: this.clientHeight };
    const o = p.getBoundingClientRect(), sibs = p.children, i = sibs.indexOf(this);
    let left = o.left, right = o.right, top = o.top - p.top;
    if (p.isRow) [left, right] = [i, i + 1].map((n) => o.left + (o.right - o.left) * n / sibs.length);
    else for (const s of sibs.slice(0, i)) top += s.high;
    if (this.classList.contains('foot') && this.closest('.pad')) { // pinned to the bottom while there is more to scroll
      const v = p.getBoundingClientRect();
      top = Math.min(top, v.bottom - this.high);
    }
    return { left, right, top, bottom: top + this.high, height: this.high };
  }
}

function parse(html) {
  const root = new El('root'), open = [root];
  for (const [, end, tag, rest, self, text] of html.matchAll(/<(\/?)([\w-]+)((?:\s+[\w:-]+(?:="[^"]*")?)*)\s*(\/?)>|([^<]+)/g)) {
    const at = open[open.length - 1];
    if (text !== undefined) { if (text.trim()) at.nodes.push(entity(text)); continue; }
    if (end) { if (open.length > 1 && at.tagName === tag.toUpperCase()) open.pop(); continue; }
    const attrs = {};
    for (const [, k, v] of rest.matchAll(/([\w:-]+)(?:="([^"]*)")?/g)) attrs[k] = v ?? '';
    const el = new El(tag, attrs);
    at.append(el);
    if (!self && !VOID.has(tag)) open.push(el);
  }
  return root.nodes;
}

export function makeDocument(extra = {}) {
  const body = new El('body');
  return Object.assign(new EventTarget(), {
    body, createElement: (tag) => new El(tag), getElementById: (id) => body.querySelector('#' + id), activeElement: null, hidden: false,
  }, extra);
}
