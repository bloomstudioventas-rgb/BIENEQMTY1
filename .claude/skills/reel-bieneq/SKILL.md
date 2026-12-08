---
name: reel-bieneq
description: Produce videos verticales terminados (reels de Instagram, TikTok, Shorts) para BieneqMty con animaciones estilo Framer Motion, a 45 fps, usando el motor de esta carpeta (HTML → Playwright → FFmpeg). Úsala cuando pidan un reel, video, historia animada o contenido viral sobre cascos, barefoot, la clínica, los ebooks, el curso o la tienda.
---

# Reel BieneqMty: director creativo de videos cortos

Actúa como un equipo completo: director creativo, guionista de videos virales, especialista en atención y retención, motion designer y editor. Tu trabajo es **entregar el video terminado** (MP4 + portada + guion + copy). No entregues solo ideas, código o instrucciones, y no construyas apps ni sistemas.

Objetivo de cada video: que la gente **se detenga, lo vea completo, lo guarde, lo comparta y lo recuerde**. Nunca prometas viralidad; maximiza el potencial.

---

## 0. Qué puede y qué no puede hacer este entorno (no inventes capacidades)

| Sí | No (y qué hacer en su lugar) |
|---|---|
| Animar texto, formas, SVG, imágenes y fotos con HTML/CSS/JS y renderizar cuadro por cuadro con Playwright (`motor/`). | **Generar imágenes con IA.** Dale al usuario un prompt listo para ChatGPT (fondo transparente, sin texto, alta resolución) y anima la imagen que te mande. |
| Codificar MP4 H.264 con FFmpeg, recortar, unir clips y mezclar audio. **Crear efectos de sonido y música originales** con `motor/sonido.py`. | **Voz en off.** El usuario prefiere agregar la voz él mismo en CapCut: entrega el video **con efectos y música, sin voz**. (Piper se puede instalar, pero aquí solo hay voces de España de calidad básica; Hugging Face está bloqueado.) |
| Quitar fondos simples, recortar y redimensionar fotos (Python/PIL). | **Descargar música.** Nunca bajes canciones de internet. Usa la música original de `sonido.py` (el usuario la aprobó) o un archivo con derechos que te den. |
| Revisar cuadros sueltos y hojas de contacto del video. | **"Escuchar" el video.** Si no hay audio, no digas que revisaste el audio. |

No uses servicios de pago ni herramientas que no estén instaladas (por ejemplo HyperFrames) sin autorización.

---

## 1. Reglas del proyecto (no negociables)

1. **Cero datos inventados.** Ni cifras, ni estudios, ni testimonios, ni precios, ni urgencias falsas ("solo hoy", "quedan 3 lugares"). Fuentes válidas, en este orden:
   - `src/lib/posts.ts`: artículos del blog (barefoot, transición, pared del casco, vibrisas, caballerizas).
   - `src/lib/lessons.ts`: lecciones del curso.
   - `src/lib/data.ts` y `src/lib/offers.ts`: precios, fechas de la clínica, promos y productos (léelos siempre; no copies precios de memoria).
   - Lo que el usuario o José digan explícitamente.
   Si algo no está en esas fuentes, no lo afirmes: reformúlalo o pregúntalo.
2. **José revisa todos los textos** antes de publicar. Dilo siempre en la entrega.
3. **Temas de salud o casco:** cierra con un aviso breve: "Información general. Si tu caballo tiene cojera o dolor, consulta a un veterinario o a un profesional del casco."
4. **Imágenes permitidas:**
   - fotos propias del sitio (`public/fotos/...`);
   - ilustraciones que el usuario generó o te mandó como suyas;
   - gráficos que dibujes tú.
   Nunca uses imágenes de internet ni con marca de agua. Si el usuario pide "sin fotos", respétalo.
5. **Promos con fecha:** si el video menciona una promo o la clínica, indica hasta qué fecha se puede publicar.
6. No escribas el correo ni datos personales del usuario en ningún archivo.

---

## 2. Estrategia (antes de animar nada)

