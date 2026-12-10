import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { PILLAR_IDS } from './consts';

const blog = defineCollection({
  loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
  schema: z
    .object({
      title: z.string(),
      description: z.string(),
      // Opcional mientras el artículo es borrador; obligatoria al publicarlo.
      pubDate: z.coerce.date().optional(),
      updatedDate: z.coerce.date().optional(),
      pillar: z.enum(PILLAR_IDS),
      series: z.string().optional(),
      tags: z.array(z.string()).optional(),
      draft: z.boolean().default(true),
    })
    .refine((data) => data.draft || data.pubDate !== undefined, {
      message: 'pubDate es obligatoria cuando draft es false.',
      path: ['pubDate'],
    }),
});

export const collections = { blog };
