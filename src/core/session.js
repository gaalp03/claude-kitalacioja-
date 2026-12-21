// One game per document. Keep the session intact while in the back/forward cache.
const controller = new AbortController();
const timers = new Set();

export function listen(target, type, callback, options) {
  const opts = typeof options === 'boolean' ? { capture: options } : options;
  target.addEventListener(type, callback, { ...opts, signal: controller.signal });
}

export function later(callback, ms) {
  if (controller.signal.aborted) return undefined;
  const id = setTimeout(() => {
    timers.delete(id);
    callback();
  }, ms);
  timers.add(id);
  return id;
}

export function cancel(id) {
  if (id === undefined) return;
  clearTimeout(id);
  timers.delete(id);
}

export function endSession() {
  controller.abort();
  for (const id of timers) clearTimeout(id);
  timers.clear();
}
