export const SITE_NAME = 'Gerardo Garnica';
export const SITE_TAGLINE = '.NET moderno, explicado en español';
export const SITE_TITLE = `${SITE_NAME} | ${SITE_TAGLINE}`;
export const SITE_DESCRIPTION =
  'Artículos prácticos sobre .NET, C#, arquitectura de software, EF Core e IA, en español.';

/** Pilares de contenido: son las categorías del blog. */
export const PILLARS = {
  arquitectura: 'Arquitectura de software',
  dotnet: '.NET y C#',
  datos: 'EF Core y datos',
  ia: 'IA en .NET',
  general: 'General',
} as const;

export type Pillar = keyof typeof PILLARS;

export const PILLAR_IDS = Object.keys(PILLARS) as [Pillar, ...Pillar[]];
