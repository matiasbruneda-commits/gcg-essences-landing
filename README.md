# GCG Essences - Landing + Airtable

## Archivos

- `index.html`: landing definitiva con catálogo, carrito y WhatsApp.
- `api/pedido.js`: endpoint seguro para guardar pedidos en Airtable.

## Variables de entorno en Vercel

Crear estas variables en Project Settings → Environment Variables:

- `AIRTABLE_TOKEN`: token personal de Airtable, empieza con `pat...`
- `AIRTABLE_BASE_ID`: `appkcGsXVsrQkmjvR`
- `AIRTABLE_TABLE_NAME`: `Pedidos`

## Campos esperados en Airtable

La tabla `Pedidos` debe tener estos campos exactos:

- Fecha
- Cliente
- WhatsApp
- Dirección
- Forma de Pago
- Productos
- Total
- Estado
- Observaciones
- Origen
- Prioridad

El endpoint crea pedidos con:

- Estado = Nuevo pedido
- Origen = Landing
- Prioridad = Normal

## Importante

No pegues el token de Airtable dentro del HTML.
El token debe quedar solamente como variable privada en Vercel.
