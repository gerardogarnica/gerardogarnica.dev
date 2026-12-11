# CLAUDE.md

Sitio personal y blog de Gerardo Garnica en gerardogarnica.dev: ".NET moderno, explicado en español", acompañado del newsletter **NETamente**. Es un sitio Astro estático; los artículos son Markdown o MDX dentro del repositorio.

## Fuentes de verdad

- `docs/Decisión de Marca.md`: marca, estructura, stack y tono. Consúltalo antes de decidir algo de producto o diseño.
- `DESIGN.md`: sistema visual del home (la estantería de NETamente): tokens, tipografía, componentes y reglas. Consúltalo antes de cambiar el home o llevar ese estilo a otras páginas.
- `docs/Identidad Visual - Sitio.html` (maquetas del home, el artículo y el blog, solo en modo oscuro) y `docs/Identidad Visual - Identidad.html` (logo, color y tipografía). Son paquetes comprimidos: un grep directo no encuentra su contenido. Cómo leerlos: `.claude/rules/maquetas.md`.

## Stack (decidido)

- **Sitio:** Astro estático, sin CMS.
- **Hosting:** VPS propia con Dokploy.
- **Newsletter:** Kit, plan gratis, con API.
- **Integración:** al publicar un artículo, CI despliega el sitio y crea con la API de Kit el **borrador** de la edición, con el artículo completo y los enlaces al artículo y al código. Se usa la API porque las campañas RSS de Kit son de pago. El autor añade a mano un párrafo personal y programa el envío.
- La API key de Kit va como secreto de CI o de Dokploy, nunca en el repositorio.

## Comandos

Se necesitan Node 26 (`.nvmrc`) y pnpm 11.

```sh
pnpm dev      # http://localhost:4321; muestra borradores y programados
pnpm build    # dist/, solo artículos publicados
pnpm preview  # sirve dist/
pnpm check    # astro check
pnpm format   # Prettier con los plugins de Astro y Tailwind
```

- **Verificar un cambio:** `pnpm check` debe dar 0 errores, 0 avisos y 0 hints, y `pnpm build` debe terminar sin avisos. No hay tests ni linter.
- **Servidor en segundo plano:** `pnpm astro dev --background`, y después `pnpm astro dev status | logs | stop`.
- **Archivos `.mdx` nuevos:** si agregas uno con el servidor encendido y su página da error 500 (`UnknownContentCollectionError`), reinicia el servidor.

## Trampas conocidas

- TypeScript está fijado en `~6.0`: `@astrojs/check` todavía no admite TypeScript 7.
- pnpm 11 rechaza paquetes publicados hace muy poco. Las excepciones están en `minimumReleaseAgeExclude` de `pnpm-workspace.yaml`.
- Astro 7 procesa el Markdown con Sätteri, no con remark: los plugins remark no sirven. Por eso el tiempo de lectura se calcula desde `post.body`.
- `.prettierignore` excluye `docs/`, `CLAUDE.md` y `.claude/`.

## Reglas generales

- Lee los artículos con `getPosts()` o `getPublishedPosts()` de `src/lib/posts.ts`, nunca con `getCollection`.
- En los componentes usa solo los tokens de color de `global.css`, nunca colores sueltos, para que el modo claro funcione.
- Los textos del sitio y de los artículos van en español neutro, tuteando al lector, directos y sin relleno. Las rutas y los slugs también van en español (`/blog/clean-architecture-en-net`).
- Hay más detalle en `.claude/rules/`; cada archivo se carga al trabajar con los archivos que cubre:
  - `contenido.md`: schema, fechas, estados y pilares;
  - `estilos.md`: tokens, modo claro, tipografía y animaciones;
  - `maquetas.md`: cómo leer las maquetas.

## Decisiones de producto

- El home es el blog, no un portafolio.
- El menú va fijo arriba: Blog, Sobre mí y Proyectos.
- NETamente no tiene página propia ni lugar en el menú. La suscripción se hace desde el hero del home (es su única acción) y desde el bloque del final de cada artículo.
- El modo oscuro es el predeterminado.
- Vista previa al compartir: todas las páginas usan la imagen genérica `public/og.png` (1200 × 630). Las etiquetas Open Graph están en `BaseLayout`, y los artículos agregan sus fechas, pilar y tags. Si cambian la frase principal o la foto, hay que regenerar la imagen.

## Qué no hacer

- No añadir un CMS.
- No volver a proponer las opciones descartadas:
  - un backend en .NET (ASP.NET Core, PostgreSQL, React);
  - Buttondown, beehiiv o Listmonk.
- No dar protagonismo a la marca ".NET": nada de logos de Microsoft ni de ".NET" como elemento principal. La marca es Gerardo Garnica y `{GG}`.

## Pendientes

- **Despliegue:** con Dokploy, y un build programado después de la hora de cada envío (ver `.claude/rules/contenido.md`).
- **Fecha del primer envío:** tentativa el jueves 14 de enero de 2027 (`FIRST_SEND_DATE` en `consts.ts`); falta confirmarla. Sin artículos publicados, los lomos vacíos del home se fechan desde ahí.
- **Suscripción:** conectar con Kit el formulario de `SubscribeFields`, que comparten el hero y `SubscribeForm` (tiene un `TODO`).
- **Tema de Shiki:** uno propio, con palabras clave en ámbar y tipos en celeste (`#7DD3FC`), como en la maqueta del artículo. Hoy se usa `github-dark`.
- **Tabla de contenidos:** resaltar la sección activa al hacer scroll.
- **Redes:** URLs de GitHub y LinkedIn en `SOCIAL_LINKS` (`consts.ts`). Mientras estén vacías, el footer las oculta.
- **Textos provisionales** de `/sobre-mi` y `/proyectos` (marcados con `TODO`).
- **Favicon:** siguen los de la plantilla de Astro.
- **Vista previa por artículo:** imágenes generadas en el build con el título y el pilar de cada artículo, en lugar de la genérica.
- **Enlace al código:** agregarlo al schema, porque el correo de NETamente lo necesita.
