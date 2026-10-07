import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const writing = defineCollection({
  loader: glob({ base: './src/content/writing', pattern: '**/[^_]*.{md,mdx}' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      date: z.coerce.date(),
      updated: z.coerce.date().optional(),
      tags: z.array(z.string()).default([]),
      cover: image().optional(),
      draft: z.boolean().default(false),
    }),
});

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '**/*.md' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      when: z.string(),
      date: z.coerce.date(), // used for sorting
      image: image(),
      imageAlt: z.string(),
      link: z.string().optional(),
      linkLabel: z.string().default('view'),
      tags: z.array(z.string()).default([]),
      featured: z.boolean().default(false),
    }),
});

const films = defineCollection({
  loader: glob({ base: './src/content/films', pattern: '**/[^_]*.md' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      year: z.number().optional(), // release year
      director: z.string().optional(),
      poster: image().optional(),
      rating: z.number().min(0).max(5).optional(), // half stars ok, e.g. 4.5
      watched: z.coerce.date().optional(),
      favorite: z.boolean().default(false),
      draft: z.boolean().default(false),
    }),
});

export const collections = { writing, projects, films };
