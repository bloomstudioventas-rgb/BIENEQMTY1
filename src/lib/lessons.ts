/*
 * Contenido de las lecciones de Bieneq Academy.
 * Mientras no hay video, cada lección se presenta como una presentación interactiva (diapositivas).
 * Para publicar el video de una lección, agrega su enlace en `video` (YouTube, Vimeo o Bunny):
 * el video aparece arriba y la presentación queda debajo como material de apoyo.
 * Video sincronizado: agrega también `chapters`, el segundo del video en que empieza cada diapositiva
 * (uno por diapositiva, en orden). La diapositiva cambia sola mientras José habla.
 * Un solo video largo para todo el curso: pon el mismo enlace en cada lección y en `chapters`
 * los segundos de ese video largo; cada lección empieza en su primer capítulo. No hace falta cortarlo.
 * Todo el contenido debe revisarlo José antes de venderse.
 */
import type { FotoKey } from "./photos";

export type Part = "wall" | "wl" | "sole" | "frog" | "bars" | "heels" | "grooves" | "apex" | "toe";
export type InPart = "p2" | "p3" | "nav" | "lam" | "cush" | "cor" | "wall" | "sole" | "frog" | "tendon";
export type Slide =
  | { k: "cover"; kicker: string; title: string; sub: string }
  | { k: "hero"; kicker: string; title: string; sub: string; img: FotoKey; alt: string; meta: string[]; pos?: string }
  | { k: "coach"; title: string; body: string; facts: [string, string][]; img: FotoKey; alt: string; pos?: string }
  | { k: "agenda"; title: string; items: string[]; img: FotoKey; alt: string; pos?: string }
  | { k: "hotspot"; title: string; body: string; img: FotoKey; alt: string; pins: [number, number, string, string, number?][]; pos?: string }
  | { k: "xray"; title: string; body: string; img: FotoKey; alt: string }
  | { k: "tap"; title: string; body: string; img: FotoKey; alt: string; q: [string, number, number, number][] }
  | { k: "gallery"; title: string; items: [FotoKey, string, string][] }
  | { k: "key"; text: string; sub?: string; img?: FotoKey; alt?: string; pos?: string }
  | { k: "points"; title: string; items: [string, string][]; img?: FotoKey; alt?: string; pos?: string }
  | { k: "check"; title: string; items: string[]; note?: string; img?: FotoKey; alt?: string; pos?: string }
  | { k: "steps"; title: string; items: [string, string][] }
  | { k: "compare"; title: string; a: [string, string[]]; b: [string, string[]] }
  | { k: "photo"; title: string; body: string; img: FotoKey; alt: string }
  | { k: "sole"; title: string; body: string; focus?: Part[] }
  | { k: "side"; title: string; body: string; focus?: InPart[] }
  | { k: "mech"; title: string; body: string }
  | { k: "next"; title: string; body: string; href: string; cta: string };

export type Lesson = { min: number; video?: string; chapters?: number[]; slides: Slide[]; keys: string[]; exercise: { t: string; steps: string[] } };

