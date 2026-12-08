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
     var d = JSON.parse(e.postData.contents);
     var s = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
     if (s.getLastRow() === 0) s.appendRow(["Fecha", "Guía", "Nombre", "WhatsApp", "Correo", "Origen"]);
     s.appendRow([new Date(d.fecha), d.guia, d.nombre, "'" + d.whatsapp, d.email, d.origen]);
     return ContentService.createTextOutput("ok");
   }
   ```

3. **Implementar → Nueva implementación → Tipo: Aplicación web.**
   - Ejecutar como: **Yo**.
   - Quién tiene acceso: **Cualquier persona**.
   - Autoriza los permisos que te pida.
4. Copia la **URL de la aplicación web** (termina en `/exec`).
5. En Vercel → Settings → Environment Variables, crea `LEADS_WEBHOOK_URL` con esa URL y haz **Redeploy**.

Cada descarga agrega una fila a la hoja. Si la variable falta o Google no responde, la guía se descarga igual,
pero ese contacto no se guarda (solo queda un aviso en los registros de Vercel).

### Para actualizar una guía gratuita
Reemplaza el PDF en `content/ebooks/` con el mismo nombre, y las imágenes de portada y muestra en
`public/ebooks/portadas/` y `public/ebooks/vista/`.
