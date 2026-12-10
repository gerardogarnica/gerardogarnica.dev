# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Estado del repositorio

Sitio personal y blog de Gerardo Garnica en gerardogarnica.dev: ".NET moderno, explicado en español". El blog va acompañado del newsletter **NETamente**.

Todavía no hay código: el repositorio solo contiene `docs/`. El siguiente paso es crear el proyecto Astro en la raíz.

- `docs/Decisión de Marca.md` es la fuente de verdad de marca, estructura, stack y tono. Consúltalo antes de decidir algo de producto o diseño.
- `docs/Identidad Visual - Sitio.html` contiene las maquetas del home, el artículo y el blog; `docs/Identidad Visual - Identidad.html`, los conceptos de logo y la hoja de color y tipografía. Son exportaciones empaquetadas: un grep directo no encuentra su contenido. Cada página está en el JSON de `<script type="__bundler/manifest">` como gzip en base64 (campo `data`), y `__bundler/page_order` da el orden. Para revisarlas, decodifícalas a un directorio temporal (por ejemplo con `zlib.gunzipSync` en Node; no hay Python instalado) y busca ahí. Las maquetas usan estilos inline, sin variables CSS.

## Stack técnico (decidido)

| Pieza | Decisión |
| --- | --- |
| Sitio | Astro, estático; artículos en Markdown dentro del repositorio, sin CMS |
| Hosting | VPS propia, administrada con Dokploy |
| Newsletter | Kit, plan gratis (con API) |
| Integración | Al publicar un artículo, un paso de CI crea el borrador de la edición con la API de Kit |

## Comandos

Una vez creado el proyecto Astro (scripts estándar de `npm create astro`):

```sh
npm install
npm run dev        # servidor local
npm run build      # genera el sitio estático en dist/
npm run preview    # sirve el build localmente
npx astro check    # verificación de tipos de .astro y TypeScript
```

Aún no hay tests ni linter definidos.

## Arquitectura

**Contenido.** Cada artículo es un archivo Markdown en una colección de contenido de Astro. El frontmatter debe incluir al menos el título, la fecha de publicación, la categoría y el enlace al código, porque el blog filtra por categoría y el correo enlaza al artículo y al código.

**Rutas.**

| Ruta | Contenido |
| --- | --- |
| `/` | Artículos recientes, suscripción a NETamente y una línea sobre el autor |
| `/blog` | Todos los artículos, filtrables por pilar, con suscripción |
| `/blog/[slug]` | Artículo, con firma del autor |
| `/sobre-mi` | Trayectoria y pilares |
| `/proyectos` | Productos propios y trabajo con clientes |

El home es el blog, no un portafolio. El menú va fijo arriba. NETamente no tiene página propia: la suscripción se hace desde el formulario de Kit en `/` y `/blog`. Las rutas y los slugs van en español, por ejemplo `/blog/clean-architecture-en-net`.

**Flujo de publicación.** Cada artículo es una edición de NETamente:

1. El artículo se agrega en Markdown y se integra a `main`.
2. CI construye y despliega el sitio en Dokploy y crea el **borrador** de la edición con la API de Kit, con el contenido completo del artículo y los enlaces al artículo y al código. Se usa la API porque las campañas RSS de Kit son de pago.
3. El autor añade a mano un párrafo personal al inicio y programa el envío.

El envío es quincenal, los jueves a las 05:00 (GMT-5), y el artículo debe quedar publicado en el sitio a esa misma hora. Falta decidir cómo hacerlo en un sitio estático, por ejemplo con un build programado o con artículos de fecha futura que se ocultan hasta su hora. La API key de Kit se guarda como secreto de CI o de Dokploy, nunca en el repositorio.

## Convenciones de los artículos

- Español neutro, tuteando al lector, directo, práctico y sin relleno. Lo mismo aplica a los textos del sitio.
- Los cuatro pilares son las categorías del blog, y cada artículo pertenece a una:

  | Categoría | Qué incluye |
  | --- | --- |
  | Arquitectura de software | Clean Architecture, Vertical Slice, monolito modular, patrones |
  | .NET y C# | ASP.NET Core, APIs, C# y el runtime |
  | EF Core y datos | Consultas, rendimiento, migraciones, Dapper |
  | IA en .NET | Microsoft.Extensions.AI, Semantic Kernel, servidores MCP en C# |

- *Construyendo en público*, testing, DevOps y despliegue, y novedades de .NET son series o etiquetas, no categorías.

## Tokens de diseño

El modo oscuro es el predeterminado; el modo claro es la alternativa.

Paleta de marca, tomada de la hoja de color de la identidad:

| Token | Oscuro (por defecto) | Claro |
| --- | --- | --- |
| Acento ámbar | `#F59E0B` | `#B45309` |
| Fondo | `#0E1116` | `#FAFAF9` |
| Superficie | `#161B22` | sin definir |
| Texto | `#E6EDF3` | `#111827` |
| Texto secundario | `#9BA3AF` | sin definir |

La superficie y el texto secundario del modo claro no están definidos en ningún documento, y las maquetas del sitio solo existen en modo oscuro. Pregunta antes de inventar esos valores.

Las maquetas del sitio usan además estos tonos para el modo oscuro:

| Uso | Valor |
| --- | --- |
| Hover de enlaces | `#FBBF24` |
| Borde de tarjetas | `#262C36` |
| Borde de inputs, botones secundarios y chips de filtro | `#3A4250` |
| Borde del header y del hero | `#2E3644` |
| Header fijo (con blur) | `rgba(24, 30, 39, 0.92)` |
| Fondo del hero | `#141C28`, con patrón de puntos `#46536A` |
| Cuerpo del artículo | `#D5DCE3` |
| Bajada del hero | `#A8B0BC` |
| Comentario `//` del hero | `#6B7380` |
| Bloque de código | `#0B0E13`; tipos en `#7DD3FC` y palabras clave en ámbar |
| Callout | Fondo `#1A160D`, borde `#3A2E14` (también es el borde de la caja de suscripción) |
| Placeholder de avatar | `#1F2630`, con borde ámbar |

La hoja de color también muestra una alternativa en azul (`#38BDF8` / `#0369A1`). No es la marca, que usa el acento ámbar.

- Tipografía: títulos en Space Grotesk 700, texto en Inter 400 (18 px, interlineado 1,7), código en JetBrains Mono.
- Logo `{GG}` en JetBrains Mono 700: llaves en ámbar, iniciales en el color de texto.
- El title del sitio es `Gerardo Garnica | .NET moderno, explicado en español`. El nombre completo aparece en el header, en `/sobre-mi` y en la firma de cada artículo.

## Qué no hacer

- No añadir un CMS: los artículos viven en Markdown dentro del repositorio. Tampoco propongas de nuevo las opciones descartadas: backend en .NET (ASP.NET Core, PostgreSQL, React), Buttondown, beehiiv o Listmonk.
- No dar protagonismo a la marca ".NET": ni logos de Microsoft ni ".NET" como elemento principal de la identidad. La marca es Gerardo Garnica y `{GG}`.
- No poner NETamente en el menú ni crearle una página propia.
