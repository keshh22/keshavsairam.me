# keshavsairam.me

Portfolio for Keshav Sairam, built with [Astro](https://astro.build). Static output, no backend.

```bash
npm install
npm run dev       # http://localhost:4321 with live reload
npm run build     # production build → dist/
npm run preview   # serve the production build
npm run og        # regenerate public/og.png (link-preview image) after changing site.ts
```

## Where to change things

All content is data. You should almost never need to touch a component.

| To change… | Edit |
|---|---|
| Name, headline, summary, status pill, email, section order | `src/data/site.ts` |
| Contact channels (LinkedIn, Calendly, GitHub, Scholar…) | `src/data/contact.ts` |
| "At a glance" card and the stats row in the hero | `src/data/hiring.ts` |
| Jobs (bullets, impact numbers, stack) | `src/data/experience.ts` |
| Degrees | `src/data/education.ts` |
| Papers, key results, benchmark chart data | `src/data/publications.ts` |
| Skill groups | `src/data/skills.ts` |
| Projects and case studies (one file each) | `src/content/projects/*.md` |
| Colors, fonts, radii | `src/styles/tokens.css` |
| Resume download | add `public/Keshav_Sairam_Resume.pdf`; the buttons appear automatically |

**Adding a job:** add an entry to `experience.ts`. Roles are sorted newest first automatically, with durations calculated for you.

**Adding a project:** copy any file in `src/content/projects/` and edit the front-matter. `featured: true` makes it a large card; otherwise it goes in the "More projects" list. `order` sets its position.

## Structure

```
src/
  data/                 ← all content (see table above)
  content/projects/     ← project write-ups (Markdown)
  components/
    layout/             Header, Footer, CommandPalette (⌘K / mobile menu)
    sections/           Hero, Experience, Research, Projects, Skills, Education, Contact
    interactive/        BenchmarkChart (on the exoplanet write-up)
    ui/                 SectionHeader
  lib/                  build-time helpers (resume check, recruiter summary)
  scripts/              small client scripts: theme, menu, scroll reveal, copy buttons
  pages/                index, work/[slug], 404, keshav-sairam.vcf
  styles/               tokens.css (colors, fonts), base.css (shared classes)
```

Page layout, top to bottom: hero with an "At a glance" card, work experience (newest first), research, projects, skills, education, contact.

See `DEPLOY.md` to put it on keshavsairam.me.
