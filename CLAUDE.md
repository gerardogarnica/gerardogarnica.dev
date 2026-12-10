# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Estado del repositorio

Sitio personal y blog de Gerardo Garnica en gerardogarnica.dev: ".NET moderno, explicado en español". El blog va acompañado del newsletter **NETamente**.

El sitio en Astro ya tiene la base visual de las maquetas: header, footer, home, artículo, blog con filtros por pilar, Sobre mí y Proyectos. Faltan el despliegue con Dokploy y la integración con Kit (ver "Pendientes").

- `docs/Decisión de Marca.md` es la fuente de verdad de marca, estructura, stack y tono. Consúltalo antes de decidir algo de producto o diseño.
- `docs/Identidad Visual - Sitio.html` contiene las maquetas del home, el artículo y el blog; `docs/Identidad Visual - Identidad.html`, los conceptos de logo y la hoja de color y tipografía. Son exportaciones empaquetadas: un grep directo no encuentra su contenido. Cada página está en el JSON de `<script type="__bundler/manifest">` como gzip en base64 (campo `data`), y `__bundler/page_order` da el orden. Para revisarlas, decodifícalas a un directorio temporal (por ejemplo con `zlib.gunzipSync` en Node; no hay Python instalado). Cada página decodificada es a su vez otro paquete: el marcado está en `<script type="__bundler/template">`, como una cadena JSON. Las maquetas usan estilos inline, sin variables CSS. Ignora `support.js`, `<x-dc>`, `<helmet>`, `<sc-for>`, `<sc-if>`, `data-props` y el script `DCLogic`: son del lienzo de diseño.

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
  consts.ts             # nombre, title, description, bio, zona horaria y SOCIAL_LINKS (redes del footer)
  content.config.ts     # colección "blog": glob loader + schema Zod
  content/blog/         # artículos .md / .mdx; el nombre del archivo es el slug
  lib/
    pillars.ts          # PILLARS (nombre, descripción, icono, listed), LISTED_PILLARS, pillarUrl()
    posts.ts            # getPosts(), getPublishedPosts(), postStatus(), relatedPosts(), postUrl(), formatDate()
    reading-time.ts     # minutos de lectura desde post.body, sin contar bloques de código
    shiki-code-block.ts # transformer de Shiki: cabecera y botón "Copiar" de los bloques de código
  scripts/copy-code.ts  # activa los botones "Copiar" (mejora progresiva)
  layouts/BaseLayout.astro  # <html lang="es">, head, "Saltar al contenido", Header, <main id="contenido">, Footer
  components/
    Header.astro        # logo {GG} + menú; aria-current en la sección actual
    Footer.astro        # GitHub, LinkedIn (solo si tienen URL) y RSS
    Hero.astro          # portada del home
    ArticleCard.astro   # variantes card (home), compact ("Sigue leyendo") y row (listado del blog)
    PillarCard.astro    # card de "De qué escribo"; usa PillarIcon.astro
    PostList.astro      # listado del blog con filtros por pilar (enlaces, sin JavaScript)
    SubscribeForm.astro # bloque de NETamente; variantes home y article
    Avatar.astro        # tamaños hero (256 px), signature (72 px) y meta (40 px)
    TableOfContents.astro, AuthorBio.astro, PageHeader.astro, PostDate.astro
    Callout.astro       # recuadro destacado para MDX
  styles/global.css     # Tailwind, fuentes, tokens, utilidades y estilos del cuerpo del artículo
  pages/                # index, blog/index, blog/pilar/[pilar], blog/[slug], sobre-mi, proyectos, 404, rss.xml.ts
