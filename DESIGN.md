---
name: Gerardo Garnica
description: ".NET moderno, explicado en español": el blog y la estantería de NETamente.
colors:
  wall: "#191c22"
  wall-line: "#23272e"
  bg: "#0e1116"
  surface: "#161b22"
  fg: "#e6edf3"
  fg-lead: "#a8b0bc"
  muted: "#9ba3af"
  subtle: "#6b7380"
  accent: "#f59e0b"
  accent-hover: "#fbbf24"
  on-accent: "#0e1116"
  shelf-wood: "#3a3226"
  ghost: "#808897"
  control: "#3a4250"
  seal-paper: "#ece7da"
  on-seal: "#15171b"
  border: "#262c36"
  border-strong: "#2e3644"
  header-warm: "#1d1913"
typography:
  display:
    fontFamily: "Archivo Variable, Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(3.25rem, 13vw, 5.5rem)"
    fontWeight: 800
    lineHeight: 0.9
    letterSpacing: "-0.01em"
    fontVariation: "'wdth' 68"
  headline:
    fontFamily: "Archivo Variable, Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "52px"
    fontWeight: 800
    lineHeight: 1
    fontVariation: "'wdth' 72"
  title:
    fontFamily: "Archivo Variable, Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "30px"
    fontWeight: 800
    lineHeight: 1.05
    fontVariation: "'wdth' 80"
  spine-title:
    fontFamily: "Archivo Variable, Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "24px"
    fontWeight: 800
    lineHeight: 1
    fontVariation: "'wdth' 78"
  body:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 600
    lineHeight: 1.4
  volume-number:
    fontFamily: "JetBrains Mono, ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "18px"
    fontWeight: 700
    lineHeight: 1
    fontFeature: "'tnum'"
  seal-ring:
    fontFamily: "Archivo Variable, Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 800
    letterSpacing: "0.12em"
rounded:
  none: "0px"
  full: "9999px"
spacing:
  gutter: "24px"
  form-gap: "10px"
  spine-gap: "6px"
  row: "24px"
  section: "64px"
components:
  spine:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    typography: "{typography.spine-title}"
    rounded: "{rounded.none}"
    padding: "16px 0"
  spine-ghost:
    textColor: "{colors.ghost}"
    rounded: "{rounded.none}"
    padding: "16px 0"
  button-shelf:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    rounded: "{rounded.none}"
    padding: "0 22px"
    height: "48px"
  button-shelf-hover:
    backgroundColor: "{colors.accent-hover}"
  input-shelf:
    textColor: "{colors.fg}"
    rounded: "{rounded.none}"
    padding: "0 16px"
    height: "48px"
  seal:
    backgroundColor: "{colors.seal-paper}"
    textColor: "{colors.on-seal}"
    typography: "{typography.seal-ring}"
    rounded: "{rounded.full}"
    width: "176px"
  header:
    backgroundColor: "{colors.header-warm}"
    textColor: "{colors.fg}"
    padding: "20px 24px"
  index-row:
    textColor: "{colors.fg}"
    typography: "{typography.title}"
    padding: "24px 0"
---

# Design System: Gerardo Garnica

> **Alcance.** Este mundo cubre hoy el home y el header de todo el sitio. El artículo, `/blog`, `/sobre-mi` y `/proyectos` siguen con el aspecto anterior (títulos en Space Grotesk, tarjetas redondeadas, `SubscribeFields` en variante `rounded`) y son candidatos a adoptar este mundo más adelante; hasta entonces, no mezcles los dos en una misma página.
>
> **Modo claro.** Los valores de la frontmatter son los del modo oscuro, el predeterminado y el único que tiene maquetas. Los del modo claro en `src/styles/global.css` (`[data-theme='light']`) son provisionales: pregunta antes de inventar otros.

## Overview

**Creative North Star: "La colección de manuales"**

El home es la estantería de una colección numerada de libros técnicos. Cada artículo de NETamente es un tomo con su número, su título en un lomo de tinta ámbar y su grosor proporcional al tiempo de lectura; los próximos jueves son lomos vacíos, punteados, con su fecha. Sobre una pared de grafito con estantes apenas insinuados y un brillo ámbar detrás de los libros, un sello redondo de papel con la foto del autor y sus 20+ años en software flota inclinado, como un ex libris.

La tipografía es la de un lomo: Archivo condensado y pesado para todo lo que titula, Inter para leer, JetBrains Mono para los números de tomo. Las formas son rectas: lomos, campos y botones sin redondeo; lo único redondo es el sello. El volumen viene de la materia (tablón de madera, sombra blanda bajo los tomos, el sello que flota), no de tarjetas elevadas.

Este mundo rechaza el blog técnico de plantilla: titular centrado sobre una fila de tarjetas de artículos, y el lenguaje visual de producto SaaS.

**Key Characteristics:**

- Pared de grafito con brillo ámbar; el ámbar es tinta de lomo y de acción, no decoración.
- Lomos de tomo con número, título vertical condensado, pilar corto y minutos al pie.
- Lomos vacíos punteados con la fecha del próximo jueves.
- Esquinas rectas en todo, salvo el sello.
- Archivo condensado para titular; Inter para leer; mono solo para números.

