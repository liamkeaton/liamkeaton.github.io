import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
  // Files are named YYYY-MM-DD-slug.md (the Jekyll convention); the URL slug
  // drops the date so existing links like /writing/japan/ keep working.
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/posts',
    generateId: ({ entry }) => entry.replace(/\.md$/, '').replace(/^\d{4}-\d{2}-\d{2}-/, ''),
  }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    excerpt: z.string(),
    tags: z
      .union([z.string(), z.array(z.string())])
      .transform((t) => (Array.isArray(t) ? t : t.split(/[\s,]+/).filter(Boolean))),
    draft: z.boolean().default(false),
  }),
});

export const collections = { posts };