```

`astro.config.mjs` define `site`, las integraciones de MDX y sitemap, Shiki con `github-dark` (tema provisional) y el transformer de bloques de código, y Tailwind a través de `@tailwindcss/vite`.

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

Un artículo nuevo no se publica hasta poner `draft: false` y una `pubDate`. Una fecha sin hora (`pubDate: 2027-01-07`) se interpreta como las 05:00 en GMT-5, la hora de envío de NETamente, para que el artículo no salga antes del correo. Una fecha con hora y zona (`2027-01-07T05:00:00-05:00`) no cambia. Como el YAML convierte las fechas sin hora en medianoche UTC, una fecha exactamente a las `00:00:00Z` también se trata como fecha sin hora.

Las fechas se muestran en español y en la zona `America/Guayaquil` (`SITE_TIMEZONE`), para que no cambien según dónde se haga el build.

`postStatus()` clasifica cada artículo en uno de tres estados:

- **borrador:** `draft: true`, o sin `pubDate`.
- **programado:** `pubDate` posterior al momento actual.
- **publicado:** el resto.

Lee siempre los artículos con `getPosts()` o `getPublishedPosts()` de `src/lib/posts.ts`, nunca con `getCollection` directamente.

- `getPosts()` devuelve todo en desarrollo; en producción, solo los publicados al momento del build.
- `getPublishedPosts()` devuelve solo los publicados en cualquier entorno. Lo usa el RSS, para que nunca entren borradores ni programados.
- Ambas ordenan por `pubDate` descendente, con los artículos sin fecha al inicio.

Como los artículos no publicados no se construyen, tampoco llegan al sitemap. Las URLs de artículo se generan con `postUrl()` y quedan como `/blog/<slug>/`.

**Cuerpo del artículo.**

- `.article-body`, en `global.css`, da estilo al Markdown renderizado: párrafos, `h2`/`h3`, listas, código en línea y enlaces.
- Los bloques de código muestran una cabecera con el nombre de archivo, que sale del meta del bloque (` ```csharp title="Archivo.cs" `), o con el lenguaje si no hay `title`. El botón "Copiar" nace oculto y lo activa `scripts/copy-code.ts`.
- En MDX, `<Callout>` está disponible sin importarlo, porque la página lo pasa en `<Content components={{ Callout }} />`.
- La tabla de contenidos se arma con los `h2` de `headings` que devuelve `render()`.
- El tiempo de lectura se calcula con `readingTime(post.body)` (unas 200 palabras por minuto, mínimo 1). En Astro 7 el procesador de Markdown por defecto es Sätteri, no remark, así que no se usa un plugin remark.
- "Sigue leyendo" muestra hasta 2 artículos del mismo pilar (`relatedPosts()`).

**Rutas.**

| Ruta | Contenido |
| --- | --- |
| `/` | Artículos recientes, suscripción a NETamente y una línea sobre el autor |
| `/blog` | Todos los artículos, filtrables por pilar, con suscripción |
| `/blog/pilar/[pilar]` | Artículos de un pilar; solo los cuatro pilares listados, no `general` |
| `/blog/[slug]` | Artículo, con firma del autor |
| `/sobre-mi` | Trayectoria y pilares |
| `/proyectos` | Productos propios y trabajo con clientes |

El home es el blog, no un portafolio. El menú va fijo arriba. NETamente no tiene página propia: la suscripción se hace desde el formulario del home y del final de cada artículo. Los filtros del blog son enlaces a `/blog/pilar/[pilar]`, con el activo marcado con `aria-current`. `general` no aparece en los filtros ni en las cards de pilares (`listed: false` en `pillars.ts`), y su etiqueta enlaza a `/blog`. Las rutas y los slugs van en español, por ejemplo `/blog/clean-architecture-en-net`.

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

**Implementación.** En `src/styles/global.css`, cada modo define sus variables `--gg-*`: el oscuro en `:root` y `[data-theme='dark']`, el claro en `[data-theme='light']`. Tailwind las expone con `@theme inline`. **En los componentes usa solo estos tokens, nunca colores sueltos**, para que el modo claro funcione. Las transparencias se escriben con la opacidad de Tailwind (`bg-accent/12`) o con `color-mix()` sobre el token.