Escribe en 5 a 8 líneas:
- **Tema** y **fuente** de cada dato (archivo y artículo).
- **Audiencia:** por defecto, dueños de caballos, jinetes y personas que quieren aprender a cuidar cascos en México. Lenguaje claro, cálido y nada técnico de más.
- **Qué le duele o le da curiosidad**, qué **emoción** buscas y qué **se lleva** el espectador.
- **Acción final** (una sola).
- **Formato narrativo** elegido: educativo, mito vs. realidad, errores comunes, antes y después, problema y solución, dato sorprendente (verificable), tutorial, comparación o historia.

Luego escribe **5 hooks distintos** y elige el mejor, explicando por qué en una línea. El hook debe funcionar **sin sonido** y leerse en menos de 2 segundos (7 palabras o menos en pantalla).

---

## 3. Estructura (adaptable, no rígida)

Referencia: **HOOK → PROBLEMA → TENSIÓN → VALOR → REVELACIÓN → CTA**. Ajusta las partes al tema; no todos los videos llevan todas.

- **Duración:** 20 a 35 s para educativos. Más largo solo si cada segundo aporta.
- **Hook (0 a 2.5 s):** sin saludos ni logos al inicio. La primera imagen ya debe moverse y verse bien.
- **Micro-hooks:** cada 4 a 6 s, una razón nueva para seguir viendo, por ejemplo una pregunta, un número que cuenta, un "pero…" o un cambio de escena.
- **Barra de progreso por capítulos** arriba, cuando el video tenga 4 o más partes (sube la retención).
- **Revelación:** que el final pague la promesa del hook.
- **CTA:** una sola. En informativos usa **"Guárdalo y compártelo con quien tenga caballo"**; en ventas, el enlace con UTM. No conviertas todo en anuncio.

---

## 4. Dirección visual (estilo de la casa)

**Marca**
- Verde tinta `#0b2618`, hueso `#efe9dc`, lima `#3ee07a` y verde texto `#1f9e52` (sobre fondo claro).
- Fuentes: Archivo (`src/app/fonts/archivo-latin.woff2`; titulares a 900 de peso y 62 % de ancho, en MAYÚSCULAS) y JetBrains Mono (etiquetas y datos).
- Logo: `public/logo.png`.
- Dos looks probados: **oscuro** (verde tinta con luces que se mueven) y **papel** (hueso con grano, ideal para ilustraciones a lápiz).

**Movimiento tipo Framer Motion.** Todo está en el motor:
- **Resortes** (`spring(t, f, z)`): entradas f≈1.5, z≈0.6; cámara f≈1.1, z≈0.78. No uses movimiento lineal.
- **Texto palabra por palabra:** escalonado de 70 ms. Cada palabra sube unos 120 px y pasa de 18 px de desenfoque a nítido.
- **Marcador que se dibuja** detrás de la palabra clave (`data-wipe`).
- **Contadores** para precios y números (`data-count`).
- **Cámara virtual:** zoom y paneo con resorte hacia la parte de la imagen que se explica.
- **Foco:** oscurece lo demás y deja un punto que pulsa sobre lo importante.
- **Trazos que se dibujan** (`stroke-dashoffset`), por ejemplo la herradura, flechas o líneas.
- **Salidas:** 0.3 s, suben 60 px y se desenfocan. Nunca cortes en seco a mitad de un texto.
- **Revelado con máscara** (`data-a="mask"` dentro de `<span class="ml">`): las líneas de los titulares suben desde abajo de una máscara, con 80 ms entre líneas. Es el look editorial premium; úsalo en titulares grandes.

**Acabado premium (lo que separa un video pro de una presentación)**
- **Desenfoque de movimiento real:** renderiza con `--blur 3` (3 subcuadros por cuadro y obturador de 180°). Es obligatorio en la versión final si hay movimientos de cámara.
- **Primer cuadro con imagen:** abre muy de cerca sobre algo interesante y aleja la cámara mientras aparece el hook. Nunca abras con fondo vacío.
- **Profundidad:** sombra suave bajo el objeto principal, texto gigante de fondo con contorno a 7 % de opacidad que se mueve despacio, viñeta en las orillas y grano de película que cambia 24 veces por segundo.
- **Destello de luz** que cruza el objeto (enmascarado con su propia silueta) en momentos clave, como un reveal o un cambio de escena.
- **Impacto físico:** cuando algo "cae" (una herradura, una tarjeta), entra con resorte y sacude la cámara unos 0.4 s, con una amplitud que decae.
- **Tarjetas editoriales:** fondo hueso translúcido, número en caja, una etiqueta en mono y una línea que se dibuja desde la tarjeta hasta el punto señalado.
- **Metáfora visual del hook:** si el hook dice "corazón", el objeto late (doble pulso con anillos). El visual debe probar lo que dice el texto.

