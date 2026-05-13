# Arriendalo MVP

MVP estatico para presentar el flujo inicial de Arriendalo sin Supabase ni credenciales.

## Como abrirlo

Puedes abrir directamente `index.html` en el navegador.

Para mostrar solo la vista cliente/demandante, abre `vista-cliente.html`.

## Para enviar a cliente

La forma recomendada es publicarlo completo en GitHub Pages. No envies solo `index.html` o `vista-cliente.html`, porque dependen de los archivos locales de `assets/css` y `assets/js`.

Rutas esperadas al publicarlo:

- Demo completa: `/index.html`
- Vista cliente: `/vista-cliente.html`

Tambien puedes levantar un servidor local:

```bash
npm run start
```

Luego entra a:

```text
http://localhost:4173
```

## Rutas incluidas

- `#/` Marketplace y busqueda.
- `#/producto/:id` Detalle de producto.
- `#/reservar/:id` Solicitud de reserva.
- `#/perfil/:id` Perfil basico de oferente.
- `#/publicar` Publicacion de producto.
- `#/mis-solicitudes` Flujo del demandante.
- `#/mis-publicaciones` Flujo del oferente.
- `#/admin` Backoffice operativo.
- `#/blueprint` Service Blueprint resumido.

## Base conceptual

Este MVP conecta aprendizajes del grafo:

- Artesanos Flow: catalogo, fotos, detalle y operacion.
- Vanessa Daroch Web: conversion, checkout futuro y abandono.
- Pomelli Studio: perfiles, assets y brief de publicacion.
- PostVenta Master: panel, estados y trazabilidad.
- Megamente: Lean Startup, Value Proposition Design, Buyer Journey, Service Blueprint y metricas de marketplace.

## Proximo paso tecnico

Cuando haya credenciales, este MVP puede migrar a Supabase con tablas para `profiles`, `items`, `rental_requests`, `reviews`, `availability_blocks` y `admin_events`.
