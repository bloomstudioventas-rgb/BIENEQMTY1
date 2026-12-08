# Ebooks de pago

El repositorio es PÚBLICO: nunca subas aquí los PDF de pago (cualquiera podría descargarlos desde GitHub).
Esta carpeta está en .gitignore para los PDF.

Para publicar una guía:
1. En Vercel: Storage → Blob → crea un almacén (si no existe) y sube el PDF.
2. Copia la URL del archivo.
3. En Vercel: Settings → Environment Variables, agrega la variable con esa URL:
   - EBOOK_URL_CUATRO_FOTOS  → Las 4 fotos
   - EBOOK_URL_TRANSICION    → Transición mes a mes
   - EBOOK_URL_ALIMENTACION  → Alimentación y minerales
4. Redeploy. La guía aparece «Disponible» y se puede comprar.

El sitio entrega el PDF a quien lo compró sin mostrar la URL de Blob. No compartas esas URLs.

---

## Guías gratuitas (Vol. 01 y 02)

Estas sí van en el repositorio (`content/ebooks/pilares.pdf` y `content/ebooks/etologia.pdf`), porque son gratis.
Para descargarlas, el visitante deja nombre, WhatsApp y correo en un formulario de /ebooks.

### Dónde quedan los contactos: una Hoja de cálculo de Google

1. Crea una Hoja de cálculo de Google, por ejemplo "Contactos guías gratis".
2. Menú **Extensiones → Apps Script**. Borra lo que haya y pega esto:

   ```js
   function doPost(e) {
     var lock = LockService.getScriptLock();
     lock.waitLock(10000);
     try {
       var d = JSON.parse(e.postData.contents);
       var ss = SpreadsheetApp.getActiveSpreadsheet();
       if (d.tipo === "venta") {
         var v = ss.getSheetByName("Ventas") || ss.insertSheet("Ventas");
         if (v.getLastRow() === 0) v.appendRow(["Fecha", "Pago MP", "Compra", "Total", "Correo", "Enlace de acceso"]);
         var ids = v.getLastRow() > 1 ? v.getRange(2, 2, v.getLastRow() - 1, 1).getValues().map(function (r) { return String(r[0]); }) : [];
         if (ids.indexOf(String(d.pago)) === -1) v.appendRow([new Date(d.fecha), "'" + d.pago, d.compra, d.total, d.email, d.acceso]);
         return ContentService.createTextOutput("ok");
       }
       var s = ss.getSheets()[0];
       if (s.getLastRow() === 0) s.appendRow(["Fecha", "Guía", "Nombre", "WhatsApp", "Correo", "Origen"]);
       s.appendRow([new Date(d.fecha), d.guia, d.nombre, "'" + d.whatsapp, d.email, d.origen]);
       return ContentService.createTextOutput("ok");
     } finally {
       lock.releaseLock();
     }
   }
   ```

3. **Implementar → Nueva implementación → Tipo: Aplicación web.**
   - Ejecutar como: **Yo**.
   - Quién tiene acceso: **Cualquier persona**.
   - Autoriza los permisos que te pida.
4. Copia la **URL de la aplicación web** (termina en `/exec`).
5. En Vercel → Settings → Environment Variables, crea `LEADS_WEBHOOK_URL` con esa URL y haz **Redeploy**.

Cada descarga agrega una fila a la primera pestaña. Cada venta aprobada en Mercado Pago agrega una fila a la
pestaña **Ventas** con el enlace de acceso del comprador: si alguien pagó y no regresó al sitio (cerró la ventana,
pagó en OXXO), mándale ese enlace por WhatsApp o correo.

**Para cambiar el código de un script ya publicado** sin cambiar la URL: pega el código nuevo, guarda y ve a
Implementar → Gestionar implementaciones → lápiz (editar) → Versión: «Nueva versión» → Implementar. Si la variable falta o Google no responde, la guía se descarga igual,
pero ese contacto no se guarda (solo queda un aviso en los registros de Vercel).

### Para actualizar una guía gratuita
Reemplaza el PDF en `content/ebooks/` con el mismo nombre, y las imágenes de portada y muestra en
`public/ebooks/portadas/` y `public/ebooks/vista/`.
