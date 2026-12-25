import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
  loader: glob({
    base: './posts',
    pattern: '*/index.md',
    generateId: ({entry}) => entry.split('/')[0],
  }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    date: z.string().date(),
    category: z.enum(['demo', 'fun-ideas']),
    artifact: z.boolean().default(false),
  }),
});

export const collections = { posts };
