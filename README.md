# BieneqMty

Sitio de BieneqMty: podología equina y sistema barefoot en Monterrey.

Hecho con Next.js 16 (App Router), React 19 y TypeScript. Sin dependencias extra.

## Páginas

| Ruta | Contenido |
|---|---|
| `/` | Inicio: lámina interactiva del casco, transformación herrado → barefoot, cifras, método, servicios, reels y testimonios |
| `/clinicas` | Clínica Barefoot Integral: planes presencial / en línea, programa, instructor, preguntas frecuentes |
| `/tienda` | Herramientas con ficha de detalle y carrito (pedido por WhatsApp). `/tienda#pinzas` abre la ficha directa |
| `/academia` | Cursos en línea |
| `/citas` | Reserva en 4 pasos (presencial o videollamada). `/citas#videollamada` preselecciona la modalidad |
| `/ebooks` | Guías gratuitas y lista de aviso de nuevos ebooks |

`/recursos` redirige a `/ebooks` y `/galeria` al inicio.

## Desarrollo

```bash
npm install
npm run dev
```

## Dónde editar el contenido

- `src/lib/data.ts`: número de WhatsApp, productos y precios, cursos, fecha y planes de la clínica.
- `src/app/ebooks/page.tsx`: para activar la descarga directa de una guía, copia el PDF a `public/ebooks/` y escribe su nombre en `file`. Mientras no haya PDF, el botón ofrece pedirla por WhatsApp.
- Las fotos van en los espacios marcados como «Foto · …» (por ejemplo, el del fundador en `src/app/page.tsx`).
- Los estilos están en `src/app/globals.css`.
