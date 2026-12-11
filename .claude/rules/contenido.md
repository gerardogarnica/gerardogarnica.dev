---
paths:
  - "src/content/**"
  - "src/content.config.ts"
  - "src/lib/posts.ts"
  - "src/lib/pillars.ts"
  - "src/lib/reading-time.ts"
  - "src/pages/blog/**"
  - "src/pages/rss.xml.ts"
---

# Artículos y publicación

## Frontmatter

El schema está en `src/content.config.ts`.

- `draft` vale **`true` por defecto**.
- Un artículo se publica solo con `draft: false` y una `pubDate`. Un `refine` exige `pubDate` cuando `draft` es `false`.
- Una fecha sin hora (`pubDate: 2027-01-07`) se interpreta como las 05:00 GMT-5, la hora de envío de NETamente, para que el artículo no salga antes del correo.
- El YAML convierte las fechas sin hora en medianoche UTC, así que una fecha exactamente a las `00:00:00Z` también se trata como fecha sin hora.
- Una fecha con hora y zona (`2027-01-07T05:00:00-05:00`) se respeta tal cual.
- Las fechas se muestran en español y en la zona `America/Guayaquil` (`SITE_TIMEZONE`), para que no cambien según dónde se haga el build.

## Estados

`postStatus()` clasifica cada artículo:

- **borrador:** `draft: true`, o sin `pubDate`;
- **programado:** `pubDate` en el futuro;
- **publicado:** el resto.

Cómo los ven las funciones de lectura:

- `getPosts()` devuelve todo en desarrollo, y solo los publicados en el build de producción.
- `getPublishedPosts()` devuelve solo los publicados en cualquier entorno. La usa el RSS.
- Ambas ordenan por `pubDate` descendente, con los artículos sin fecha primero.

Los artículos no publicados no se construyen, así que tampoco llegan al sitemap.

## Calendario

- El envío de NETamente es quincenal, los jueves a las 05:00 (GMT-5).
- El artículo debe quedar publicado a esa misma hora.
- Un artículo programado se integra a `main` con antelación, y el build lo omite hasta su `pubDate`. Por eso hace falta un build y un despliegue después de esa hora; todavía no está configurado.

## Pilares

Cada artículo pertenece a un pilar (`pillar`), que es su categoría:

| `pillar` | Categoría | Incluye |
| --- | --- | --- |
| `arquitectura` | Arquitectura de software | Clean Architecture, Vertical Slice, monolito modular, patrones |
| `dotnet` | .NET y C# | ASP.NET Core, APIs, C# y el runtime |
| `datos` | EF Core y datos | Consultas, rendimiento, migraciones, Dapper |
| `ia` | IA en .NET | Microsoft.Extensions.AI, Semantic Kernel, servidores MCP en C# |
| `general` | General | Lo que no encaja en los otros cuatro |

- `general` no aparece en los filtros del blog, en `/blog/pilar/[pilar]` ni en las cards de pilares (`listed: false`), y su etiqueta enlaza a `/blog`.
- *Construyendo en público*, testing, DevOps y despliegue, y novedades de .NET son series (`series`) o etiquetas (`tags`), no pilares.

## Cuerpo del artículo

- **Bloques de código:** el título de la cabecera sale del meta (` ```csharp title="Archivo.cs" `). Sin `title`, se muestra el lenguaje.
- **MDX:** `<Callout>` está disponible sin importarlo.
- **Tabla de contenidos:** se arma solo con los `h2`.
- **"Sigue leyendo":** muestra hasta 2 artículos del mismo pilar.
- **Estilo:** español neutro, tuteando al lector, práctico y sin relleno.
