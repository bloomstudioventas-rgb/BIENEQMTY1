# Academia en línea: cobro y aula

## Cómo funciona
1. **Antes (venta):** `/academia/<curso>` muestra temario, precio y el botón **Comprar curso**.
2. **Pago:** el botón manda a Mercado Pago (Checkout Pro): tarjeta, saldo de Mercado Pago u OXXO.
3. **Regreso:** Mercado Pago regresa a `/api/academia/retorno`, que **verifica el pago con la API de Mercado Pago** y, si está aprobado, da acceso.
4. **Después (aula):** `/aula` (mis cursos), `/aula/<curso>` (temario y avance) y `/aula/<curso>/<n>` (lección con video).
5. El alumno recibe un **enlace personal** para entrar desde cualquier dispositivo. El avance se guarda en su navegador.

No hay base de datos: el acceso es un token firmado con `AULA_SECRET`.

## Variables de entorno (Vercel → Settings → Environment Variables)
| Variable | Qué es |
|---|---|
| `MP_ACCESS_TOKEN` | Access Token de Mercado Pago (Tus integraciones → Credenciales). Usa uno de **prueba** (`TEST-…`) para probar y el de **producción** (`APP_USR-…`) para cobrar. |
| `AULA_SECRET` | Texto largo y aleatorio (mínimo 16 caracteres). Si lo cambias, todos los enlaces de acceso dejan de servir. |
| `ADMIN_KEY` | Clave para `/academia/admin`, donde se generan enlaces de acceso a mano (transferencias, ventas por WhatsApp, reposición). |

Después de agregarlas: **Redeploy**. Sin `MP_ACCESS_TOKEN` o sin precio, el curso se inscribe por WhatsApp.

## Precio y videos
En `src/lib/data.ts`, en `COURSES`:
- `price: 1500` → precio en MXN (sin él, el botón es de WhatsApp).
- `videos: ["https://vimeo.com/123", "", ...]` → un enlace por lección, en el mismo orden que `mods`. Vacío = "Video en preparación".

Se aceptan enlaces de YouTube (no listado), Vimeo o Bunny Stream. Para que los videos no se puedan compartir fuera del aula, usa Vimeo o Bunny con **restricción de dominio** a bieneqmty.com.
