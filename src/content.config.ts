import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Project case studies: one Markdown file per project in src/content/projects/.
export const domains = {
  llm: 'LLMs & NLP',
  research: 'Research',
  ml: 'Deep learning',
  ds: 'Data science',
  cv: 'Computer vision',
  web: 'Web & other',
} as const;

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    year: z.number(),
    domain: z.enum(Object.keys(domains) as [keyof typeof domains, ...(keyof typeof domains)[]]),
    order: z.number(),
    featured: z.boolean().default(false),
    summary: z.string(),
    role: z.string().default('Solo project'),
    pipeline: z.array(z.string()).default([]),
    metrics: z.array(z.object({ value: z.string(), label: z.string() })).default([]),
    stack: z.array(z.string()),
    repo: z.string().optional(),
    live: z.string().optional(),
    paper: z.string().optional(),
    paperLabel: z.string().optional(),
  }),
});

export const collections = { projects };