const ANATOMIA: Lesson[] = [
  {
    min: 10,
    slides: [
      { k: "hero", kicker: "Anatomía del casco · Lección 1", title: "Bienvenida y observación segura", sub: "Antes de mirar un casco, aprende a hacerlo con seguridad y con orden.", img: "leccion/casco-limpio", alt: "José Manuel Luna sosteniendo un casco recién recortado", meta: ["10 min", "12 diapositivas", "1 ejercicio"], pos: "50% 60%" },
      { k: "coach", title: "Tu instructor", body: "José Manuel Luna, fundador de BieneqMty. Trabaja en podología equina y en el sistema barefoot en Monterrey, y enseña en clínicas presenciales. En este curso te comparte su forma de observar un casco.", facts: [["Podología equina", "Recorte y rehabilitación del casco"], ["Sistema barefoot", "Caballos sin herradura"], ["Clínicas", "Clases teóricas y prácticas"]], img: "leccion/jose-sonrie", alt: "José Manuel Luna sonriendo mientras sostiene la pata de un caballo", pos: "40% 30%" },
      { k: "agenda", title: "En esta lección", items: ["Lo que vas a lograr", "Seguridad primero", "Tu equipo básico", "Las partes que vas a ver", "Las 4 fotos de cada revisión", "Tu primera observación"], img: "leccion/clinica-observan", alt: "Alumnos observando un caballo durante una clínica", pos: "50% 50%" },
      { k: "points", title: "Lo que vas a lograr en este curso", items: [["Reconocer", "Las estructuras externas del casco y para qué sirve cada una."], ["Relacionar", "Lo que ves por fuera con lo que pasa por dentro y al caminar."], ["Registrar", "Tus observaciones con fotos y notas ordenadas."], ["Consultar", "Cuándo llamar a un veterinario o a un profesional del casco."]] },
      { k: "check", title: "Primero, la seguridad", items: ["Trabaja con el caballo sujeto por alguien que lo conozca.", "Elige una superficie plana, firme y limpia, con buena luz.", "Nunca te coloques directamente detrás del caballo.", "Levanta una pata solo si sabes hacerlo y el caballo está acostumbrado.", "Usa botas cerradas y guantes."], img: "leccion/jose-trabaja", alt: "José Manuel Luna con mandil y guantes trabajando un casco", pos: "50% 40%" },
      { k: "points", title: "Lo que necesitas", items: [["Limpiacascos", "Para retirar tierra y piedras de la suela y los surcos."], ["Cepillo duro", "Para dejar la superficie limpia antes de las fotos."], ["Celular", "Para fotos y videos con buena luz."], ["Notas", "Una libreta o una nota en el celular, siempre con fecha."]], img: "leccion/gancho", alt: "Mano con guante sosteniendo un limpiacascos", pos: "50% 35%" },
      { k: "hotspot", title: "Así se ve un casco por abajo", body: "Toca cada punto. En la lección 2 verás cada parte a detalle; por ahora solo ubícalas.", img: "leccion/suela-cerca", alt: "Vista solar de un casco limpio sostenido con la mano", pins: [[50, 25, "Talones y bulbos", "La parte trasera del casco, la que recibe el contacto atrás."], [52.5, 43, "Ranilla", "La estructura en forma de V en el centro."], [32, 35, "Surcos", "Los canales a los lados y al centro de la ranilla. Ahí se junta la tierra."], [29, 59, "Suela", "La superficie que protege el interior del casco."], [52.5, 77, "Pared", "El borde exterior y duro que rodea todo el casco."]], pos: "50% 58%" },
      { k: "tap", title: "¿Ya los ubicas?", body: "Toca en la foto la parte que se te pide. Si no estás seguro, pide que te muestre la respuesta.", img: "leccion/suela-cerca", alt: "Vista solar de un casco limpio", q: [["los talones", 50, 25, 11], ["la ranilla", 52.5, 43, 9], ["la suela", 29, 59, 11], ["la pared", 52.5, 77, 8]] },
      { k: "steps", title: "Las 4 fotos de cada revisión", items: [["Lateral", "Cámara a ras del suelo, de lado, con el casco completo."], ["Frontal", "De frente, a la altura del casco."], ["Solar", "Pata levantada, casco limpio, cámara de frente a la suela."], ["Talones", "Desde atrás, para ver talones y bulbos."]] },
      { k: "gallery", title: "Lo que vas a observar", items: [["leccion/casco-apoyo", "De pie", "Cómo apoya el casco en el suelo."], ["leccion/limpiando", "Antes de limpiar", "La tierra esconde lo importante."], ["leccion/navaja-suela", "Limpio", "Con el casco limpio ya puedes observar."]] },
      { k: "key", text: "Observar no es diagnosticar.", sub: "Aquí aprendes a describir lo que ves. El diagnóstico y el tratamiento son trabajo de un veterinario.", img: "leccion/jose-rodilla", alt: "José Manuel Luna revisando un casco con calma", pos: "50% 45%" },
      { k: "photo", title: "Tu primera observación", body: "Limpia el casco, toma las 4 fotos y anota la fecha, la pata y lo que te llame la atención. Esa será tu línea base para comparar en las siguientes semanas.", img: "leccion/navaja", alt: "Casco levantado y limpio listo para observarse" },
    ],
    keys: ["La seguridad va primero: caballo sujeto, buena superficie y nunca detrás.", "Toma siempre las mismas 4 fotos para poder comparar.", "Describe lo que ves; el diagnóstico es del veterinario."],
    exercise: { t: "Tu línea base", steps: ["Elige un caballo y una pata.", "Limpia el casco con el limpiacascos y el cepillo.", "Toma las fotos lateral, frontal, solar y de talones.", "Anota fecha, caballo, pata, tipo de suelo donde vive y lo que te llame la atención."] },
  },
  {
    min: 12,
    slides: [
      { k: "hero", kicker: "Anatomía del casco · Lección 2", title: "Estructuras visibles del casco", sub: "Un recorrido por la vista solar y la vista lateral, parte por parte.", img: "leccion/casco-limpio", alt: "Casco recién recortado sostenido con la mano", meta: ["12 min", "11 diapositivas", "1 ejercicio"], pos: "60% 52%" },
      { k: "sole", title: "La vista solar", body: "Así se ve el casco desde abajo. Ubica cada parte antes de seguir: las vas a usar en todo el curso." },
      { k: "sole", title: "La pared", body: "La capa exterior y dura del casco. Crece desde la banda coronaria hacia el suelo, protege el interior y soporta parte del peso. Observa grietas, despegues y su altura respecto a la suela.", focus: ["wall", "toe"] },
      { k: "sole", title: "La línea blanca", body: "Une la pared con la suela. Una línea estrecha y firme indica una buena unión. Si se ve ancha, estirada o con material oscuro, anótalo y coméntalo con un profesional.", focus: ["wl"] },
      { k: "sole", title: "La suela", body: "Protege el interior del casco. En un casco funcional suele verse ligeramente cóncava, como una cuchara, y firme al tacto.", focus: ["sole"] },
      { k: "sole", title: "La ranilla", body: "La estructura en forma de V. Ayuda a absorber el impacto y da tracción. Observa si es ancha y firme, y si tiene mal olor en sus surcos.", focus: ["frog", "apex", "grooves"] },
      { k: "sole", title: "Barras, talones y bulbos", body: "Los talones y bulbos reciben el contacto en la parte trasera del casco. Las barras dan estabilidad a esa zona. Compara la altura de ambos talones.", focus: ["bars", "heels"] },
      { k: "hotspot", title: "Ahora en un casco real", body: "Este casco está recién recortado: los talones quedan a la izquierda y la punta a la derecha. Toca cada punto y ubica lo que acabas de ver en el esquema.", img: "leccion/suela-recortada", alt: "Vista solar de un casco recién recortado", pins: [[17, 38, "Talones y bulbos", "La parte trasera del casco, donde termina la ranilla."], [30, 52, "Barras", "Corren junto a la ranilla desde los talones y dan estabilidad."], [42, 41, "Ranilla", "La V oscura del centro. Su punta apunta hacia la lumbre."], [68, 47, "Suela", "La superficie clara que protege el interior del casco."], [58, 66, "Línea blanca", "La unión entre la suela y la pared, junto al borde."], [76, 33, "Pared", "El borde exterior y duro que rodea el casco."]] },
      { k: "tap", title: "Ponte a prueba", body: "Mismo casco, ahora sin números. Toca donde creas que está cada parte.", img: "leccion/suela-recortada", alt: "Vista solar de un casco recién recortado", q: [["la ranilla", 42, 41, 8], ["la línea blanca", 58, 66, 6], ["las barras", 30, 52, 7], ["la pared", 76, 33, 7], ["los talones", 17, 38, 9]] },
      { k: "points", title: "La vista lateral", items: [["Banda coronaria", "El borde superior del casco, donde nace la pared."], ["Periople", "Capa delgada y brillante bajo la corona que protege la pared joven."], ["Anillos", "Líneas horizontales en la pared: anota si son parejos o si se abren hacia los talones."]], img: "leccion/casco-apoyo", alt: "Casco apoyado en el piso visto de lado", pos: "45% 75%" },
      { k: "key", text: "Cada estructura tiene una función.", sub: "Cuando una deja de trabajar, las demás cargan con más. Por eso se observan todas juntas.", img: "leccion/escofina", alt: "Casco limpio durante el trabajo con escofina", pos: "50% 55%" },
    ],
    keys: ["En la vista solar ubica pared, línea blanca, suela, ranilla, barras y talones.", "La línea blanca une la pared con la suela: obsérvala con buena luz.", "En la vista lateral observa la banda coronaria y los anillos de crecimiento."],
    exercise: { t: "Nombra cada parte", steps: ["Abre tu foto solar de la lección 1.", "Marca en la foto: pared, línea blanca, suela, ranilla, surco central y surcos colaterales, barras y talones.", "En tu foto lateral marca la banda coronaria y los anillos.", "Anota una observación de cada estructura."] },
  },
  {
    min: 12,
    slides: [
      { k: "hero", kicker: "Anatomía del casco · Lección 3", title: "Estructuras internas y movimiento", sub: "Lo que no se ve: huesos, láminas y tejidos que trabajan en cada paso.", img: "galeria/cascos-pie", alt: "Cascos sin herradura apoyados en el piso", meta: ["12 min", "10 diapositivas", "1 ejercicio"], pos: "45% 65%" },
      { k: "side", title: "Por dentro del casco", body: "Un esquema simplificado de lo que hay dentro de la cápsula. Ubica cada estructura antes de seguir." },
      { k: "xray", title: "Míralo por dentro", body: "Desliza sobre la foto para ver dónde quedan, de forma aproximada, las estructuras internas debajo de la suela.", img: "leccion/suela-recortada", alt: "Vista solar de un casco recién recortado con un esquema de sus estructuras internas" },
      { k: "side", title: "Los huesos", body: "La tercera falange es el hueso del casco, con una forma parecida a la del casco. Arriba está la segunda falange y detrás el hueso navicular, sobre el que pasa el tendón flexor profundo.", focus: ["p3", "p2", "nav", "tendon"] },
      { k: "side", title: "Las láminas", body: "Miles de pliegues que unen la pared con la tercera falange y la sostienen dentro del casco. Su inflamación, la laminitis, es una urgencia veterinaria.", focus: ["lam", "wall"] },
      { k: "side", title: "Cojinete digital y ranilla", body: "El cojinete digital es un tejido elástico que está sobre la ranilla. Junto con los cartílagos laterales, ayuda a absorber el impacto en la parte trasera del casco.", focus: ["cush", "frog"] },
      { k: "mech", title: "El mecanismo del casco", body: "Al apoyar, la parte trasera del casco se expande un poco y vuelve al levantarse. Ese movimiento ayuda a absorber el impacto y favorece la circulación en el pie." },
      { k: "gallery", title: "Desde dónde observar", items: [["galeria/cascos-pie", "De frente", "Compara el apoyo de las dos manos."], ["leccion/casco-apoyo", "De lado", "Qué parte del casco toca primero el suelo."], ["leccion/jose-caballo", "Al paso", "El caballo caminando en línea recta."]] },
      { k: "compare", title: "Cómo observar el movimiento", a: ["Observa", ["Qué parte del casco toca primero el suelo en terreno plano y duro.", "Si el paso es igual en las cuatro patas.", "Si acorta el paso en piedra o grava."]], b: ["Registra", ["Graba un video al paso, de lado y a la altura del casco.", "Repite en otra superficie.", "Compara con tus videos anteriores."]] },
      { k: "key", text: "Lo que ves por fuera refleja lo que pasa por dentro.", sub: "Por eso cada observación cuenta, aunque parezca pequeña.", img: "leccion/suela-cerca", alt: "Vista solar de un casco", pos: "50% 50%" },
    ],
    keys: ["La tercera falange está unida a la pared por las láminas.", "El cojinete digital y la ranilla ayudan a absorber el impacto.", "Observa qué parte del casco toca primero el suelo y regístralo en video."],
    exercise: { t: "Tu primer video", steps: ["Pide que lleven al caballo al paso en línea recta sobre terreno plano y duro.", "Graba de lado, con el celular a la altura del casco.", "Repite en terreno blando o en grava.", "Anota qué parte toca primero el suelo y si hay diferencias entre superficies."] },
  },
  {
    min: 8,
    slides: [
      { k: "hero", kicker: "Anatomía del casco · Lección 4", title: "Repaso y consulta profesional", sub: "Junta lo aprendido y aprende a preparar una consulta útil.", img: "leccion/jose-pulgar", alt: "José Manuel Luna sonriendo junto a un caballo palomino", meta: ["8 min", "7 diapositivas", "1 ejercicio"], pos: "45% 30%" },
      { k: "points", title: "Lo que ya sabes", items: [["Observar seguro", "Caballo sujeto, buena superficie, nunca detrás."], ["Vista solar", "Pared, línea blanca, suela, ranilla, barras y talones."], ["Por dentro", "Tercera falange, láminas, navicular y cojinete digital."], ["Movimiento", "Cómo pisa y cómo cambia según el terreno."]], img: "leccion/suela-recortada", alt: "Vista solar de un casco recién recortado" },
      { k: "tap", title: "Repaso rápido", body: "Todo lo que viste en el curso, en una sola foto. Toca la parte que se te pide.", img: "leccion/suela-recortada", alt: "Vista solar de un casco recién recortado", q: [["la suela", 68, 47, 9], ["los talones", 17, 38, 9], ["la ranilla", 42, 41, 8], ["la línea blanca", 58, 66, 6]] },
      { k: "check", title: "Señales para llamar al veterinario", items: ["Cojera o cambio repentino en la forma de pisar.", "Calor en el casco o pulso fuerte en la parte baja de la pata.", "Postura con el peso cargado hacia atrás.", "Mal olor o secreción en la ranilla.", "Grietas que sangran o heridas en la banda coronaria.", "Un clavo u objeto clavado: no lo retires y llama al veterinario."], note: "Ante la duda, consulta. Es mejor una llamada de más que una de menos." },
      { k: "steps", title: "Cómo preparar la consulta", items: [["Fotos", "Las 4 fotos de hoy y las de tu línea base."], ["Video", "Al paso, de lado y de frente."], ["Notas", "Desde cuándo, qué cambió, alimentación y terreno."], ["Preguntas", "Escríbelas antes para no olvidarlas."]] },
      { k: "key", text: "Un buen registro ayuda al profesional a decidir mejor.", sub: "Fotos, video y notas: tu parte del trabajo.", img: "leccion/jose-espalda", alt: "José Manuel Luna trabajando el casco de un caballo blanco", pos: "50% 40%" },
      { k: "next", title: "Siguiente paso", body: "En Barefoot Integral aprendes a cuidar el casco completo: movimiento, entorno, alimentación y la transición sin herraduras.", href: "/academia/barefoot", cta: "Ver Barefoot Integral" },
    ],
    keys: ["Conoce las señales que requieren veterinario y no esperes.", "Lleva fotos, video y notas a cada consulta.", "Tu registro es tan valioso como tu observación."],
    exercise: { t: "Tu ficha de seguimiento", steps: ["Crea una carpeta en tu celular por caballo.", "Guarda ahí tus fotos y videos con la fecha en el nombre.", "Escribe una ficha: nombre, edad, peso aproximado, alimentación, terreno y último recorte.", "Anota la fecha de tu próxima revisión."] },
  },
];

