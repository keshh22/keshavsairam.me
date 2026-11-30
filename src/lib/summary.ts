// Plain-text summary for the "Copy recruiter summary" action (pastes cleanly into an ATS, email or notes).
import { site } from '../data/site';
import { snapshot } from '../data/hiring';
import { experience, fmtMonth } from '../data/experience';
import { publications } from '../data/publications';
import { activeChannels } from '../data/contact';

export const recruiterSummary = [
  `${site.name}: ${site.headline}`,
  ...snapshot.map((s) => `${s.label}: ${s.value} (${s.detail})`),
  `Experience: ${experience.map((r) => `${r.title}, ${r.company} (${fmtMonth(r.start)}–${fmtMonth(r.end)})`).join('; ')}`,
  `Publications: ${publications.map((p) => `${p.publisher} ${p.year}`).join(', ')}`,
  [`Email: ${site.email}`, ...activeChannels.filter((c) => c.placement.includes('contact')).map((c) => `${c.label}: ${c.url}`), `Portfolio: ${site.url}`].join(' · '),
].join('\n');
