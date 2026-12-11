---
paths:
  - "docs/**"
---

# Cómo leer las maquetas de `docs/`

`docs/Identidad Visual - Sitio.html` y `docs/Identidad Visual - Identidad.html` son exportaciones empaquetadas. Un grep directo no encuentra su contenido.

1. **Primera capa:** cada página está en el JSON de `<script type="__bundler/manifest">`, comprimida con gzip y codificada en base64 (campo `data`). `__bundler/page_order` da el orden de las páginas.
2. **Decodificación:** hazla en un directorio temporal con Node (`zlib.gunzipSync`). No hay Python instalado.
3. **Segunda capa:** cada página decodificada es otro paquete. El marcado está en `<script type="__bundler/template">`, como una cadena JSON.
4. **Qué esperar:** las maquetas usan estilos en línea, sin variables CSS. Úsalas como referencia visual, no como código para copiar.
5. **Qué ignorar:** `support.js`, `<x-dc>`, `<helmet>`, `<sc-for>`, `<sc-if>`, `data-props` y el script `DCLogic`. Son del lienzo de diseño.
