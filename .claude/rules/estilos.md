---
paths:
  - "src/components/**"
  - "src/layouts/**"
  - "src/pages/**/*.astro"
  - "src/styles/**"
  - "src/scripts/**"
  - "astro.config.mjs"
---

# Estilos y componentes

## Colores y modos

**Tokens.**
- Cada modo define sus variables `--gg-*` en `src/styles/global.css`: el oscuro (el predeterminado) en `:root` y `[data-theme='dark']`, el claro en `[data-theme='light']`.
- Tailwind las expone con `@theme inline` como utilidades: `bg-surface`, `text-muted`, `border-control`, etc.
- Los valores y el uso de cada token están en ese archivo.
- Las transparencias se escriben con la opacidad de Tailwind (`bg-accent/12`) o con `color-mix()` sobre el token. Nunca con colores sueltos.

**Modo claro.**
- Las maquetas solo existen en modo oscuro, y los valores claros son provisionales (están marcados en el CSS). Pregunta antes de inventar otros.
- Los bloques de código se quedan oscuros en ambos modos.
- La paleta de marca es la de la hoja de color de la identidad. La alternativa en azul (`#38BDF8` / `#0369A1`) no es la marca: el acento es ámbar.

**Cambio de modo.**
- El modo depende solo de `data-theme`, y la variante `dark:` sigue a `data-theme`, no a `prefers-color-scheme`. No dupliques clases con `dark:`; úsala solo para mostrar u ocultar algo según el modo.
- Un script en línea en el `<head>` de `BaseLayout` aplica `localStorage.theme === 'light'` antes de pintar, para evitar el parpadeo.
- `ThemeToggle` guarda `'light'` o borra la clave.

## Tipografía y utilidades

- **Fuentes:** títulos en Space Grotesk 700, texto en Inter 400 (18 px, interlineado 1,7) y código en JetBrains Mono. Se importan desde Fontsource en `global.css`; no se usa Google Fonts.
- **Home:** sigue el mundo de la estantería descrito en `DESIGN.md`. Sus títulos, los lomos y el sello van en Archivo condensada (`font-shelf`, extra bold, con `font-stretch` entre 68 % y 85 %), y sus colores propios son los tokens `wall`, `shelf`, `ghost`, `seal`, `on-seal` y `--gg-depth`. El resto de las páginas mantiene Space Grotesk y las tarjetas redondeadas.
- **Logo:** `{GG}` en JetBrains Mono 700, con las llaves en ámbar.
- **`braces`:** pone las llaves con CSS. Úsala en lugar de escribirlas en el marcado, porque Prettier las separa del texto.
- **Otras utilidades:** `container-site` (1120 px de ancho útil) y `eyebrow` (etiqueta del pilar).
- **Foco visible:** un contorno ámbar en todo el sitio.

## Mejora progresiva

Los controles que dependen de JavaScript nacen con `hidden` y los muestra su script: el botón "Copiar" de los bloques de código y `ThemeToggle`.

## Animación al hacer scroll (`data-reveal`)

**Qué hace.**
- Es solo CSS (`animation-timeline: view()` en `global.css`), sin JavaScript, y sigue la posición del scroll, no un tiempo.
- El elemento aparece con un fundido al entrar en pantalla y se desvanece al salir, en ambos sentidos.
- Es decorativa: sin soporte (`@supports`) o con `prefers-reduced-motion: reduce`, el elemento se ve sin animación y no hay fallback en JavaScript.

**Cómo usarla.**
- Ponla en el contenedor (`li`), no en la card.
- `--reveal-index` (0, 1, 2…, en el `style`) escalona la entrada de una fila de cards desde 72rem.
- La entrada dura hasta `cover 40%`. Con un rango más corto, el efecto se confunde con el propio scroll y no se percibe.
- Usa las propiedades sueltas (`animation-name`, `animation-duration: auto`…), no el shorthand `animation`: al minificar, Lightning CSS cambia su duración `auto` por `0s`.