const BAREFOOT: Lesson[] = [
  {
    min: 12,
    slides: [
      { k: "hero", kicker: "Barefoot · Lección 1", title: "Fundamentos y necesidades básicas", sub: "Qué es el sistema barefoot y qué necesita un caballo para tener cascos sanos.", img: "leccion/jose-escofina", alt: "José Manuel Luna de rodillas pasando la escofina a un casco", meta: ["12 min", "10 diapositivas", "1 ejercicio"], pos: "50% 40%" },
      { k: "key", text: "Barefoot es cuidar el casco para que funcione sin herradura.", sub: "Recorte funcional, movimiento, entorno y alimentación, trabajando juntos.", img: "leccion/escofina", alt: "Escofina sobre un casco recién recortado", pos: "50% 55%" },
      { k: "coach", title: "Tu instructor", body: "José Manuel Luna, fundador de BieneqMty. Trabaja en podología equina y en el sistema barefoot en Monterrey, y enseña en clínicas presenciales. Este curso es su método explicado paso a paso.", facts: [["Podología equina", "Recorte y rehabilitación del casco"], ["Sistema barefoot", "Caballos sin herradura"], ["Clínicas", "Clases teóricas y prácticas"]], img: "leccion/jose-sonrie", alt: "José Manuel Luna sonriendo mientras sostiene la pata de un caballo", pos: "40% 30%" },
      { k: "points", title: "Los 4 pilares", items: [["Recorte funcional", "Periódico y conservador, hecho por un profesional."], ["Movimiento", "Diario, idealmente en terrenos variados."], ["Entorno", "Superficies, humedad y limpieza del lugar donde vive."], ["Alimentación", "Forraje como base, baja en azúcares y almidones, con agua y minerales."]] },
      { k: "points", title: "Lo que todo caballo necesita", items: [["Forraje", "Heno o pastura disponible la mayor parte del día."], ["Agua", "Limpia y siempre disponible."], ["Movimiento", "Caminar muchas horas al día, no solo en el trabajo."], ["Compañía", "Contacto con otros caballos."]], img: "leccion/jose-caballo", alt: "José Manuel Luna junto a un caballo palomino", pos: "60% 50%" },
      { k: "gallery", title: "Así se ve el trabajo", items: [["leccion/tenaza", "Evaluar", "Antes de recortar se observa el casco completo."], ["leccion/tenaza-casco", "Recortar", "Recorte conservador, solo lo necesario."], ["leccion/casco-limpio", "Revisar", "Se revisa el resultado y se registra."]] },
      { k: "steps", title: "Los tiempos reales", items: [["Día 0", "Evaluación de casco, aplomos, entorno y alimentación antes de tocar nada."], ["~3 meses", "Los primeros cambios empiezan a notarse poco a poco."], ["9 meses a 2 años", "El casco termina de remodelarse. Depende de cada caballo."]] },
      { k: "compare", title: "Lo que pone cada quien", a: ["Lo que pones tú", ["Paciencia y constancia.", "Movimiento diario.", "Alimentación adecuada.", "Recortes periódicos y seguir el plan."]], b: ["Lo que pone el profesional", ["Evaluación completa y plan claro.", "Recorte funcional y conservador.", "Registro fotográfico de cada visita.", "Seguimiento y respuesta a tus dudas."]] },
      { k: "photo", title: "Aprender en grupo", body: "En las clínicas presenciales se practica con caballos reales. En línea, este curso te da la base para llegar con los conceptos claros.", img: "leccion/clinica-grupo", alt: "Grupo de alumnos en una clínica con un caballo" },
      { k: "key", text: "Funciona para todos los caballos. No para todos los dueños.", sub: "La diferencia la hacen la paciencia y la constancia.", img: "leccion/jose-espalda", alt: "José Manuel Luna trabajando el casco de un caballo blanco", pos: "50% 40%" },
    ],
    keys: ["Barefoot se apoya en 4 pilares: recorte, movimiento, entorno y alimentación.", "Los primeros cambios se notan alrededor de los 3 meses; el resultado real, de 9 meses a 2 años.", "La constancia del dueño es parte del resultado."],
    exercise: { t: "Tu punto de partida", steps: ["Anota cada cuánto se recorta o se hierra hoy tu caballo.", "Calcula cuántas horas al día camina.", "Describe el suelo donde vive y si hay lodo.", "Escribe qué come, cuánto y cuántas veces al día."] },
  },
  {
    min: 10,
    slides: [
      { k: "hero", kicker: "Barefoot · Lección 2", title: "Observación del casco y del movimiento", sub: "Una rutina sencilla para notar los cambios a tiempo.", img: "leccion/limpiando", alt: "Limpieza de un casco con el limpiacascos", meta: ["10 min", "7 diapositivas", "1 ejercicio"], pos: "50% 55%" },
      { k: "steps", title: "Tu rutina", items: [["Diario", "Limpia los cascos y revisa piedras, olor y heridas."], ["Cada semana", "Revisa pared, línea blanca y ranilla con buena luz."], ["Cada 4 semanas", "Toma las 4 fotos estándar y un video al paso."], ["Antes del recorte", "Comparte tus fotos y notas con tu profesional."]] },
      { k: "sole", title: "Qué revisar en la suela", body: "Recorre siempre el mismo orden: pared, línea blanca, suela, ranilla, barras y talones. Así no se te pasa nada." },
      { k: "tap", title: "¿Sabes dónde mirar?", body: "Antes de revisar, ubica cada parte. Toca en la foto.", img: "leccion/suela-cerca", alt: "Vista solar de un casco limpio", q: [["la ranilla", 52.5, 43, 9], ["los talones", 50, 25, 11], ["la suela", 29, 59, 11]] },
      { k: "photo", title: "Fotos que sirven", body: "Mismo ángulo, misma distancia y casco limpio, sobre suelo plano. Solo así puedes comparar un mes contra otro.", img: "leccion/suela-cerca", alt: "Fotografía solar de un casco limpio para seguimiento" },
      { k: "compare", title: "En el video observa", a: ["Al paso", ["Qué parte del casco toca primero el suelo.", "Si el paso es largo y relajado.", "Si la cabeza sube o baja al apoyar una pata: anótalo y consúltalo."]], b: ["En terreno duro o grava", ["Si acorta el paso.", "Si busca las orillas blandas.", "Si cambia de actitud al caminar."]] },
      { k: "key", text: "Compara a tu caballo contra sí mismo, no contra otros.", sub: "Tu mejor referencia son tus propias fotos de cada mes.", img: "galeria/cascos-pie", alt: "Cascos apoyados en el piso", pos: "50% 65%" },
    ],
    keys: ["Una rutina diaria, semanal y mensual te deja ver los cambios a tiempo.", "Fotos con el mismo ángulo y distancia para poder comparar.", "En video observa el apoyo, el largo del paso y la actitud."],
    exercise: { t: "Arranca tu rutina", steps: ["Pon un recordatorio semanal en tu celular para revisar cascos.", "Toma las 4 fotos estándar de las cuatro patas.", "Graba un video al paso en terreno duro y otro en blando.", "Guarda todo en la carpeta de tu caballo con la fecha."] },
  },
  {
    min: 10,
    slides: [
      { k: "hero", kicker: "Barefoot · Lección 3", title: "Entorno y manejo", sub: "El lugar donde vive tu caballo trabaja a favor o en contra de sus cascos.", img: "sede/potrero-2", alt: "Potrero de la sede de BieneqMty", meta: ["10 min", "7 diapositivas", "1 ejercicio"] },
      { k: "points", title: "El terreno que ayuda", items: [["Variado", "Zonas firmes, blandas y de grava fina."], ["Seco", "La mayor parte del tiempo, con zonas para descansar fuera del lodo."], ["Con espacio", "Lugar suficiente para moverse todo el día."]], img: "leccion/casco-apoyo", alt: "Casco apoyado sobre piso firme", pos: "45% 75%" },
      { k: "compare", title: "Humedad y sequía", a: ["Mucha humedad o lodo", ["El casco se ablanda.", "Favorece infecciones en la ranilla.", "Busca darle zonas secas."]], b: ["Terreno muy seco", ["El casco se endurece.", "Revisa grietas en la pared.", "Mantén limpia y seca la cama."]] },
      { k: "key", text: "Un caballo hecho para caminar necesita un lugar que lo invite a caminar.", img: "leccion/jose-caballo", alt: "José Manuel Luna con un caballo en el jardín", pos: "60% 45%" },
      { k: "points", title: "Más movimiento, mejor casco", items: [["Separa recursos", "Pon el agua, el forraje y la sombra lejos entre sí para que camine."], ["Caminos", "Un camino o pista alrededor del potrero invita a moverse."], ["Paseos", "Caminatas a mano en terrenos variados."]] },
      { k: "check", title: "Revisa tu instalación", items: ["Piso de la caballeriza limpio y seco.", "Agua limpia y fácil de alcanzar.", "Sin clavos, alambres ni objetos peligrosos en el suelo.", "Zonas de lodo identificadas y con alternativa seca."], img: "leccion/suela-sucia", alt: "Casco con tierra antes de limpiarse", pos: "50% 60%" },
      { k: "photo", title: "Ejemplo real", body: "Un potrero con espacio y suelo firme permite que el caballo se mueva más durante el día.", img: "sede/potrero-1", alt: "Potrero de la sede de BieneqMty" },
    ],
    keys: ["Un terreno variado y seco ayuda al casco.", "Separar agua, forraje y sombra hace que el caballo camine más.", "Revisa la instalación como revisas el casco."],
    exercise: { t: "El mapa de tu instalación", steps: ["Dibuja en una hoja el lugar donde vive tu caballo.", "Marca dónde están el agua, el forraje y la sombra.", "Marca las zonas de lodo y los tipos de suelo.", "Escribe un cambio que puedas hacer este mes para que camine más."] },
  },
  {
    min: 10,
    slides: [
      { k: "hero", kicker: "Barefoot · Lección 4", title: "Alimentación básica", sub: "El casco se construye con lo que el caballo come.", img: "jose/jose-caballo-2", alt: "José Manuel Luna con un caballo", meta: ["10 min", "7 diapositivas", "1 ejercicio"], pos: "50% 35%" },
      { k: "points", title: "La base de la dieta", items: [["Forraje", "Heno o pastura como base de la alimentación."], ["Agua", "Limpia y disponible todo el día."], ["Minerales", "Un suplemento que cubra lo que el forraje no aporta."], ["Sal", "Disponible para que el caballo la tome."]], img: "sede/potrero-1", alt: "Caballos en el potrero", pos: "50% 50%" },
      { k: "check", title: "Con cuidado", items: ["Exceso de azúcares y almidones: granos, concentrados y pastos muy tiernos.", "Cambios bruscos de alimento.", "Sobrepeso."], note: "Antes de cambiar la dieta, consulta a un veterinario o a un especialista en nutrición equina." },
      { k: "points", title: "Minerales para el casco", items: [["Biotina", "Participa en la calidad del cuerno del casco."], ["Zinc", "Interviene en la formación de tejidos como el casco."], ["Calcio y fósforo", "En equilibrio, para huesos y tejidos."], ["Aminoácidos", "Las piezas con las que se forma el casco."]] },
      { k: "key", text: "El casco de hoy refleja lo que comió hace meses.", sub: "El casco crece despacio: los cambios en la dieta se notan con el tiempo.", img: "leccion/suela-recortada", alt: "Casco recién recortado" },
      { k: "steps", title: "Cómo hacer un cambio", items: [["Registra", "Anota qué come hoy y cuánto."], ["Consulta", "Revisa el plan con un profesional."], ["Cambia poco a poco", "Nunca de golpe: a lo largo de varias semanas."], ["Observa", "Peso, energía, estiércol y cascos."]] },
      { k: "next", title: "Barefoot Essentials", body: "El mineral de Bieneq para el casco, con biotina, zinc, calcio, fósforo y aminoácidos esenciales. Potros: 300 a 350 g diarios. Adultos: 450 a 500 g diarios, según su peso.", href: "/tienda/barefoot-essentials", cta: "Conocer Barefoot Essentials" },
    ],
    keys: ["El forraje es la base; el agua, siempre disponible.", "Cuida los azúcares y almidones y evita cambios bruscos.", "Cualquier cambio de dieta, poco a poco y con asesoría."],
    exercise: { t: "Tu registro de alimentación", steps: ["Durante una semana anota qué come tu caballo, cuánto y a qué hora.", "Anota si tiene sal y minerales disponibles.", "Estima su peso y describe su condición corporal.", "Lleva este registro a tu próxima consulta."] },
  },
  {
    min: 8,
    slides: [
      { k: "hero", kicker: "Barefoot · Lección 5", title: "Seguridad y demostración profesional", sub: "Las herramientas del recorte y cómo acompañar el trabajo con seguridad.", img: "leccion/tenaza-casco", alt: "Pinzas y casco durante un recorte profesional", meta: ["8 min", "6 diapositivas", "1 ejercicio"], pos: "50% 55%" },
      { k: "key", text: "El recorte lo hace un profesional.", sub: "Esta lección te muestra las herramientas y cómo acompañar el trabajo; no te forma como recortador.", img: "galeria/recorte-tenaza", alt: "José Manuel Luna recortando un casco", pos: "40% 45%" },
      { k: "gallery", title: "Las herramientas", items: [["leccion/gancho", "Limpiacascos", "Retira tierra y piedras antes de cualquier revisión."], ["leccion/escofina", "Escofina", "Nivela y da forma a la pared."], ["leccion/navaja", "Navaja", "Limpia la ranilla y la suela suelta."], ["leccion/tenaza-casco", "Pinzas", "Cortan el exceso de pared cuando el casco creció mucho."]] },
      { k: "check", title: "Seguridad al trabajar", items: ["Guantes y botas cerradas.", "Caballo sujeto por alguien que lo conozca.", "Espacio despejado alrededor.", "No te arrodilles ni te sientes junto al caballo.", "Herramientas ordenadas, lejos de las patas."], img: "leccion/jose-trabaja", alt: "José Manuel Luna con guantes y mandil trabajando un casco", pos: "50% 40%" },
      { k: "photo", title: "Así se trabaja en campo", body: "En las clínicas presenciales practicas con caballos reales, con supervisión y paso a paso.", img: "galeria/clinica-carpa", alt: "Alumnos en una clínica práctica con un caballo" },
      { k: "next", title: "Practica en persona", body: "Si quieres aprender a trabajar el casco con tus manos, súmate a una clínica presencial.", href: "/clinicas", cta: "Ver clínicas" },
    ],
    keys: ["El recorte es trabajo de un profesional capacitado.", "Conoce para qué sirve cada herramienta.", "La seguridad del caballo y la tuya van primero."],
    exercise: { t: "Prepara tu área", steps: ["Elige un lugar plano, limpio y con buena luz para revisar cascos.", "Reúne tu limpiacascos, cepillo, guantes y celular.", "Retira del área cualquier objeto con el que el caballo pueda lastimarse.", "Acuerda con tu profesional cada cuánto será el recorte."] },
  },
  {
    min: 10,
    slides: [
      { k: "hero", kicker: "Barefoot · Lección 6", title: "Transición, alertas y seguimiento", sub: "Cómo acompañar el cambio de herrado a barefoot, mes a mes.", img: "leccion/jose-espalda", alt: "José Manuel Luna trabajando el casco de un caballo blanco", meta: ["10 min", "7 diapositivas", "1 ejercicio"], pos: "50% 40%" },
      { k: "steps", title: "Las etapas", items: [["Día 0", "Evaluación y plan."], ["~3 meses", "Primeros cambios visibles."], ["9 meses a 2 años", "El casco termina de remodelarse."]] },
      { k: "points", title: "Durante la transición", items: [["Botas", "Úsalas cuando el terreno lo pide, sobre todo al inicio."], ["Recortes", "Periódicos y conservadores, según el plan."], ["Movimiento", "Diario y en terrenos variados."], ["Paciencia", "Cada caballo tiene su propio ritmo."]], img: "galeria/jose-recorte", alt: "José Manuel Luna durante un recorte", pos: "55% 50%" },
      { k: "check", title: "Alertas: llama al veterinario", items: ["Cojera que no mejora o empeora.", "Calor en el casco o pulso fuerte en la parte baja de la pata.", "Postura con el peso cargado hacia atrás.", "Mal olor o secreción en la ranilla.", "Heridas en la banda coronaria."] },
      { k: "steps", title: "Tu seguimiento mensual", items: [["Fotos", "Las 4 fotos estándar de cada pata."], ["Video", "Al paso, en terreno duro y blando."], ["Notas", "Cambios, alimentación y terreno."], ["Comparación", "Contra el mes anterior y contra tu línea base."]] },
      { k: "key", text: "La constancia es tu mejor herramienta.", sub: "Mes a mes, foto a foto.", img: "leccion/jose-pulgar", alt: "José Manuel Luna sonriendo junto a un caballo", pos: "45% 30%" },
      { k: "next", title: "¿Quieres acompañamiento?", body: "Agenda una evaluación presencial en Monterrey o por videollamada y arma tu plan con nuestro equipo.", href: "/citas", cta: "Agendar evaluación" },
    ],
    keys: ["La transición toma de 9 meses a 2 años y empieza a notarse alrededor de los 3 meses.", "Usa botas cuando el terreno lo pide.", "Las alertas no se esperan: llama al veterinario."],
    exercise: { t: "Tu plan de seguimiento", steps: ["Pon un recordatorio mensual para fotos y video.", "Crea una tabla con fecha, pata y observaciones.", "Agenda tu próximo recorte.", "Escribe la meta que quieres ver en 3 meses."] },
  },
];

export const LESSONS: Record<string, Lesson[]> = { anatomia: ANATOMIA, barefoot: BAREFOOT };
export const lessonsOf = (id: string) => LESSONS[id] ?? [];
export const courseMinutes = (id: string) => lessonsOf(id).reduce((s, l) => s + l.min, 0);
