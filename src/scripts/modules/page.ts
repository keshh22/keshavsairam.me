// Per-page behaviors: reveal, count-up, nav scroll-spy, card spotlight, clock.
import { onPage } from './lifecycle';
import { reduceMotion } from './ui';

onPage(() => {
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -6% 0px' });
  document.querySelectorAll('.reveal:not(.is-in)').forEach((el) => {
    // Reveal anything already on screen right away (e.g. after scroll restoration), then observe the rest.
    const r = el.getBoundingClientRect();
    if (r.top < innerHeight && r.bottom > 0) el.classList.add('is-in'); else io.observe(el);
  });
  return () => io.disconnect();
});

// Count-up for numbers marked data-count ("98.99%", "<3s", "2"…): animates the numeric part.
onPage(() => {
  const els = Array.from(document.querySelectorAll<HTMLElement>('[data-count]'));
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return; io.unobserve(e.target);
    const el = e.target as HTMLElement; const final = el.dataset.count!;
    const m = final.match(/^(\D*)([\d.,]+)(.*)$/); if (!m || reduceMotion()) { el.textContent = final; return; }
    const [, pre, num, post] = m; const target = parseFloat(num.replace(/,/g, '')); const dec = (num.split('.')[1] ?? '').length;
    const t0 = performance.now(); const dur = 1100;
    const tick = (now: number) => {
      const k = Math.min(1, (now - t0) / dur); const v = target * (1 - Math.pow(1 - k, 3));
      el.textContent = `${pre}${v.toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec })}${post}`;
      if (k < 1) requestAnimationFrame(tick); else el.textContent = final;
    };
    requestAnimationFrame(tick);
  }), { threshold: 0.6 });
  els.forEach((el) => io.observe(el));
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
  const h = (e: PointerEvent) => {
    const el = (e.target as HTMLElement).closest<HTMLElement>('[data-spot]'); if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - r.left}px`); el.style.setProperty('--my', `${e.clientY - r.top}px`);
  };
  document.addEventListener('pointermove', h);
  return () => document.removeEventListener('pointermove', h);
});

onPage(() => {
  const els = document.querySelectorAll<HTMLElement>('[data-clock]'); if (!els.length) return;
  const tick = () => els.forEach((el) => { el.textContent = new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit', timeZone: el.dataset.clock }).format(new Date()); });
  tick(); const id = setInterval(tick, 15000); return () => clearInterval(id);
});

// Experience rail: fills as you scroll; each role's dot lights up once the fill reaches it.
onPage(() => {
  const list = document.querySelector<HTMLElement>('[data-rail]'); if (!list) return;
  const items = Array.from(list.querySelectorAll<HTMLElement>('[data-rail-item]'));
  let raf = 0;
  const update = () => {
    raf = 0;
    const r = list.getBoundingClientRect();
    const mark = innerHeight * 0.6;
    const p = Math.max(0, Math.min(1, (mark - r.top - 30) / Math.max(1, r.height - 60)));
    list.style.setProperty('--rail', p.toFixed(4));
    items.forEach((it) => it.classList.toggle('is-lit', it.getBoundingClientRect().top + 32 < mark));
  };
  const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
  update();
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll);
  return () => { removeEventListener('scroll', onScroll); removeEventListener('resize', onScroll); cancelAnimationFrame(raf); };
});
