// Small shared helpers: toast, storage, clipboard, theme.
export const store = {
  get(k: string) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k: string, v: string) { try { localStorage.setItem(k, v); } catch { /* blocked */ } },
};

let timer = 0;
export function toast(msg: string) {
  const el = document.querySelector<HTMLElement>('.toast');
  if (!el) return;
  el.textContent = msg; el.classList.add('is-on');
  clearTimeout(timer); timer = window.setTimeout(() => el.classList.remove('is-on'), 2200);
}

export async function copy(text: string, msg: string) {
  try { await navigator.clipboard.writeText(text); toast(msg); }
  catch { toast('Copy failed: select and copy manually'); }
}

export function currentTheme(): 'light' | 'dark' {
  // Dark is the default; light only when chosen.
  return document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
}
export function toggleTheme() {
  const next = currentTheme() === 'dark' ? 'light' : 'dark';
  const apply = () => { document.documentElement.dataset.theme = next; store.set('theme', next); };
  const d = document as Document & { startViewTransition?: (cb: () => void) => unknown };
  if (d.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches) d.startViewTransition(apply); else apply();
}

export const reduceMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
