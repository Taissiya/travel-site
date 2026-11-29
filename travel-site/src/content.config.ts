import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { RUBRICS } from './site.config';

const posts = defineCollection({
  // Каждая статья — папка в src/content/posts/ с файлом index.md и фотографиями рядом
  loader: glob({ pattern: '**/index.md', base: './src/content/posts' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      date: z.coerce.date(),
      cover: image(),
      rubric: z.enum(Object.keys(RUBRICS) as [string, ...string[]]),
      country: z.string(),
      city: z.string().optional(),
      featured: z.boolean().default(false),
      draft: z.boolean().default(false),
    }),
});

export const collections = { posts };