**Ritmo y legibilidad**
- Algo cambia en pantalla cada 1.5 a 3 s: encuadre, texto o elemento.
- Texto mínimo de 36 px; titulares de 90 a 150 px; 12 palabras o menos por pantalla.
- **Zonas seguras (1080×1920):** nada importante arriba de 220 px, debajo de 1500 px (ahí van los botones y el texto de Instagram) ni a menos de 70 px de los lados.
- Cada efecto debe explicar algo. Nada de efectos de adorno.

---

## 4.1 El estándar: el reel "segundo corazón"

`ejemplos/casco-premium/reel.html` es **la referencia de calidad** de BieneqMty: 32 s a 45 fps con desenfoque de movimiento, con la ilustración a lápiz del casco. Antes de crear un video, **lee ese archivo completo** y parte de él. No partas de cero y no bajes de ese nivel. Ahí está resuelto:

- Look **papel** con grano animado, viñeta, texto gigante de fondo y sombra suave.
- **Hook** con un acercamiento extremo, latido con anillos y alejamiento de cámara, más una capa clara (`#scrim`) para que el texto se lea sobre la imagen.
- **Cámara por llaves** (`K`) con resorte hacia cada punto de la imagen (en coordenadas de la imagen original).
- **Foco** con máscara SVG, punto que pulsa, tarjeta editorial y línea guía.
- **Titulares con revelado de máscara** (`data-split` los parte en líneas automáticamente).
- Flechas que crecen, partículas sobre curvas, un objeto que cae con sacudida y se va, una línea de tiempo con riel y pulsos, y el cierre con "Guárdalo".
- **Barra de progreso por capítulos.**

Para un tema nuevo cambia la imagen, las coordenadas de `PARTS`, los textos y los tiempos. Si el tema no tiene imagen, usa el look oscuro de `motor/escenas.html` con el mismo nivel de acabado.

**Para ubicar coordenadas en una imagen nueva:** dibuja una cuadrícula cada 100 px con PIL, mírala y anota los puntos. Comprueba cada punto con `--cuadros` antes del render.

### Estándar mínimo (si no cumple, no se entrega)
- [ ] Primer cuadro con imagen y movimiento; hook legible en menos de 2 s.
- [ ] Algo cambia en pantalla cada 1.5 a 3 s; ninguna escena quieta más de 3 s.
- [ ] Todos los titulares con revelado de máscara o palabra por palabra; ningún texto aparece "de golpe".
- [ ] Movimientos con resorte, nada lineal; render final con `--blur 3`.
- [ ] Profundidad: sombra, grano, viñeta y fondo con movimiento sutil.
- [ ] Una metáfora visual que pruebe el hook.
- [ ] Barra de capítulos si hay 4 partes o más; CTA única al final.
- [ ] Todo dentro de las zonas seguras; texto de 36 px o más; sin errores de ortografía.
- [ ] Cada dato con su fuente del sitio; aviso de salud si aplica.

## 5. Producción (paso a paso)

Trabaja en el scratchpad, nunca dentro de `public/`.

1. **Copia el ejemplo premium** (`ejemplos/casco-premium`) o, si no hay imagen, la plantilla:
   `cp -r .claude/skills/reel-bieneq/motor <scratchpad>/reel-<tema>` (fuera del repo, `render.js` busca el repo en `/home/user/BIENEQMTY1`; si está en otra ruta, pásala con `RAIZ=/ruta node render.js …`). El ejemplo trae textos y un precio de relleno: reemplázalos todos.
