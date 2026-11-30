// ⌘K / "/" command menu.
import { navigate } from 'astro:transitions/client';
import { runAction } from './global';

let index = 0;
const els = () => {
  const dialog = document.querySelector<HTMLDialogElement>('.palette');
  return { dialog, input: dialog?.querySelector<HTMLInputElement>('input'), items: Array.from(dialog?.querySelectorAll<HTMLElement>('.palette__item') ?? []) };
};
const visible = () => els().items.filter((i) => !i.hidden);
function select(i: number) {
  const items = visible(); if (!items.length) return;
  index = (i + items.length) % items.length;
  items.forEach((el, n) => el.setAttribute('aria-selected', String(n === index)));
  items[index].scrollIntoView({ block: 'nearest' });
}
function filter(q: string) {
  const { dialog, items } = els();
  const words = q.trim().toLowerCase().split(/\s+/).filter(Boolean);
  items.forEach((el) => { el.hidden = !words.every((w) => (el.dataset.search ?? '').includes(w)); });
  dialog?.querySelectorAll<HTMLElement>('.palette__group').forEach((g) => { g.hidden = !items.some((i) => i.dataset.group === g.dataset.group && !i.hidden); });
  const empty = dialog?.querySelector<HTMLElement>('.palette__empty'); if (empty) empty.hidden = visible().length > 0;
  select(0);
}
export function openPalette() {
  const { dialog, input } = els(); if (!dialog || dialog.open) return;
  dialog.showModal(); if (input) { input.value = ''; filter(''); input.focus(); }
}
const close = () => els().dialog?.close();
function run(el: HTMLElement) {
  close();
  const { action, href } = el.dataset;
  if (action) return runAction(action);
  if (!href) return;
  if (/^(https?:|mailto:)/.test(href)) { window.open(href, '_blank', 'noopener'); return; }
  if (href.endsWith('.pdf') || href.endsWith('.vcf')) {
    const a = Object.assign(document.createElement('a'), { href, download: href.endsWith('.pdf') ? 'KeshavSairam_Resume.pdf' : '' });
    document.body.appendChild(a); a.click(); a.remove(); return;
  }
  const url = new URL(href, location.href);
  if (url.pathname === location.pathname && url.search === location.search && url.hash) {
    document.querySelector(url.hash)?.scrollIntoView({ behavior: 'smooth' }); history.replaceState(null, '', url.hash); return;
  }
  navigate(href);
}

document.addEventListener('keydown', (e) => {
  const tag = (e.target as HTMLElement).tagName;
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); els().dialog?.open ? close() : openPalette(); return; }
  if (e.key === '/' && tag !== 'INPUT' && tag !== 'TEXTAREA') { e.preventDefault(); openPalette(); return; }
  if (!els().dialog?.open) return;
  if (e.key === 'ArrowDown') { e.preventDefault(); select(index + 1); }
  if (e.key === 'ArrowUp') { e.preventDefault(); select(index - 1); }
  if (e.key === 'Enter') { e.preventDefault(); const el = visible()[index]; if (el) run(el); }
});
document.addEventListener('input', (e) => { const t = e.target as HTMLElement; if (t.matches('.palette__input')) filter((t as HTMLInputElement).value); });
document.addEventListener('click', (e) => {
  const t = e.target as HTMLElement;
  const item = t.closest<HTMLElement>('.palette__item'); if (item) run(item);
  if (t.matches('.palette')) close();
});
document.addEventListener('mousemove', (e) => { const it = (e.target as HTMLElement).closest<HTMLElement>('.palette__item'); if (it) select(visible().indexOf(it)); });
