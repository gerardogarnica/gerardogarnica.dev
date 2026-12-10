import type { ShikiConfig } from 'astro';

type ShikiTransformer = NonNullable<ShikiConfig['transformers']>[number];
type HastRoot = Parameters<NonNullable<ShikiTransformer['root']>>[0];
type HastElement = Extract<HastRoot['children'][number], { type: 'element' }>;

const LANGUAGE_LABELS: Record<string, string> = {
  csharp: 'C#',
  cs: 'C#',
  fsharp: 'F#',
  ts: 'TypeScript',
  typescript: 'TypeScript',
  js: 'JavaScript',
  javascript: 'JavaScript',
  json: 'JSON',
  jsonc: 'JSON',
  yaml: 'YAML',
  yml: 'YAML',
  xml: 'XML',
  html: 'HTML',
  css: 'CSS',
  sql: 'SQL',
  bash: 'Bash',
  sh: 'Shell',
  shell: 'Shell',
  powershell: 'PowerShell',
  ps1: 'PowerShell',
  dockerfile: 'Dockerfile',
  http: 'HTTP',
  plaintext: 'Texto',
  text: 'Texto',
  txt: 'Texto',
};

/** Lee `title="Archivo.cs"` del meta del bloque (```csharp title="Archivo.cs"). */
function parseTitle(meta: string | undefined): string | undefined {
  const match = meta?.match(/title=(?:"([^"]*)"|'([^']*)'|(\S+))/);
  return match?.[1] ?? match?.[2] ?? match?.[3];
}

/**
 * Envuelve cada bloque en un `.code-block` con cabecera: nombre de archivo (o lenguaje)
 * y un botón "Copiar". El botón nace oculto y lo activa src/scripts/copy-code.ts
 * (mejora progresiva: sin JavaScript no aparece).
 */
export function codeBlockTransformer(): ShikiTransformer {
  return {
    name: 'gg:code-block',
    root(root) {
      const lang = this.options.lang;
      const label =
        parseTitle(this.options.meta?.__raw) ?? LANGUAGE_LABELS[lang] ?? lang;

      root.children = [
        {
          type: 'element',
          tagName: 'div',
          properties: { className: ['code-block'], dataLanguage: lang },
          children: [
            {
              type: 'element',
              tagName: 'div',
              properties: { className: ['code-block__header'] },
              children: [
                {
                  type: 'element',
                  tagName: 'span',
                  properties: { className: ['code-block__title'] },
                  children: [{ type: 'text', value: label }],
                },
                {
                  type: 'element',
                  tagName: 'button',
                  properties: {
                    type: 'button',
                    className: ['code-block__copy'],
                    dataCopyCode: '',
                    ariaLive: 'polite',
                    hidden: true,
                  },
                  children: [{ type: 'text', value: 'Copiar' }],
                },
              ],
            },
            ...root.children.filter(
              (node): node is HastElement => node.type === 'element',
            ),
          ],
        },
      ];
    },
  };
}
