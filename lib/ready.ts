// Tiny signal: the loader calls markReady() when it finishes,
// and animated components wait for it with onReady().
let ready = false;
const subs = new Set<() => void>();

export function markReady() {
  if (ready) return;
  ready = true;
  subs.forEach((fn) => fn());
  subs.clear();
}

export function onReady(cb: () => void): () => void {
  if (ready) {
    cb();
    return () => {};
  }
  subs.add(cb);
  return () => {
    subs.delete(cb);
  };
}

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