| Utilidad (`bg-`, `text-`, `border-`…) | Uso | Oscuro |
| --- | --- | --- |
| `bg`, `surface`, `fg`, `muted`, `accent` | Paleta de marca | ver tabla anterior |
| `fg-body` | Cuerpo del artículo | `#D5DCE3` |
| `fg-lead` | Bajada del hero | `#A8B0BC` |
| `subtle` | Comentario `//` del hero | `#6B7380` |
| `accent-hover` | Hover de enlaces y botones ámbar | `#FBBF24` |
| `on-accent` | Texto sobre fondo ámbar | `#0E1116` |
| `border` | Tarjetas y separadores | `#262C36` |
| `border-strong` | Header y hero | `#2E3644` |
| `control` | Bordes de inputs, chips y botones secundarios | `#3A4250` |
| `hero`, `hero-dots` | Fondo del hero y su cuadrícula de puntos | `#141C28`, `#46536A` |
| `header` | Header fijo, translúcido (+ `shadow-header`) | `rgb(24 30 39 / 0.92)` |
| `avatar` | Círculo del avatar sin foto | `#1F2630` |
| `callout-bg`, `callout-border` | Recuadro destacado; el borde también enmarca la suscripción | `#1A160D`, `#3A2E14` |
| `code-*` | Bloques de código: `code-bg` `#0B0E13`, cabecera, borde, texto y botón | iguales en ambos modos |

Los valores claros de estos tokens son provisionales (escala stone/amber de Tailwind) y están marcados en el CSS. Los bloques de código se quedan oscuros en ambos modos.

Otras utilidades propias de `global.css`: `container-site` (1120 px de ancho útil y 24 px de margen lateral), `eyebrow` (etiqueta del pilar en versalitas ámbar) y `braces`, que pone llaves ámbar alrededor de un texto con `::before`/`::after`. El logo `{GG}` y la etiqueta `{20+ años}` usan `braces` porque Prettier separaba las llaves escritas en el marcado.

El modo cambia solo al cambiar `data-theme`; no hace falta duplicar clases con `dark:`. La variante `dark:` sigue a `data-theme` y no a `prefers-color-scheme`. `BaseLayout` arranca en oscuro y pasa a claro si `localStorage.theme === 'light'`; el botón para cambiar de modo todavía no existe. Las fuentes se importan por peso desde Fontsource en `global.css`, sin Google Fonts. El foco visible (`:focus-visible`) es un contorno ámbar en todo el sitio.

La hoja de color también muestra una alternativa en azul (`#38BDF8` / `#0369A1`). No es la marca, que usa el acento ámbar.

- Tipografía: títulos en Space Grotesk 700, texto en Inter 400 (18 px, interlineado 1,7), código en JetBrains Mono.
- Logo `{GG}` en JetBrains Mono 700: llaves en ámbar, iniciales en el color de texto.
- El title del sitio es `Gerardo Garnica | .NET moderno, explicado en español`. El nombre completo aparece en el header, en `/sobre-mi` y en la firma de cada artículo.

## Qué no hacer

- No añadir un CMS: los artículos viven en Markdown dentro del repositorio. Tampoco propongas de nuevo las opciones descartadas: backend en .NET (ASP.NET Core, PostgreSQL, React), Buttondown, beehiiv o Listmonk.
- No dar protagonismo a la marca ".NET": ni logos de Microsoft ni ".NET" como elemento principal de la identidad. La marca es Gerardo Garnica y `{GG}`.
- No poner NETamente en el menú ni crearle una página propia.

## Pendientes

- **Tema propio de Shiki:** palabras clave en ámbar y tipos en celeste (`#7DD3FC`), como en la maqueta del artículo. Hoy se usa `github-dark`.
- **Tabla de contenidos:** resaltar la sección activa al hacer scroll.
- **Suscripción:** conectar `SubscribeForm` con Kit; tiene un `TODO` y hoy no envía nada.
- **Redes:** completar las URLs de GitHub y LinkedIn en `SOCIAL_LINKS` (`consts.ts`); mientras estén vacías, el footer no las muestra.
- **Textos provisionales** de `/sobre-mi` y `/proyectos`, marcados con `TODO`.
- **Foto:** agregar `src/assets/gerardo.jpg`; `Avatar` la usa sola con `<Image>`.
- **Favicon:** siguen los de la plantilla de Astro.
- **Selector de modo claro/oscuro.**
- **Enlace al código:** agregarlo al schema, porque el correo de NETamente lo necesita.
- **Build programado** después de la hora de cada envío (ver "Flujo de publicación").
