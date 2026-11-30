// Per-page behaviors: scroll reveal, nav scroll-spy, local clock.
import { onPage } from './lifecycle';

onPage(() => {
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -6% 0px' });
  document.querySelectorAll('.reveal:not(.is-in)').forEach((el) => {
    // Reveal anything already on screen right away (e.g. after scroll restoration), then observe the rest.
    const r = el.getBoundingClientRect();
    if (r.top < innerHeight && r.bottom > 0) el.classList.add('is-in'); else io.observe(el);
  });
  return () => io.disconnect();
});

onPage(() => {
  const links = Array.from(document.querySelectorAll<HTMLElement>('[data-nav]'));
  if (!links.length) return;
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) links.forEach((l) => l.classList.toggle('is-active', l.dataset.nav === e.target.id));
  }), { rootMargin: '-45% 0px -50% 0px' });
  links.forEach((l) => { const s = document.getElementById(l.dataset.nav!); if (s) io.observe(s); });
  return () => io.disconnect();
});


onPage(() => {
  const els = document.querySelectorAll<HTMLElement>('[data-clock]'); if (!els.length) return;
  const tick = () => els.forEach((el) => { el.textContent = new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit', timeZone: el.dataset.clock }).format(new Date()); });
  tick(); const id = setInterval(tick, 15000); return () => clearInterval(id);
});

