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
| Quitar fondos simples, recortar y redimensionar fotos (Python/PIL). **Usar clips reales del usuario** cuadro a cuadro (`img[data-clip]`, ver §4.2). | **Descargar música.** Nunca bajes canciones de internet. Usa la música original de `sonido.py` (el usuario la aprobó) o un archivo con derechos que te den. |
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
- **Siete estilos de edición** en `motor/estilos.css` (oscuro, papel, editorial claro, plano técnico, collage, tipográfico y pantalla dividida). Ve la §4.2 y **rótalos** para que los videos no se vean siempre iguales.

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

## 4.2 Estilos de edición (rotación obligatoria)

Para que el feed no se vea siempre igual, cada video usa **un estilo** de `motor/estilos.css`. Las piezas de cada uno están en `ejemplos/estilos/muestra.html` (3 s por estilo). Cópialas desde ahí; no las inventes de cero.

| Clase en `<body>` | Look | Úsalo para | Piezas propias |
|---|---|---|---|
| `e-oscuro` | Verde tinta con luces que se mueven | Datos, mitos, temas serios | `.luces`, `.card`, `.chip` |
| `e-papel` | Hueso con grano | Ilustraciones a lápiz (anatomía). El estándar de la §4.1 | `.grano` (multiply), sombra suave |
| `e-editorial` | Revista: crema, negro, letra ancha en minúsculas | Opinión, "lo que nos funciona", citas, listas | `.folio`, `.regla` (con `data-wipe`), `.lead`, `.comilla`, `.num-gde`, tarjeta con sombra dura |
| `e-plano` | Plano azul con cuadrícula | Anatomía, medidas, "cómo funciona" | `.etq`, `.marco` (esquinas de mira), `.cota` + `.cota-txt`, `.dato`, `.ilus` (convierte el lápiz en línea clara) |
| `e-collage` | Recortes, cinta adhesiva, notas amarillas | Antes/después, testimonios **reales**, recetas de dieta | `.recorte` + `.pie`, `.cinta`, `.post`, `.tira` / `.tira.v` / `.tira.b`; rota con `data-r` |
| `e-tipo` | Solo palabras gigantes al ritmo | Hooks polémicos, frases cortas, "sin grano / más pastura" | `.golpe` (`.inv` lima, `.hue` hueso), `.hueco` (contorno), `.sub`; tiempos con `H.beats(bpm, t0, n)` |
| `e-split` | Clip real arriba, explicación abajo | Cuando el usuario manda video: cascos, caballos caminando, comedero | `.media`, `.divisor`, `.panel`, `.lugar`, `.anota` (SVG con `data-draw`), `.anota-txt` |

**Reglas**
- **Nunca uses el mismo estilo dos videos seguidos.** Pregunta o revisa cuál fue el último. Si no se sabe, sigue el orden de la tabla. Dilo en la entrega ("Estilo: editorial claro").
- **Un estilo por video.** Lo que se mantiene en todos es la marca: colores, Archivo + JetBrains Mono, logo, resortes, máscara, `--blur 3`, sonido y zonas seguras.
- El estándar mínimo de la §4.1 aplica a **todos** los estilos. En `e-tipo` la "imagen" del primer cuadro es la palabra gigante con su golpe.
- Si hay clip real, **prefiere `e-split`** o úsalo de fondo en cualquier estilo. Lo real retiene más que lo animado.

**Cómo cargar un estilo**
```html
<link rel="stylesheet" href="base.css"><link rel="stylesheet" href="estilos.css">
<body class="e-editorial"> … <canvas class="grano"></canvas> … <script src="motor.js"></script>
```
`render.js` incrusta las hojas `.css` locales y resuelve `{{RAIZ}}`.

**Atributos nuevos del motor**
- `data-a="mask"`: revelado con máscara (o `data-split` en el contenedor).
- `data-a="stamp"`: golpe que cae de grande a su tamaño (en `e-tipo` y las tiras del collage). Va con thump en el audio.
- `data-a="drop"`: cae desde arriba con rebote.
- `data-r="-4"`: rotación fija en grados.
- `data-draw="t"`: trazo SVG que se dibuja; el `path` o `ellipse` lleva `pathLength="1"`. `data-dd` es la duración.
- `data-vis="a,b"`: muestra la capa solo en ese rango; sirve para los golpes de `e-tipo`.
- `H.shake(t, t0)`: sacudida que decae.

**Clips reales del usuario (`e-split` o fondo)**
1. Cópialo al scratchpad y extrae cuadros al fps del video, recortado a la zona:
   `ffmpeg -ss 2 -t 4 -i clip.mov -vf "fps=45,scale=1080:-2,crop=1080:1010" -q:v 3 clip/%04d.jpg`
   Para pantalla completa usa `scale=-2:1920,crop=1080:1920`.
2. Ponlo en la página:
   `<div class="media"><img data-clip="clip/%04d.jpg" data-fps="45" data-cs="18" data-n="180"></div>`
   (`data-cs` = segundo en que arranca; `data-n` = número de cuadros, y se queda en el último).
3. El motor cambia la imagen en cada cuadro y `render.js` espera a que cargue (`window.esperar`). Funciona con `--blur 3`.
4. Usa solo clips que mande el usuario: nada bajado de internet ni con marca de agua. Quítale el audio original salvo que lo pida.

**Material que puedes pedirle al usuario** (dile qué falta para el estilo elegido):
- clips verticales de 3 a 6 s (cascos, caballos caminando en pedregal, comedero, manos trabajando, José a cámara);
- ilustraciones a lápiz en PNG transparente, con este prompt para ChatGPT: *"Ilustración a lápiz de grafito, estilo boceto anatómico de libro antiguo, trazos finos, sombreado suave, color gris cálido. [objeto, vista]. Fondo transparente, sin texto, sin firma, sin marca de agua. Imagen cuadrada de alta resolución."*;
- el logo en PNG transparente o SVG;
- fotos de texturas reales (cuero, madera, tierra) para el fondo de `e-collage` o `e-papel`.

---

## 5. Producción (paso a paso)

Trabaja en el scratchpad, nunca dentro de `public/`.

1. **Elige el estilo** (§4.2, sin repetir el anterior). Copia el ejemplo premium (`ejemplos/casco-premium`) o la plantilla, más las piezas del estilo de `ejemplos/estilos/muestra.html`:
   `cp -r .claude/skills/reel-bieneq/motor <scratchpad>/reel-<tema>` (fuera del repo, `render.js` busca el repo en `/home/user/BIENEQMTY1`; si está en otra ruta, pásala con `RAIZ=/ruta node render.js …`). El ejemplo trae textos y un precio de relleno: reemplázalos todos.
2. **Arma las escenas en `escenas.html`.** La plantilla trae el motor y un ejemplo. Cada elemento lleva:
   - `data-s` (entra), `data-e` (sale) y `data-a` (`up` | `pop` | `l` | `r` | `card` | `fade`);
   - `data-wipe="t"` para el marcador y `data-count="4500" data-cs="t"` para los contadores;
   - `data-r`, `data-draw`, `data-vis`, `img[data-clip]` y los tipos `mask`, `stamp` y `drop` (ver §4.2);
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

3. **El estilo usado** (para la rotación) y **el guion:** tabla de escena, segundos y texto en pantalla, con la fuente de cada dato.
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
MATERIAL: sin fotos / fotos del sitio / imagen que adjunto / clip que adjunto
ESTILO: el que toque / oscuro / papel / editorial / plano / collage / tipográfico / dividida
FECHA LÍMITE DE PUBLICACIÓN (si hay promo): …
```
