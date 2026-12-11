import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const experiences = defineCollection({
  loader: glob({ base: './src/content/experiences', pattern: '*.md' }),
  schema: ({ image }) => z.object({
    name: z.string().min(1),
    category: z.string().min(1),
    summary: z.string().min(1),
    activities: z.array(z.string().min(1)).min(1),
    image: image(),
    imageAlt: z.string().min(1),
    cardOrder: z.number().int().positive().optional(),
    gallery: z.array(z.object({ file: z.string().min(1), alt: z.string().min(1) })).optional(),
  }),
});

const legal = defineCollection({
  loader: glob({ base: './src/content/legal', pattern: '*.md' }),
  schema: z.object({
    title: z.string().min(1),
    description: z.string().min(1),
  }),
});

export const collections = { experiences, legal };
