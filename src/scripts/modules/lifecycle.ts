// Runs page setup on every navigation (Astro view transitions) and cleans up before the next one.
type Setup = () => void | (() => void);
const setups: Setup[] = [];
let cleanups: Array<() => void> = [];

export function onPage(fn: Setup) { setups.push(fn); }

document.addEventListener('astro:page-load', () => {
  for (const fn of setups) {
    try { const c = fn(); if (typeof c === 'function') cleanups.push(c); } catch (e) { console.error(e); }
  }
});
document.addEventListener('astro:before-swap', () => { cleanups.forEach((c) => c()); cleanups = []; });