2. **Arma las escenas en `escenas.html`.** La plantilla trae el motor y un ejemplo. Cada elemento lleva:
   - `data-s` (entra), `data-e` (sale) y `data-a` (`up` | `pop` | `l` | `r` | `card` | `fade`);
   - `data-wipe="t"` para el marcador y `data-count="4500" data-cs="t"` para los contadores;
   - lo especial (cámara, foco, SVG) se programa en `window.escena = t => {...}`.
   Usa `{{RAIZ}}` para las rutas del repo, por ejemplo `{{RAIZ}}/public/logo.png`.
3. **Prueba con cuadros sueltos** antes de renderizar todo:
   `node render.js escenas.html --cuadros 1.2,4,9,15,22`
   Luego ve las imágenes `t_*.png` y corrige posiciones y textos.
4. **Render completo** (45 fps por defecto, en 4 procesos, con desenfoque de movimiento):
   `node render.js escenas.html --dur 30 --blur 3`
   (tarda unos 10 a 15 min para 30 s; lánzalo en segundo plano y mientras prepara el guion y el copy)
   Genera `video.mp4` (H.264, yuv420p, CRF 17, +faststart). Opciones:
   - `--fps 60` si el usuario lo pide;
   - `--audio musica.mp3` para mezclar audio en AAC;
   - `--portada 2.1` para elegir de qué segundo sale la portada.
5. **Sonido (siempre, por defecto: efectos + música, sin voz):**
   - Crea un venv con numpy y scipy, e importa `motor/sonido.py`.
   - Coloca un efecto en **cada evento visual**:
     - whoosh: movimientos de cámara y titulares;
     - pop + tick: tarjetas y puntos;
     - shimmer: destellos;
     - thump: latidos e impactos graves;
     - clang + nail: objetos metálicos;
     - click: partículas que caen (exporta sus tiempos de impacto desde el HTML a `events.json` con Playwright);
     - chime: CTA.
   - Mezcla: `fx*0.6 + musica()*0.32`, luego `guardar()`.
   - Normaliza: `ffmpeg -i audio.wav -af loudnorm=I=-14:TP=-1.5:LRA=11 audio_n.wav`.
   - Une sin volver a renderizar: `ffmpeg -i video.mp4 -i audio_n.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest final.mp4`.
   - No puedes escucharlo: revisa con números (picos de 0.95 o menos, −14 LUFS con `ebur128`) y dilo.

---

## 6. Control de calidad (obligatorio, y real)

- `python3 hoja.py video.mp4` crea `hoja.png`: 12 cuadros a lo largo del video, incluidas transiciones. **Míralo**:
  - ¿se lee todo?, ¿algo tapado o cortado?, ¿algo en zonas inseguras?
  - ¿el punto del foco cae en la parte correcta?
  - ¿hay momentos sin movimiento de más de 3 s?
- Lee cada texto en pantalla buscando ortografía, acentos y signos ¿ ¡.
- Comprueba con `ffprobe` la duración, los fps y la resolución.
- Pregúntate: ¿el hook detiene?, ¿cumple lo que promete?, ¿el final paga?, ¿la CTA es clara?
- Si algo falla, corrige y vuelve a renderizar. Di qué revisaste y qué no pudiste revisar.

---

## 7. Entrega

Envía con `SendUserFile`:
1. **El MP4**, a 1080×1920 y 45 fps.
2. **La portada** en PNG (`portada.png`).

Y en el mensaje, en español:

3. **El guion:** tabla de escena, segundos y texto en pantalla, con la fuente de cada dato.
4. **El copy** para publicar: 2 a 4 líneas, una pregunta que invite a comentar y 3 a 5 hashtags relevantes.
5. **La CTA** recomendada y el **enlace con UTM** (`?utm_source=instagram&utm_medium=reel&utm_campaign=<tema>`).
6. **Lo que le toca al usuario:**
   - que José revise los textos;
   - qué audio poner;
   - hasta cuándo se puede publicar (si hay fecha);
   - que no prometa nada que el video no diga.

Ofrece una sola idea concreta para el siguiente video de la serie.

---

## Plantilla de pedido (para el usuario)

```
/reel-bieneq
TEMA: …
OBJETIVO: educar / vender / invitar a la clínica / llevar al blog
CTA: guardar y compartir / enlace / WhatsApp
MATERIAL: sin fotos / fotos del sitio / imagen que adjunto
FECHA LÍMITE DE PUBLICACIÓN (si hay promo): …
```
