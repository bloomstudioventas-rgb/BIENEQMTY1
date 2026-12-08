import type { FotoKey } from "./photos";

/* Artículos del blog. Cada bloque es un párrafo, subtítulo, lista o nota. */
export type Block = { h: string } | { p: string } | { ul: string[] } | { note: string };
export type Post = { slug: string; title: string; excerpt: string; date: string; read: number; tag: string; cover: FotoKey; reel?: string; body: Block[] };

export const POSTS: Post[] = [
  {
    slug: "cuanto-tarda-la-transicion-barefoot",
    title: "¿Cuánto tarda la transición barefoot? Tiempos reales, sin promesas",
    excerpt: "A los 3 meses apenas empiezan a notarse los cambios; el resultado real toma de 9 meses a 2 años. Qué pasa en cada etapa y qué depende de ti.",
    date: "2026-12-07", read: 4, tag: "Fundamentos", cover: "campo/casco-3",
    body: [
      { p: "Es la pregunta que más nos hacen, y la respuesta honesta es: más de lo que mucha gente espera. Quitar la herradura toma un día; que el casco se remodele y recupere su función natural toma meses." },
      { h: "Los tiempos, en resumen" },
      { ul: [
        "Día 0: evaluación completa del casco, los aplomos, el entorno y la alimentación.",
        "Alrededor de los 3 meses: empiezan a notarse los primeros cambios, poco a poco.",
        "De 9 meses a 2 años, aproximadamente: el resultado real. El tiempo exacto depende de cada caballo.",
      ] },
      { h: "¿Por qué tarda tanto?" },
      { p: "Porque el casco crece despacio. La muralla tarda muchos meses en renovarse desde la corona hasta el suelo, así que el casco que ves hoy se formó con las condiciones de meses atrás. Cada recorte acompaña ese crecimiento; no lo puede adelantar." },
      { h: "Qué depende de cada caballo" },
      { p: "La edad, cuánto tiempo estuvo herrado, el estado de sus cascos al empezar, el terreno donde vive y lo que come. Por eso dos caballos que empiezan el mismo día pueden avanzar a ritmos muy distintos." },
      { h: "Qué depende de ti" },
      { ul: [
        "Paciencia y constancia durante todo el proceso.",
        "Movimiento diario, idealmente en terrenos variados.",
        "Alimentación adecuada, baja en azúcares y almidones.",
        "Recortes periódicos y seguir el plan.",
        "Botas cuando el terreno lo pide, sobre todo al principio.",
      ] },
      { h: "Funciona para todos los caballos, no para todos los dueños" },
      { p: "El barefoot funciona para todos los caballos, pero no todos los dueños tienen la paciencia que pide. Quien espera resultados en semanas suele abandonar justo cuando el casco empieza a responder. Si sabes desde el inicio que el camino es de meses, es mucho más fácil llegar." },
      { note: "Este artículo es informativo. Si tu caballo tiene cojera, dolor o cambios en el casco, consulta a un veterinario o a un profesional del casco antes de hacer cambios." },
    ],
  },
  {
    slug: "que-es-el-barefoot",
    title: "¿Qué es el barefoot? El caballo descalzo, explicado sin rodeos",
    excerpt: "Qué significa mantener a un caballo sin herraduras, qué necesita para lograrlo y por qué no se trata solo de quitar el herraje.",
    date: "2026-11-20", read: 5, tag: "Fundamentos", cover: "campo/casco-2",
    reel: "https://www.instagram.com/reel/DO-GYM9gJmP/",
    body: [
      { p: "«Barefoot» significa, literalmente, «pie descalzo». En el mundo equino se usa para describir a los caballos que trabajan y viven sin herraduras, con un casco mantenido mediante un recorte que respeta su forma y su función natural." },
      { p: "Pero el barefoot no es solo quitar la herradura. Es un enfoque completo: el casco es el reflejo de cómo vive el caballo, de lo que come, de cuánto se mueve y del terreno que pisa. Si esas condiciones no acompañan, el recorte por sí solo no basta." },
      { h: "El casco funciona como un sistema" },
      { p: "Cuando el caballo apoya, el casco se expande ligeramente; cuando levanta la mano, vuelve a su forma. Ese movimiento, junto con la compresión de la ranilla, favorece la circulación de la sangre dentro del pie. Por eso decimos que el casco es el «segundo corazón» del caballo." },
      { p: "Una herradura clavada limita parte de ese movimiento. El enfoque barefoot busca que el casco recupere su mecanismo natural de forma gradual y segura." },
      { h: "Los pilares del barefoot" },
      { ul: [
        "Recorte funcional: conservador, periódico y adaptado a cada caballo.",
        "Movimiento: el casco se fortalece con el uso, idealmente en terrenos variados.",
        "Alimentación adecuada: dietas altas en azúcares y almidones pueden afectar la calidad del casco.",
        "Entorno: espacio, compañía y superficies que permitan moverse.",
        "Paciencia y seguimiento: los primeros cambios se notan hacia los 3 meses, pero la transición completa lleva aproximadamente de 9 meses a 2 años, según cada caballo.",
      ] },
      { h: "¿Todos los caballos pueden estar descalzos?" },
      { p: "Sí. El barefoot funciona para todos los caballos, con una transición bien acompañada. Algunos necesitan protección temporal, como botas, mientras el casco se adapta o según el terreno y el trabajo que realizan. Lo que cambia de un caballo a otro es el tiempo y el plan, por eso cada caso se evalúa de forma individual, con el apoyo de profesionales." },
      { note: "Este artículo es informativo. Si tu caballo tiene cojera, dolor o cambios en el casco, consulta a un veterinario o a un profesional del casco antes de hacer cambios." },
    ],
  },
  {
    slug: "no-raspar-la-pared-del-casco",
    title: "Por qué no conviene raspar la pared del casco",
    excerpt: "Pulir la cara externa del casco puede verse bonito, pero retira capas que lo protegen. Te explicamos qué pasa y qué hacer en su lugar.",
    date: "2026-11-06", read: 4, tag: "Cuidado del casco", cover: "campo/escofina",
    reel: "https://www.instagram.com/reel/DT4e7whDiWD/",
    body: [
      { p: "Es común ver cascos «pulidos» con la escofina por fuera para que luzcan lisos y parejos. Es una costumbre muy extendida, pero tiene un costo que no siempre se ve a simple vista." },
      { h: "La pared tiene una capa protectora" },
      { p: "La parte externa de la pared del casco está cubierta por capas finas que ayudan a regular la humedad y a proteger el estrato córneo. Cuando se raspa la superficie de forma rutinaria, esas capas se eliminan y la pared queda más expuesta a resecarse o a absorber humedad en exceso." },
      { p: "Además, adelgazar la pared desde afuera reduce el material que sostiene el peso del caballo y el que sujeta los clavos, en el caso de los caballos herrados." },
      { h: "Entonces, ¿la escofina no se usa?" },
      { p: "Claro que se usa, pero con un propósito. En el recorte, la escofina sirve para nivelar el apoyo y redondear el borde de la pared (el llamado «roll» o biselado), lo que ayuda a evitar que se astille. Lo que conviene evitar es raspar la cara externa solo por estética." },
      { h: "Qué hacer en su lugar" },
      { ul: [
        "Limpiar el casco con un cepillo en vez de pulirlo.",
        "Pedir que el recorte se enfoque en el apoyo y el borde, no en la apariencia.",
        "Observar la pared con regularidad: grietas, anillos marcados o cambios de color son información valiosa.",
      ] },
      { note: "Cada casco es distinto. Si tienes dudas sobre el recorte de tu caballo, pide una evaluación profesional." },
    ],
  },
  {
    slug: "no-cortar-las-vibrisas",
    title: "Las vibrisas: por qué no deberías cortarle los bigotes a tu caballo",
    excerpt: "Los pelos largos del hocico y alrededor de los ojos no son decoración: son órganos sensoriales que el caballo usa todo el tiempo.",
    date: "2026-10-23", read: 4, tag: "Bienestar", cover: "jose/jose-caballo-1",
    reel: "https://www.instagram.com/reel/DTwiZgMgPqy/",
    body: [
      { p: "Las vibrisas son los pelos largos y gruesos que el caballo tiene en el hocico, la barbilla y alrededor de los ojos. Durante años se recortaron por estética, sobre todo para exposiciones, pero hoy sabemos que cumplen una función importante." },
      { h: "Un sentido que el caballo no puede ver" },
      { p: "El caballo no alcanza a ver bien lo que está justo debajo de su nariz. Las vibrisas, conectadas a terminaciones nerviosas, le ayudan a percibir objetos cercanos, a explorar el alimento y a medir distancias, por ejemplo al comer o al moverse en espacios estrechos o con poca luz." },
      { p: "Las vibrisas cercanas a los ojos también lo ayudan a proteger la cara al detectar obstáculos antes de tocarlos." },
      { h: "Cada vez más reglas lo prohíben" },
      { p: "Por razones de bienestar, varias organizaciones y países han limitado o prohibido el recorte de vibrisas. Por ejemplo, la Federación Ecuestre Internacional (FEI) no permite recortar las vibrisas de los caballos que compiten en sus eventos, salvo por indicación veterinaria." },
      { h: "Qué recomendamos" },
      { ul: [
        "No recortar ni rasurar las vibrisas por estética.",
        "Si alguna debe retirarse por una razón médica, que lo indique un veterinario.",
        "Explicar a quien prepara al caballo para exhibiciones por qué conviene dejarlas.",
      ] },
      { note: "Información de referencia. Consulta el reglamento vigente de tu disciplina y a tu veterinario." },
    ],
  },
  {
    slug: "caballerizas-y-sus-efectos",
    title: "Las caballerizas y sus efectos en el casco y el bienestar",
    excerpt: "Pasar muchas horas encerrado cambia la forma en que el caballo se mueve, come y se relaciona. Esto también se nota en sus cascos.",
    date: "2026-10-09", read: 5, tag: "Entorno", cover: "sede/potrero-1",
    reel: "https://www.instagram.com/reel/DOXoCJhDhBF/",
    body: [
      { p: "El caballo evolucionó como un animal de manada que recorre largas distancias a paso lento mientras pasta buena parte del día. Una caballeriza ofrece resguardo y comodidad para las personas, pero muchas horas de encierro se alejan bastante de esa forma natural de vivir." },
      { h: "Movimiento y casco" },
      { p: "El movimiento estimula al casco: con cada paso se expande, la ranilla se comprime y se favorece la circulación. Un caballo que pasa la mayor parte del día quieto en un espacio pequeño recibe menos de ese estímulo, y eso puede reflejarse en cascos más débiles o con más problemas." },
      { p: "La cama también importa. Estar parado durante horas sobre una cama húmeda o sucia favorece problemas como las infecciones de la ranilla." },
      { h: "Comportamiento y digestión" },
      { p: "El encierro prolongado y la falta de compañía se relacionan con estrés y con conductas repetitivas. Además, comer raciones grandes en pocos momentos, en lugar de forraje casi todo el día, no se parece a cómo está diseñado su sistema digestivo." },
      { h: "Ideas para mejorar el entorno" },
      { ul: [
        "Más horas en paddock o potrero, idealmente con otros caballos.",
        "Forraje disponible durante más tiempo, por ejemplo con redes de comedero lento.",
        "Superficies variadas en los espacios donde se mueve.",
        "Cama limpia y seca si el caballo debe pasar tiempo en la caballeriza.",
      ] },
      { p: "No se trata de eliminar la caballeriza de un día para otro, sino de acercar poco a poco la rutina del caballo a lo que su cuerpo necesita." },
      { note: "Cada caballo y cada instalación son distintos. Si quieres un plan para el tuyo, agenda una evaluación." },
    ],
  },
];

export const getPost = (slug: string) => POSTS.find(p => p.slug === slug);
export const fmtDate = (d: string) => new Date(d + "T12:00:00").toLocaleDateString("es-MX", { day: "numeric", month: "long", year: "numeric" });
