# Service Blueprint - MVP

## Frontstage

- Busqueda de productos.
- Detalle con fotos, reglas y reputacion.
- Solicitud de reserva.
- Panel de solicitudes.
- Panel de publicaciones.
- Admin operativo.

## Backstage simulado

- Datos falsos en `assets/js/data.js`.
- Persistencia temporal en `localStorage`.
- Estados de solicitud: pendiente, aceptada, coordinacion, completada.
- Estados de producto: revision, activo, pausado.

## Evidencia de confianza

- Usuario verificado.
- Garantia sugerida.
- Reglas claras.
- Rating.
- Historial visible.
- Trazabilidad de cada solicitud.

## Linea de visibilidad

El usuario ve productos, fechas, reglas, estado y contacto. El admin ve riesgo, aprobaciones, solicitudes y metricas.

## Futuro Supabase

- Auth para perfiles.
- Storage para fotos.
- RLS para seguridad.
- Realtime para solicitudes.
- Edge Functions para pagos protegidos.
