import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { PILLAR_KEYS } from './lib/pillars';

const DATE_ONLY = /^\d{4}-\d{2}-\d{2}$/;
/** 05:00 en GMT-5 (America/Guayaquil) son las 10:00 UTC. */
const SEND_TIME_UTC_MS = 10 * 60 * 60 * 1000;

/**
 * Las fechas sin hora se interpretan como las 05:00 en GMT-5, la hora de envío
 * de NETamente, para que el filtro de artículos futuros no publique nada antes
 * del correo. Las fechas con hora no cambian.
 * El YAML del frontmatter convierte `2026-12-10` en medianoche UTC, por eso una
 * fecha exactamente a las 00:00:00 UTC se trata como fecha sin hora.
 */
function dateOnlyAtSendTime(value: unknown): unknown {
  if (typeof value === 'string' && DATE_ONLY.test(value.trim())) {
    return new Date(Date.parse(`${value.trim()}T00:00:00Z`) + SEND_TIME_UTC_MS);
  }
  if (value instanceof Date && value.getTime() % (24 * 60 * 60 * 1000) === 0) {
    return new Date(value.getTime() + SEND_TIME_UTC_MS);
  }
  return value;
}

const siteDate = z.preprocess(dateOnlyAtSendTime, z.coerce.date());

const blog = defineCollection({
  loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
  schema: z
    .object({
      title: z.string(),
      description: z.string(),
      // Opcional mientras el artículo es borrador; obligatoria al publicarlo.
      pubDate: siteDate.optional(),
      updatedDate: siteDate.optional(),
      pillar: z.enum(PILLAR_KEYS),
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
