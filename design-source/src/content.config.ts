import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { topicSlugs, teamIds } from './data/site';

// One file per guide in src/content/guides. The file name is the URL slug:
// src/content/guides/rule-of-40.mdx  ->  /startup/rule-of-40 (the topic comes from frontmatter).
const guides = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/guides' }),
  schema: z.object({
    title: z.string(),
    /** One or two sentences under the title. Also used as the meta description. */
    description: z.string(),
    topic: z.enum(topicSlugs),
    /** Small label shown in guide lists, e.g. "SaaS Metrics". Should match one of the topic's subtopics. */
    subtopic: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    readTime: z.number().int().positive(),
    author: z.enum(teamIds),
    reviewer: z.enum(teamIds).optional(),
    goodFor: z.string().optional(),
    /** Rank for "Most read" sorting: 1 is the most read. Leave out to sort last. */
    popularity: z.number().int().positive().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { guides };
