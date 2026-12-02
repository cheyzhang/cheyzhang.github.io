import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '**/[^_]*.md' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      when: z.string(),
      date: z.coerce.date(), // used for sorting, newest first
      color: z.enum(['sky', 'sage', 'clay', 'mauve']).default('sky'),
      image: image().optional(), // leave out to show the 作 tile
      imageAlt: z.string().default(''),
      link: z.string().optional(),
      linkLabel: z.string().default('view'),
      tags: z.array(z.enum(['research', 'games', 'data viz', 'tools'])).default([]),
    }),
});

export const collections = { projects };
