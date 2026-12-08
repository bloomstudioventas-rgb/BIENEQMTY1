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
