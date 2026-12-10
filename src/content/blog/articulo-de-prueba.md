---
title: 'Artículo de prueba'
description: 'Artículo en borrador para validar la colección, el resaltado de código y las rutas del blog.'
pubDate: 2026-12-10
pillar: arquitectura
tags: ['prueba']
draft: true
---

Este artículo existe solo para validar el esqueleto del sitio. Se ve con `pnpm dev`, pero no se publica en producción ni en el RSS.

## Qué valida

- La colección `blog` y su schema.
- El renderizado de Markdown: encabezados, listas y código.
- El resaltado de sintaxis con Shiki.

## Un bloque de código en C#

```csharp
public sealed class CrearPedidoHandler(IPedidoRepositorio repo)
{
    public async Task<Result<Guid>> Handle(CrearPedido comando, CancellationToken ct)
    {
        var pedido = Pedido.Crear(comando.ClienteId, comando.Lineas);
        await repo.Agregar(pedido, ct);
        return pedido.Id;
    }
}
```

### Conclusión

Si ves este bloque resaltado, Shiki está funcionando.
