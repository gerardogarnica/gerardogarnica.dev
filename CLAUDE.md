# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Estado del repositorio

Sitio personal y blog de Gerardo Garnica en gerardogarnica.dev: ".NET moderno, explicado en español". El blog va acompañado del newsletter **NETamente**.

El esqueleto del sitio en Astro ya existe: rutas mínimas sin diseño, la colección del blog, los tokens de diseño y las fuentes. Faltan los componentes visuales (menú, hero, tarjetas), el despliegue con Dokploy y la integración con Kit.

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

Se necesitan Node 26 (LTS, ver `.nvmrc`; Astro 7 exige ≥ 22.23.4) y pnpm 11.

```sh
pnpm install
pnpm dev           # servidor local en http://localhost:4321 (muestra los borradores)
pnpm build         # sitio estático en dist/ (solo artículos publicados)
pnpm preview       # sirve dist/ localmente
pnpm check         # astro check: tipos de .astro y TypeScript; debe quedar en 0 errores, 0 avisos y 0 hints
pnpm format        # Prettier con los plugins de Astro y Tailwind
```

Para dejar el servidor corriendo en segundo plano, usa `pnpm astro dev --background` y luego `pnpm astro dev status | logs | stop`.

Aún no hay tests ni linter. La verificación de un cambio consiste en correr `pnpm check` y `pnpm build` sin errores ni avisos.

Notas de versiones:

- TypeScript está fijado en `~6.0`, porque `@astrojs/check` todavía no admite TypeScript 7. No lo actualices a la 7.
- pnpm 11 rechaza los paquetes publicados hace muy poco. `pnpm-workspace.yaml` (`minimumReleaseAgeExclude`) lista las excepciones que agregó la instalación inicial.
- `.prettierignore` excluye `docs/` y `CLAUDE.md`: `pnpm format` no los reformatea.

## Arquitectura

**Estructura.**

```
src/
  consts.ts            # nombre, title y description del sitio; PILLARS (id → nombre visible)
  content.config.ts    # colección "blog": glob loader + schema Zod
  content/blog/        # artículos .md / .mdx; el nombre del archivo es el slug
  lib/posts.ts         # getPosts(), getPublishedPosts(), postStatus(), postUrl(), formatDate()
  components/PostDate.astro # <time> con la fecha, o "sin fecha"
  layouts/BaseLayout.astro  # <html lang="es">, title/description, canonical, RSS, data-theme
  styles/global.css    # Tailwind, fuentes, tokens de color y tema
  pages/               # index, blog/index, blog/[slug], sobre-mi, proyectos, 404, rss.xml.ts
```

`astro.config.mjs` define `site`, las integraciones de MDX y sitemap, Shiki con `github-dark` (tema provisional) y Tailwind a través de `@tailwindcss/vite`.

**Contenido.** El schema de un artículo está en `src/content.config.ts`:

| Campo | Tipo |
| --- | --- |
| `title`, `description` | texto |
| `pubDate` | fecha; opcional si `draft` es `true` y obligatoria si es `false` (lo valida un `refine`) |
| `updatedDate` | fecha, opcional |
| `pillar` | `arquitectura`, `dotnet`, `datos`, `ia` o `general` |
| `series` | texto, opcional |
| `tags` | lista de textos, opcional |
| `draft` | booleano, **`true` por defecto** |

Un artículo nuevo no se publica hasta poner `draft: false` y una `pubDate`. Escribe la fecha con hora y zona, por ejemplo `pubDate: 2027-01-07T05:00:00-05:00` para un envío de NETamente.

`postStatus()` clasifica cada artículo en uno de tres estados:

- **borrador:** `draft: true`, o sin `pubDate`.
- **programado:** `pubDate` posterior al momento actual.
- **publicado:** el resto.

Lee siempre los artículos con `getPosts()` o `getPublishedPosts()` de `src/lib/posts.ts`, nunca con `getCollection` directamente.

- `getPosts()` devuelve todo en desarrollo; en producción, solo los publicados al momento del build.
- `getPublishedPosts()` devuelve solo los publicados en cualquier entorno. Lo usa el RSS, para que nunca entren borradores ni programados.
- Ambas ordenan por `pubDate` descendente, con los artículos sin fecha al inicio.

Como los artículos no publicados no se construyen, tampoco llegan al sitemap. Las URLs de artículo se generan con `postUrl()` y quedan como `/blog/<slug>/`.

Falta agregar al schema el enlace al código, que el correo de NETamente necesita.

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

El envío es quincenal, los jueves a las 05:00 (GMT-5), y el artículo debe quedar publicado en el sitio a esa misma hora. Un artículo programado se integra a `main` con antelación y el build lo omite hasta su `pubDate`. Por eso hace falta un build y un despliegue después de esa hora, por ejemplo programados en CI o en Dokploy; todavía no está configurado. La API key de Kit se guarda como secreto de CI o de Dokploy, nunca en el repositorio.

## Convenciones de los artículos

- Español neutro, tuteando al lector, directo, práctico y sin relleno. Lo mismo aplica a los textos del sitio.
- Los pilares son las categorías del blog, y cada artículo pertenece a uno (campo `pillar`):

  | `pillar` | Categoría | Qué incluye |
  | --- | --- | --- |
  | `arquitectura` | Arquitectura de software | Clean Architecture, Vertical Slice, monolito modular, patrones |
  | `dotnet` | .NET y C# | ASP.NET Core, APIs, C# y el runtime |
  | `datos` | EF Core y datos | Consultas, rendimiento, migraciones, Dapper |
  | `ia` | IA en .NET | Microsoft.Extensions.AI, Semantic Kernel, servidores MCP en C# |
  | `general` | General | Lo que no encaja en los cuatro pilares de contenido |

- *Construyendo en público*, testing, DevOps y despliegue, y novedades de .NET son series o etiquetas, no categorías.

## Tokens de diseño

El modo oscuro es el predeterminado; el modo claro es la alternativa.

Paleta de marca, tomada de la hoja de color de la identidad:

| Token | Oscuro (por defecto) | Claro |
| --- | --- | --- |
| Acento ámbar | `#F59E0B` | `#B45309` |
| Fondo | `#0E1116` | `#FAFAF9` |
| Superficie | `#161B22` | `#FEFEFE` |
| Texto | `#E6EDF3` | `#111827` |
| Texto secundario | `#9BA3AF` | `#4B5563` (provisional) |

El texto secundario del modo claro es provisional, y las maquetas del sitio solo existen en modo oscuro. Pregunta antes de inventar otros valores del modo claro.

**Implementación.** En `src/styles/global.css`, cada modo define sus variables `--gg-*`: el oscuro en `:root` y `[data-theme='dark']`, el claro en `[data-theme='light']`. Tailwind las expone con `@theme inline`:

- Colores: `bg`, `surface`, `fg`, `muted` y `accent`, que se usan como `bg-surface`, `text-fg`, `text-muted`, `text-accent`, etc.
- Fuentes: `font-display`, `font-sans` y `font-mono`.

El modo cambia solo al cambiar `data-theme`; no hace falta duplicar clases con `dark:`. La variante `dark:` sigue a `data-theme` y no a `prefers-color-scheme`. `BaseLayout` arranca en oscuro y pasa a claro si `localStorage.theme === 'light'`; el botón para cambiar de modo todavía no existe. Las fuentes se importan por peso desde Fontsource en `global.css`, sin Google Fonts.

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
