export const SITE_NAME = 'Gerardo Garnica';
export const SITE_TAGLINE = '.NET moderno, explicado en español';
export const SITE_TITLE = `${SITE_NAME} | ${SITE_TAGLINE}`;
export const SITE_DESCRIPTION =
  'Artículos prácticos sobre .NET, C#, arquitectura de software, EF Core e IA, en español.';
export const SITE_DOMAIN = 'gerardogarnica.dev';

/** Bio corta: firma de los artículos. */
export const AUTHOR_BIO =
  'Desarrollador de software con más de 20 años de experiencia, especializado en arquitectura y .NET.';

/** Zona horaria de las fechas del sitio y de los envíos de NETamente (GMT-5). */
export const SITE_TIMEZONE = 'America/Guayaquil';

/**
 * Jueves del primer envío de NETamente (AAAA-MM-DD). Mientras no haya artículos
 * con fecha, el home calcula desde aquí las fechas de los próximos tomos.
 * Fecha tentativa: confírmala antes del lanzamiento.
 */
export const FIRST_SEND_DATE: string | undefined = '2027-01-14';

/**
 * Redes del footer. Un enlace con URL vacía no se muestra.
 * TODO: completar cuando estén reservados los handles.
 */
export const SOCIAL_LINKS = {
  github: '',
  linkedin: '',
};
