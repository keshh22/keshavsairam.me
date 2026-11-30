// Document-level behavior bound once: theme, copy buttons, scroll progress, header state.
import { copy, toggleTheme } from './ui';
import { openPalette } from './palette';

const summary = () => document.querySelector<HTMLElement>('[data-summary]')?.dataset.summary ?? '';
const email = () => document.querySelector<HTMLElement>('[data-email]')?.dataset.email ?? '';

export function runAction(action: string) {
  if (action === 'theme') toggleTheme();
  if (action === 'copy-email') copy(email(), 'Email copied');
  if (action === 'copy-summary') copy(summary(), 'Recruiter summary copied');
}

document.addEventListener('click', (e) => {
  const t = e.target as HTMLElement;
  if (t.closest('[data-theme-toggle]')) runAction('theme');
  if (t.closest('[data-palette-open]')) openPalette();
  const a = t.closest<HTMLElement>('[data-action]:not(.palette__item)');
  if (a) runAction(a.dataset.action!);
});

let ticking = false;
const onScroll = () => {
  if (ticking) return; ticking = true;
  requestAnimationFrame(() => {
    const h = document.documentElement;
    h.style.setProperty('--p', (h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight)).toFixed(4));
    document.querySelector('.top')?.classList.toggle('is-scrolled', h.scrollTop > 8);
    ticking = false;
  });
};
window.addEventListener('scroll', onScroll, { passive: true });
document.addEventListener('astro:page-load', onScroll);
