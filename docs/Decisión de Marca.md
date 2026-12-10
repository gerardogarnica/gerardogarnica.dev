# Decisión de marca: Gerardo Garnica

Nov 8, 2026 · @Gerardo

## Decisión

El blog se publica con mi nombre completo en gerardogarnica.dev, acompañado de un newsletter con marca propia: NETamente.

| Elemento | Decisión |
| --- | --- |
| Marca del sitio | Gerardo Garnica |
| Dominio | gerardogarnica.dev (ya registrado) |
| Frase principal | .NET moderno, explicado en español |
| Title del sitio | Gerardo Garnica \| .NET moderno, explicado en español |
| Newsletter | NETamente |
| Audiencia | Developers hispanohablantes de Latinoamérica y España, foco en .NET |

## Por qué

El nombre completo evita una migración futura, que fue la preocupación inicial al ver blogs que cambiaron de marca abstracta a nombre propio.

- Mismo patrón que los referentes: milanjovanovic.tech y juliocasal.com.
- El dominio ya es mío: sin costo nuevo y sin reputación que construir en otro sitio.
- Es único y buscable; todo lo publicado suma a mi reputación personal.
- Da credibilidad para trabajo con clientes y no ata el blog a un tema.

**Descartada:** *Codea con Gerardo* (codeacongerardo.dev). Es más cercana, pero requiere dominio nuevo, es larga, "codear" se percibe informal y "Gerardo" solo no es buscable. Se reconsidera si el foco principal pasa a YouTube o cursos.

**Riesgo a cuidar:** que el sitio se lea como portafolio. Se resuelve con la estructura (ver abajo).

## Newsletter: NETamente

NETamente aporta la cercanía que el nombre completo no tiene y es el activo principal a construir desde el día uno, igual que *The .NET Weekly* de Milan.

- Juego de palabras: "netamente" (puramente, claramente) con NET dentro.
- Uso: "¿leíste el NETamente de esta semana?"
- La suscripción se hace desde el home y el blog, sin página propia.
- Frecuencia: quincenal, los jueves a las 05:00 (GMT-5). Pasa a semanal tras 3 meses sin fallar una edición y con al menos 4 artículos de reserva.
- Lanzamiento con 2 o 3 artículos listos; el artículo se publica en el blog a la misma hora del envío.
- Plataforma: Kit (ver Stack técnico).

**Regla:** cada artículo del blog es una edición de NETamente. El correo lleva el contenido completo, un párrafo personal al inicio y enlaces al artículo y al código. Los envíos solo por newsletter son excepcionales, para avisos puntuales.

## Identidad visual y tono

El logo es `{GG}` en ámbar: las iniciales entre llaves, en tipografía monoespaciada. El tono es español neutro, tuteando y sin relleno.

| Elemento | Decisión |
| --- | --- |
| Logo | `{GG}` en JetBrains Mono 700; llaves en ámbar, iniciales en el color de texto |
| Acento | Ámbar: #F59E0B en modo oscuro, #B45309 en modo claro |
| Neutros | Fondo oscuro #0E1116, superficie #161B22, texto #E6EDF3 y #9BA3AF; fondo claro #FAFAF9, texto #111827 |
| Tipografía | Títulos en Space Grotesk 700, texto en Inter 400 (18 px, interlineado 1,7), código en JetBrains Mono |
| Modos | Oscuro y claro |

- Evitar logos de Microsoft y ".NET" como elemento principal de la marca.
- Tono: español neutro, de tú, directo y práctico.
- URLs en español, por ejemplo /blog/clean-architecture-en-net.
- Nombre completo visible en header, about y firma de cada artículo.
- Lienzo de referencia: [Identidad visual Gerardo Garnica](https://claude.ai/artifact/SdsqBAExrdUXJhav97VsHV).

## Estructura del sitio

El home es el blog, no el portafolio; proyectos y servicios pasan a páginas secundarias.

| Ruta | Contenido |
| --- | --- |
| / | Artículos recientes, suscripción a NETamente y una línea sobre mí |
| /blog | Todos los artículos, filtrables por pilar, con suscripción a NETamente |
| /sobre-mi | Trayectoria y pilares de contenido |
| /proyectos | Productos propios y trabajo con clientes |

## Stack técnico

El sitio es estático, hecho con Astro y alojado en la VPS propia, y NETamente se envía con Kit; no hay CMS.

| Pieza | Decisión |
| --- | --- |
| Sitio | Astro, con los artículos en Markdown dentro del repositorio |
| Hosting | VPS propia, administrada con Dokploy |
| Newsletter | Kit, plan gratis (hasta 10.000 suscriptores, con API) |
| Integración | Al publicar, un paso de CI crea el borrador de la edición con la API de Kit; luego se agrega el párrafo personal y se programa |
| Descartados | .NET + PostgreSQL + React, ASP.NET Core + Markdown; Buttondown, beehiiv y Listmonk |

Las campañas RSS de Kit son de pago; por eso el borrador se crea por API.

## Pilares de contenido

El blog se organiza en cuatro pilares que rotan entre ediciones de NETamente.

| Pilar | Qué incluye |
| --- | --- |
| Arquitectura de software | Clean Architecture, Vertical Slice, monolito modular, patrones |
| .NET y C# | ASP.NET Core, APIs, C# y el runtime |
| EF Core y datos | Consultas, rendimiento, migraciones, Dapper |
| IA en .NET | Microsoft.Extensions.AI, Semantic Kernel, servidores MCP en C# |

Como series o etiquetas, no pilares: *Construyendo en público*, testing, DevOps y despliegue, y novedades de .NET.

## Roadmap

El orden de trabajo hasta el lanzamiento.

1. **Identidad visual** (hecho): logo {GG} en ámbar, paleta y tipografía.
2. **Plan de contenido** (hecho): 42 ideas y los 3 artículos del lanzamiento en el [Calendario editorial](https://claude.ai/artifact/1thrYGwMm5y5PkU9iz42eg).
3. **Diseño del sitio** (hecho): maquetas del home, el artículo y el blog, en la página Sitio del [lienzo de diseño](https://claude.ai/artifact/SdsqBAExrdUXJhav97VsHV). Menú fijo arriba sin enlace a NETamente.
4. **Paso a Claude Code**: configurar el repositorio y empezar la implementación del sitio.
5. **Implementación**: proyecto en Astro, despliegue con Dokploy e integración con la API de Kit.
6. **Lanzamiento**: reservar handles, crear la cuenta de Kit y fijar el primer jueves.

## Pendientes

- [x] Confirmar la frase principal o elegir una alternativa
- [ ] Reservar handles: X, LinkedIn, YouTube, GitHub, Bluesky
- [x] Definir 3 o 4 pilares de contenido
- [x] Decidir plataforma de NETamente
- [x] Bocetar el logo GG y sus variantes
- [ ] Reestructurar gerardogarnica.dev con el home centrado en el blog
