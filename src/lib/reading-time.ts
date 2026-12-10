const WORDS_PER_MINUTE = 200;

/** Bloques de código cercados (``` o ~~~), que no cuentan como lectura. */
const FENCED_CODE = /^[ \t]*(`{3,}|~{3,})[^\n]*\n[\s\S]*?^[ \t]*\1[ \t]*$/gm;
/** Líneas import/export de MDX. */
const MDX_ESM = /^(?:import|export)\s.*$/gm;
/** Etiquetas HTML/JSX; su texto interior sí cuenta. */
const TAGS = /<[^>]+>/g;
/** Destino de enlaces e imágenes: `](url)`. */
const LINK_TARGETS = /\]\([^)]*\)/g;
const WORD = /[\p{L}\p{N}][\p{L}\p{N}'’-]*/gu;

export function countWords(markdown: string): number {
  const text = markdown
    .replace(FENCED_CODE, ' ')
    .replace(MDX_ESM, ' ')
    .replace(TAGS, ' ')
    .replace(LINK_TARGETS, ']');
  return text.match(WORD)?.length ?? 0;
}

/** Minutos de lectura (~200 palabras por minuto, mínimo 1), sin contar el código. */
export function readingTime(markdown: string | undefined): number {
  return Math.max(1, Math.ceil(countWords(markdown ?? '') / WORDS_PER_MINUTE));
}
