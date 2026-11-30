// Interactive widgets. Currently just the benchmark chart on research case-study pages.
import { onPage } from './lifecycle';

onPage(() => {
  const charts = Array.from(document.querySelectorAll<HTMLElement>('[data-bench]'));
  const offs: Array<() => void> = [];
  for (const chart of charts) {
    const min = Number(chart.dataset.min), max = Number(chart.dataset.max);
    const tip = chart.querySelector<HTMLElement>('[data-tip]')!;
    const setMetric = (m: string) => {
      chart.querySelectorAll<HTMLElement>('[data-metric-btn]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.metricBtn === m)));
      let best = -1; let bestEl: HTMLElement | null = null;
      chart.querySelectorAll<HTMLElement>('[data-row]').forEach((row) => {
        const v = row.dataset[m] ? Number(row.dataset[m]) : NaN;
        const dot = row.querySelector<HTMLElement>('.bench__dot')!;
        row.classList.toggle('is-na', Number.isNaN(v));
        row.classList.remove('is-best');
        if (!Number.isNaN(v)) {
          dot.style.left = `${((v - min) / (max - min)) * 100}%`;
          dot.dataset.value = v.toFixed(4).replace(/0+$/, '').replace(/\.$/, '');
          if (v > best) { best = v; bestEl = row; }
        }
      });
      (bestEl as HTMLElement | null)?.classList.add('is-best');
      chart.dataset.metric = m;
    };
    const onClick = (e: Event) => { const b = (e.target as HTMLElement).closest<HTMLElement>('[data-metric-btn]'); if (b) setMetric(b.dataset.metricBtn!); };
    const onOver = (e: PointerEvent) => {
      const row = (e.target as HTMLElement).closest<HTMLElement>('[data-row]');
      if (!row || row.classList.contains('is-na')) { tip.hidden = true; return; }
      const dot = row.querySelector<HTMLElement>('.bench__dot')!;
      const r = chart.getBoundingClientRect(); const d = dot.getBoundingClientRect();
      const label = chart.querySelector<HTMLElement>(`[data-metric-btn="${chart.dataset.metric}"]`)?.textContent;
      tip.innerHTML = `<b>${row.dataset.model}</b><span>${row.dataset.group}</span><span>${label}: <b>${dot.dataset.value}</b></span>`;
      tip.hidden = false;
      tip.style.left = `${Math.min(d.left - r.left + d.width / 2, r.width - 90)}px`;
      tip.style.top = `${d.top - r.top}px`;
    };
    const onLeave = () => { tip.hidden = true; };
    chart.addEventListener('click', onClick); chart.addEventListener('pointermove', onOver); chart.addEventListener('pointerleave', onLeave);
    setMetric('accuracy');
    offs.push(() => { chart.removeEventListener('click', onClick); chart.removeEventListener('pointermove', onOver); chart.removeEventListener('pointerleave', onLeave); });
  }
  return () => offs.forEach((f) => f());
});
