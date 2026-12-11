/**
 * Pilares de contenido: son las categorías del blog.
 * Nombres, descripciones e iconos salen de "De qué escribo" en la maqueta del home.
 * `listed: false` deja el pilar fuera de los filtros y de las cards de pilares.
 */
export interface PillarInfo {
  name: string;
  /** Nombre corto, para espacios estrechos como el lomo de un tomo en el home. */
  short: string;
  description: string;
  /** Contenido SVG (viewBox 0 0 24 24, trazo en currentColor). */
  icon: string;
  listed: boolean;
}

export const PILLARS = {
  arquitectura: {
    name: 'Arquitectura de software',
    short: 'Arquitectura',
    description:
      'Clean Architecture, Vertical Slice, monolitos modulares y DDD.',
    icon: '<path d="M12 3 2 8l10 5 10-5-10-5Z"/><path d="m2 12 10 5 10-5"/><path d="m2 16 10 5 10-5"/>',
    listed: true,
  },
  dotnet: {
    name: '.NET y C#',
    short: '.NET y C#',
    description: 'ASP.NET Core, APIs y lo nuevo de cada versión del lenguaje.',
    icon: '<path d="m8 7-5 5 5 5"/><path d="m16 7 5 5-5 5"/><path d="m14 4-4 16"/>',
    listed: true,
  },
  datos: {
    name: 'EF Core y datos',
    short: 'EF Core',
    description: 'Consultas, rendimiento, migraciones y PostgreSQL.',
    icon: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5"/><path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
    listed: true,
  },
  ia: {
    name: 'IA en .NET',
    short: 'IA en .NET',
    description: 'LLMs, servidores MCP, RAG y agentes desde C#.',
    icon: '<path d="M11 3l1.8 4.7 4.7 1.8-4.7 1.8L11 16l-1.8-4.7L4.5 9.5l4.7-1.8L11 3Z"/><path d="M18.5 14.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8.8-2.2Z"/>',
    listed: true,
  },
  general: {
    name: 'General',
    short: 'General',
    description: 'Lo que no encaja en los cuatro pilares de contenido.',
    icon: '<circle cx="12" cy="12" r="9"/>',
    listed: false,
  },
} as const satisfies Record<string, PillarInfo>;

export type PillarKey = keyof typeof PILLARS;

/** Claves para el enum del schema de contenido. */
export const PILLAR_KEYS = Object.keys(PILLARS) as [PillarKey, ...PillarKey[]];

export interface Pillar extends PillarInfo {
  key: PillarKey;
  /** Número de orden visible ("01"…), solo para los pilares listados. */
  number: string;
}

/** Pilares que aparecen en filtros, cards y páginas /blog/pilar/[pilar]. */
export const LISTED_PILLARS: Pillar[] = (
  Object.entries(PILLARS) as [PillarKey, PillarInfo][]
)
  .filter(([, info]) => info.listed)
  .map(([key, info], index) => ({
    key,
    ...info,
    number: String(index + 1).padStart(2, '0'),
  }));

export function pillarName(key: PillarKey): string {
  return PILLARS[key].name;
}

/** Página del pilar; los no listados (general) enlazan al blog completo. */
export function pillarUrl(key: PillarKey): string {
  return PILLARS[key].listed ? `/blog/pilar/${key}/` : '/blog/';
}