## Colors

Grafito frío y papel cálido, con un solo acento: el ámbar de la marca.

### Primary

- **Tinta ámbar** (#f59e0b): fondo de los lomos, botón de suscripción, números de tomo del índice, "en español" del titular, llaves de `{GG}`, foco y el brillo de la pared (al 20 % con `color-mix`).
- **Ámbar encendido** (#fbbf24): hover del botón y de los títulos enlazados.
- **Tinta sobre ámbar** (#0e1116): texto de los lomos y del botón.

### Neutral

- **Pared de grafito** (#191c22): fondo del hero; las líneas de estante se pintan con `fg` al 3 %.
- **Fondo del sitio** (#0e1116): todo lo que no es pared.
- **Texto** (#e6edf3), **bajada** (#a8b0bc), **secundario** (#9ba3af): titulares, texto del hero, metadatos y descripciones.
- **Tablón** (#3a3226): solo el borde inferior de 16 px bajo los tomos.
- **Lomo fantasma** (#808897) con borde **control** (#3a4250): texto y borde punteado de los tomos vacíos.
- **Papel del sello** (#ece7da) y **tinta del sello** (#15171b).
- **Header cálido** (`rgb(29 25 19 / 0.96)`): un tono de madera oscura, distinto del fondo, con desenfoque.
- **Bordes** (#262c36, #2e3644): filas del índice y borde inferior del hero y del header.

### Named Rules

**The Tokens Only Rule.** Ningún componente escribe un color suelto: usa las utilidades de `@theme` (`bg-wall`, `text-ghost`) o `color-mix()` sobre un token. Así el modo claro funciona solo.

**The Amber Is Ink Rule.** El ámbar marca lo que se toca o lo que es un tomo: lomos, botón, números, enlaces, foco. No lo uses de relleno decorativo fuera del brillo de la pared.

## Typography

**Display Font:** Archivo Variable (eje de ancho), con Archivo y `ui-sans-serif` de respaldo. Condensado y en 800, se lee como el lomo de un manual.
**Body Font:** Inter, con `ui-sans-serif` de respaldo. Neutra y cómoda para leer.
**Label/Mono Font:** JetBrains Mono 700, para los números de tomo y el logo `{GG}`.

### Hierarchy

- **Display** (800, `clamp(3.25rem, 13vw, 5.5rem)`, interlineado 0,9, tracking -0,01em, ancho 68 %): solo el titular del hero, con `text-balance`.
- **Headline** (800, 40 px móvil / 52 px desde `sm`, interlineado 1, ancho 72 %): títulos de sección del home ("Índice de la colección").
- **Title** (800, 26 / 30 px, interlineado 1,05, ancho 80 %): títulos del índice; los nombres de pilar usan 34 / 40 px con ancho 75 %.
- **Spine title** (800, 24 px de pie / 19 px apilado, interlineado 1, ancho 78 %): título del lomo, vertical y de abajo hacia arriba en pantallas anchas, hasta 3 líneas.
- **Body** (Inter 400, 16 a 18 px, interlineado 1,625, 34 rem de medida en el hero, 68 ch en el índice): bajada y descripciones.
- **Label** (Inter 600 o 500, 14 a 15 px): etiqueta del campo, enlaces de sección, pilar y minutos.
- **Volume number** (JetBrains Mono 700, 18 px, cifras tabulares): número de tomo en el lomo y en el índice.
- **Seal ring** (Archivo 800, 13 px, tracking 0,12em, en mayúsculas): el texto curvo del sello.

### Named Rules

**The Spine Type Rule.** Todo lo que titula en el home va en Archivo 800 condensado (ancho entre 68 % y 85 %); cuanto más grande el texto, más condensado. Space Grotesk queda solo para el nombre del header y las páginas que aún no adoptan el mundo.

## Layout

- **Contenedor:** `container-site`, 1120 px de ancho útil y 24 px de margen lateral.
- **Hero de escritorio (desde 64 rem):** dos columnas (`29rem` y el resto; `33rem` desde 80 rem). A la izquierda, titular, bajada y formulario; a la derecha, la estantería de pie a toda la altura (entre 26 y 38 rem). Los lomos usan el 74 % de su grosor entre 64 y 80 rem, y el 86 % desde 80 rem. El sello (10,5 rem; 13 rem desde 80 rem) flota entre ambas columnas, a la derecha de la bajada. La estantería muestra hasta tres tomos y un lomo vacío.
- **Hero en móvil y tableta:** titular, bajada, formulario y después la estantería como una pila de libros acostados (hasta 34 rem), con el sello a la derecha del lomo vacío.
- **Ritmo:** 20 px entre bloques del hero, 32 px entre título de sección y contenido, filas del índice con 24 px de aire vertical, secciones separadas por 64 a 96 px.
- **Índice:** filas a todo el ancho con una regla superior de 2 px en `fg` y separadores de 1 px; rejilla número / título y descripción / metadatos.

## Elevation & Depth

Plano por defecto; la profundidad es física y solo la tienen los objetos de la estantería y el header.

**Shadow Vocabulary**

- `0 26px 30px -22px var(--gg-depth)`: sombra del tablón sobre la pared.
- `6px 0 14px var(--gg-depth)` más `inset -6px 0 0` de `on-accent` al 12 %: canto y sombra lateral de cada lomo de pie (en la pila, `0 4px 10px` e `inset 0 -5px 0`).
- `drop-shadow(0 18px 22px var(--gg-depth))`: el sello que flota.
- `0 6px 20px rgb(0 0 0 / 0.35)`: el header fijo.

### Named Rules

**The Soft Object Rule.** Las sombras son blandas y siguen a un objeto (tomo, tablón, sello, header). No hay tarjetas elevadas ni sombras duras desplazadas.

## Shapes

Esquinas rectas (0 px) en lomos, campo de correo, botón y filas; el foco de esos controles también es recto. El sello es el único círculo, con un aro punteado (`stroke-dasharray 2.5 4`), dos puntos ámbar en los costados y la foto recortada en círculo con borde ámbar de 4 px. Los bordes de los controles del home son de 2 px: sólido en `fg` al 85 % para el campo, punteado en `control` para los lomos vacíos.

## Components

### Lomo de tomo (signature)

Un artículo como libro que se puede sacar del estante. Fondo ámbar, texto `on-accent`, número mono arriba, título condensado vertical, pilar corto y minutos al pie. El grosor es el tiempo de lectura (`46 + minutos × 5`, entre 88 y 132, × 0,86 px de pie); el alto varía entre 87 % y 98 % del estante. **Hover y foco:** el lomo sube 18 px del estante (se desplaza 12 px en la pila) en 0,45 s con `cubic-bezier(0.16, 1, 0.3, 1)`; el foco usa contorno en `fg`, sin redondeo. **Entrada:** los tomos suben 36 px a su lugar una vez al cargar, 0,8 s, escalonados 70 ms. Con movimiento reducido, nada se anima.

### Lomo vacío

El próximo envío. Borde de 2 px punteado en `control`, texto `ghost`, número del siguiente tomo y "Jueves 8 de enero". Grosor fijo de 88. No es enlace. En la pila se muestra solo el primero.

### Estante

El tablón es un borde inferior de 16 px en `shelf-wood` con su sombra; solo existe bajo los tomos. Debajo, una nota en `muted` de 14 px explica que el grosor es el tiempo de lectura.

### Sello

Disco de papel de 120 a 176 px, girado -8°, con "GERARDO GARNICA" sobre el arco superior y "20+ AÑOS EN SOFTWARE" derecho en el inferior. Sin foto, el centro queda en ámbar.

### Formulario de suscripción (variante `shelf`)

Campo de 48 px de alto, fondo transparente, borde de 2 px en `fg` al 85 %, 16 px de texto; botón de 48 px en ámbar, Archivo 800 al 85 % de ancho, 22 px de relleno lateral, a todo el ancho en móvil. Hover del botón: `accent-hover`. Etiqueta arriba en Inter 500 y ayuda abajo en `muted`, unida con `aria-describedby`.

### Fila del índice

Número mono ámbar, título Archivo 800 condensado que pasa a `accent-hover` en hover, descripción en `muted` y, a la derecha, pilar, minutos y fecha.

### Header

Fijo arriba, fondo `header` cálido con `backdrop-blur`, borde inferior `border-strong` y sombra `header`. `{GG}` en mono 700 con llaves ámbar y el nombre al lado; navegación en Inter 500 de 15 px, actual en ámbar, hover en `accent-hover`.

## Do's and Don'ts

### Do:

- **Do** titular el home en Archivo Variable 800 condensado (ancho de 68 % a 85 %) y dejar Inter para leer.
- **Do** mostrar cada artículo como un lomo ámbar (#f59e0b) con número mono, título, pilar corto y minutos, con un grosor derivado del tiempo de lectura real.
- **Do** mostrar los próximos envíos como lomos vacíos con borde punteado de 2 px y su fecha real de jueves.
- **Do** usar esquinas rectas (0 px) en lomos, campos y botones del mundo; el sello es el único círculo.
- **Do** usar solo tokens `--gg-*` y `color-mix()` sobre ellos, y respetar `prefers-reduced-motion` en cada animación.

### Don't:

- **Don't** volver al titular centrado sobre una fila de tarjetas de artículos.
- **Don't** usar el lenguaje visual de producto SaaS ni dar protagonismo a la marca ".NET" (nada de logos de Microsoft).
- **Don't** usar sombras duras desplazadas ni tarjetas elevadas; las sombras son blandas y siguen a un objeto.
- **Don't** poner el tablón de madera (#3a3226) fuera de la estantería ni el ámbar como relleno decorativo.
- **Don't** inventar lomos, cifras o testimonios: los tomos y los lomos vacíos salen de los artículos y del calendario de envíos.
- **Don't** añadir etiquetas en versalitas sobre los títulos del mundo (la utilidad `eyebrow` es de las páginas anteriores, no de este sistema).
