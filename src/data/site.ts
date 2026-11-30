// ─────────────────────────────────────────────────────────────
// Site-wide settings: identity, status, links, section order.
// Most day-to-day edits happen here and in the other files in src/data/.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: 'Keshav Sairam',
  url: 'https://keshavsairam.me',
  title: 'Keshav Sairam · AI / ML Engineer',
  description:
    'AI / ML engineer and Data Science Team Lead shipping LLM systems on AWS and Azure. Two peer-reviewed papers. Open to ML, AI, data science and software engineering roles.',
  headline: 'AI / ML engineer who ships LLM systems to production.',
  // The hero headline cycles through `rotate` between `before` and `after`.
  headlineParts: {
    before: 'AI / ML engineer who ships',
    rotate: ['LLM systems to production.', 'GenAI assistants on AWS.', 'graph-based RAG.', 'NL-to-SQL agents.'],
    after: '',
  },
  // Two or three sentences under your name in the hero.
  summary:
    'Data Science Team Lead at Emplay, leading a GenAI assistant on AWS for 5,000+ Cisco Solutions Engineers. Previously shipped an NL-to-SQL assistant used by 350+ factory workers at Trelleborg, and published two peer-reviewed papers.',
  shortTitle: 'AI / ML Engineer', // shown next to your name in the header
  focus: ['LLM systems', 'Machine learning', 'Data science'],
  role: 'Data Science Team Lead',
  company: 'Emplay',
  email: 'keshavsairam1234@gmail.com',
  location: 'Bangalore, India',
  timezone: 'Asia/Kolkata',
  timezoneLabel: 'Bangalore',
  // Shown in the green status pill at the top of the page.
  status: 'Open to ML · AI · Data science · SWE roles',
  // The PDF in public/. Downloads are saved as "KeshavSairam_Resume.pdf". Replace the file to update it.
  resume: '/KeshavSairam_Resume.pdf',
  resumeUpdated: 'Nov 2026',
};

// Page sections, in order. Nav links and section numbers come from this list.
// To reorder, change this list and the order in src/pages/index.astro.
export const sections = [
  { id: 'experience', label: 'Experience', nav: true },
  { id: 'research', label: 'Research', nav: true },
  { id: 'projects', label: 'Projects', nav: true },
  { id: 'skills', label: 'Skills', nav: true },
  { id: 'education', label: 'Education', nav: true },
  { id: 'resume', label: 'Resume', nav: false },
  { id: 'contact', label: 'Contact', nav: true },
] as const;

export type SectionId = (typeof sections)[number]['id'];
export const sectionNumber = (id: SectionId) =>
  String(sections.findIndex((s) => s.id === id) + 1).padStart(2, '0');
