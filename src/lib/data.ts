/* Contenido del sitio: productos, cursos y planes de clínica. */
export const WA = "5218134179632";
export const waLink = (msg?: string) => `https://wa.me/${WA}` + (msg ? `?text=${encodeURIComponent(msg)}` : "");
export const money = (n: number) => "$" + n.toLocaleString("es-MX") + " MXN";

import type { FotoKey } from "./photos";

export type ToolKey = "pick" | "rasp" | "knife" | "nipper" | "bag";
/* price sin definir = producto "próximamente": se piden informes por WhatsApp en lugar de agregarlo al carrito. */
export type Product = { id: string; name: string; tag: string; price?: number; short: string; desc: string; specs: [string, string][]; feats: string[]; draw: ToolKey; photos?: FotoKey[]; analysis?: [string, string][]; use?: string; kind?: string; page?: string; note?: string; cat: "Herramientas" | "Nutrición"; ml?: string; mlPrice?: number; /** Precio anterior (tachado) mientras dure PROMO. */ was?: number };

/** Promoción vigente. Al terminar, se ocultan el banner, la cuenta regresiva y los precios tachados (el precio queda como esté en `price`). */
export const PROMO = { name: "Promoción de Navidad", ends: "2026-12-31T23:59:59-06:00", endsText: "31 de diciembre", until: "2026-12-31" };
export const promoOn = (now = Date.now()) => now < new Date(PROMO.ends).getTime();
export const off = (p: Product) => (p.was && p.price ? Math.round((1 - p.price / p.was) * 100) : 0);
export const productUrl = (p: Product) => p.page ?? `/tienda/${p.id}`;
/**
 * Curso en línea. `price` en MXN: mientras no tenga precio se inscribe por WhatsApp.
 * El contenido de cada lección (presentación, ejercicios y video) está en src/lib/lessons.ts.
 */
export type Course = { id: string; title: string; short: string; level: string; dur: string; status: string; desc: string; aud: string; out: string[]; mods: string[]; price?: number; /** Precio mientras dure LAUNCH (ver offers.ts). */ launch?: number };
export const courseUrl = (c: Course) => `/academia/${c.id}`;

export const PRODUCTS: Product[] = [
  {
    id: "barefoot-essentials", name: "Barefoot Essentials", tag: "Nuevo", kind: "Suplemento", price: 1150, cat: "Nutrición",
    mlPrice: 1900,
    ml: "https://www.mercadolibre.com.mx/suplemento-minerales-para-cabllaos-todas-las-edades/up/MLMU6011607489",
    page: "/tienda/barefoot-essentials", note: "Desde $51.75 al día por caballo adulto",
    short: "El mineral esencial para el sistema barefoot. Costal de 10 kg.",
    desc: "Suplemento mineral de Bieneq para acompañar la transición y el mantenimiento barefoot: aporta minerales, biotina, zinc y aminoácidos esenciales para el crecimiento de un casco sano y resistente. Complementa una buena alimentación, no la sustituye.",
    specs: [["Presentación", "Costal de 10 kg"], ["Dosis", "Potros: 300 a 350 g diarios · Adultos: 450 a 500 g diarios, según su peso"], ["Rendimiento", "20 a 22 días por caballo adulto · 28 a 33 días por potro"], ["Para", "Caballos de todas las razas y edades"]],
    feats: ["Crecimiento saludable del casco", "Soporte estructural", "Nutrición optimizada", "Fórmula natural con ingredientes de alta calidad"],
    analysis: [["Proteína cruda", "18.5 %"], ["Grasa cruda", "7.0 %"], ["Fibra cruda", "9.5 %"], ["Humedad", "11.0 %"], ["Calcio", "1.2 %"], ["Fósforo", "0.8 %"], ["Biotina", "10 mg/kg"], ["Zinc", "150 mg/kg"], ["Aminoácidos esenciales", "Sí"]],
    use: "Potros: de 300 a 350 g diarios. Caballos adultos: de 450 a 500 g diarios. La cantidad depende del peso de cada caballo. Proveer siempre agua limpia y fresca.",
    draw: "bag", photos: ["tienda/be-1", "tienda/be-2"],
  },
  { id: "hoofpick", cat: "Herramientas", name: "Hoofpick Bieneq Pro", tag: "Exclusivo", price: 1249, short: "Limpiacascos de acero inoxidable 316L con grabado láser y mango antideslizante.", desc: "Diseñado para el profesional que no acepta compromisos. Ergonomía superior y durabilidad extrema: acero inoxidable de alta resistencia con grabado láser que resiste las condiciones más duras del campo.", specs: [["Material", "Acero inoxidable 316L"], ["Mango", "Ergonómico antideslizante"], ["Peso", "180 g"], ["Acabado", "Cepillado con grabado láser"]], feats: ["Punta de precisión para surcos profundos", "Borde dentado para limpieza lateral", "Resistencia total a la corrosión", "Garantía de por vida en la estructura"], draw: "pick", photos: ["tienda/hoofpick-1", "tienda/hoofpick-2", "tienda/hoofpick-3", "tienda/hoofpick-4", "tienda/hoofpick-5", "tienda/hoofpick-6", "tienda/hoofpick-7", "tienda/hoofpick-8"] },
  { id: "escofina", cat: "Herramientas", name: "Escofina Heller Black", tag: "Navidad", price: 1900, was: 2500, short: "Escofina profesional Heller con acabado negro: desbasta rápido y deja un acabado pulido en menos pasadas.", desc: "La escofina que usamos en el recorte barefoot. Fabricada por Heller, marca de herramientas de herrería desde 1836, con acabado negro y una disposición de dientes que desbasta rápido y deja un acabado pulido profesional. Diseño ligero para jornadas intensas.", specs: [["Marca", "Heller (desde 1836)"], ["Acabado", "Negro"], ["Dientes por línea", "9 en zona gruesa"], ["Longitud", "14 in (350 mm)"]], feats: ["Densidad distinta en cada cara: desbaste y pulido", "Dientes optimizados para acabado espejo", "Dientes anchos, fáciles de afilar con disco", "Canales altos que desalojan la viruta"], draw: "rasp", photos: ["tienda/escofina-1", "tienda/escofina-2"] },
  { id: "navaja", cat: "Herramientas", photos: ["tienda/navaja-1", "tienda/navaja-2"], name: "Navaja Doble Bieneq", tag: "Nuevo", price: 3100, short: "Doble filo de acero quirúrgico 440C y mango de madera. Incluye estuche de cuero.", desc: "Dos filos paralelos de acero quirúrgico para cortes limpios en ambos sentidos sin cambiar de herramienta. Mango de madera noble contorneado para un agarre seguro, incluso con guantes o en ambientes húmedos.", specs: [["Hoja", "Acero quirúrgico 440C"], ["Mango", "Madera noble tratada"], ["Filo", "Doble bisel profesional"], ["Ensamble", "Remaches de latón reforzado"]], feats: ["Filo de larga duración, reafilable", "Perfil delgado para lagunas estrechas", "Diseño ambidiestro", "Estuche de cuero artesanal incluido"], draw: "knife" },
  { id: "pinzas", cat: "Herramientas", photos: ["tienda/pinzas-1", "tienda/pinzas-2"], name: "Pinzas One-Touch", tag: "Premium", price: 7000, short: "Alta palanca con resorte integrado: se operan con una sola mano.", desc: "Pinzas de alta palanca con resorte interno que las mantiene abiertas automáticamente. Puedes posicionarlas y cortar con una sola mano mientras sostienes el casco: máxima fuerza con el mínimo esfuerzo.", specs: [["Mecanismo", "Resorte de retorno integrado"], ["Material", "Acero cromo-vanadio forjado"], ["Longitud", "12 in de alta palanca"], ["Puntas", "Alineadas con precisión láser"]], feats: ["Operación con una sola mano", "Mangos recubiertos de polímero técnico", "Ideales para caballos inquietos", "Pensadas para trabajar en solitario"], draw: "nipper" }
];

/* Barefoot Essentials: cuentas que usan la página del producto y la calculadora. */
/** Dosis diaria por caballo, en gramos, según la edad (el rango depende del peso). */
export const BE = { kg: 10, foal: [300, 350] as const, adult: [450, 500] as const, doseMin: 450, doseMax: 500 };
/** A partir de cuántos costales aplica precio de mayoreo. */
export const MAYOREO_MIN = 3;
export const BE_PRICE = PRODUCTS.find(p => p.id === "barefoot-essentials")!.price!;
export const bePerDay = (dose: number) => (BE_PRICE / (BE.kg * 1000)) * dose;

/* Ilustraciones vectoriales de las herramientas (viewBox 0 0 300 300). */
const STEEL = '<defs><linearGradient id="stl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eef2ef"/><stop offset=".45" stop-color="#aab6b0"/><stop offset="1" stop-color="#6f7c76"/></linearGradient><linearGradient id="wd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a5a34"/><stop offset="1" stop-color="#4e2f18"/></linearGradient></defs>';
export const TOOL: Record<ToolKey, string> = {
  pick: STEEL + `<g transform="rotate(-38 150 150)" stroke="#0b2618" stroke-width="2.5" stroke-linejoin="round">
    <path d="M150 143 H238 q30 0 30 -26 q0 -16 -14 -16" fill="none" stroke="url(#stl)" stroke-width="12" stroke-linecap="round"/>
    <path d="M150 143 H238 q30 0 30 -26 q0 -16 -14 -16" fill="none" stroke="#0b2618" stroke-width="2" stroke-linecap="round" opacity=".5"/>
    <rect x="30" y="124" width="128" height="40" rx="20" fill="#0b2618"/>
    <g fill="none" stroke="#3ee07a" stroke-width="2">${[60, 76, 92].map((x: number) => `<path d="M${x} 128 v32"/>`).join("")}</g>
    <circle cx="44" cy="144" r="6" fill="#3ee07a" stroke="none"/>
    <text x="104" y="149" fill="#efe9dc" stroke="none" style="font-family:var(--mono)" font-size="10" letter-spacing="1">BIENEQ</text></g>`,
  rasp: STEEL + `<g transform="rotate(-28 150 150)" stroke="#0b2618" stroke-width="2.5" stroke-linejoin="round">
    <rect x="22" y="122" width="200" height="50" rx="6" fill="url(#stl)"/>
    <g stroke="#56635d" stroke-width="1.6">${Array.from({ length: 30 }, (_: unknown, i: number) => `<path d="M${30 + i * 6.3} 126 l6 21M${30 + i * 6.3} 147 l6 21"/>`).join("")}</g>
    <path d="M222 140 h26 v14 h-26z" fill="#8d9a94"/>
    <rect x="246" y="132" width="52" height="30" rx="15" fill="url(#wd)"/></g>`,
  knife: STEEL + `<g transform="rotate(-30 150 150)" stroke="#0b2618" stroke-width="2.5" stroke-linejoin="round">
    <path d="M28 140 q60 -14 118 -6 v26 q-60 8 -118 -6 q-12 -7 0 -14z" fill="url(#wd)"/>
    <circle cx="62" cy="147" r="5" fill="#d9a24a"/><circle cx="104" cy="147" r="5" fill="#d9a24a"/>
    <path d="M146 136 h86 q36 -2 40 26 q2 22 -20 24 q-16 0 -16 -14 q0 -10 10 -12 q-6 -10 -18 -10 h-82z" fill="url(#stl)"/>
    <path d="M150 156 h80" stroke="#56635d" stroke-width="1.5"/></g>`,
  nipper: STEEL + `<g stroke="#0b2618" stroke-width="2.5" stroke-linejoin="round">
    <path d="M150 150 L66 276 q-8 10 -18 4 q-8 -6 -2 -16 L132 140z" fill="#0b2618"/>
    <path d="M150 150 L234 276 q8 10 18 4 q8 -6 2 -16 L168 140z" fill="#0b2618"/>
    <path d="M136 152 q-22 -60 6 -110 q10 -10 18 0 q-14 40 6 100z" fill="url(#stl)"/>
    <path d="M164 152 q22 -60 -6 -110 q-10 -10 -18 0 q14 40 -6 100z" fill="url(#stl)"/>
    <circle cx="150" cy="148" r="12" fill="#d9a24a"/><circle cx="150" cy="148" r="4" fill="#0b2618"/>
    <path d="M84 250 l-10 14M216 250 l10 14" stroke="#3ee07a" stroke-width="5" stroke-linecap="round"/></g>`,
  bag: `<defs><linearGradient id="bgk" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#0c1a12"/><stop offset=".55" stop-color="#1b2e22"/><stop offset="1" stop-color="#08130c"/></linearGradient></defs>
  <g stroke="#0b2618" stroke-width="2.5" stroke-linejoin="round">
    <ellipse cx="150" cy="276" rx="88" ry="9" fill="#0b2618" opacity=".18" stroke="none"/>
    <path d="M74 52 q76 -16 152 0 l10 206 q-86 22 -172 0z" fill="url(#bgk)"/>
    <path d="M74 52 q76 -16 152 0 l-2 14 q-74 -14 -148 0z" fill="#26402f"/>
    <g stroke="none">
      <path d="M70 150 q80 -14 162 0 l2 36 q-84 -12 -166 0z" fill="#3ee07a"/>
      <path d="M68 186 q84 -12 166 0 l1 8 q-84 -12 -168 0z" fill="#14883f"/>
      <circle cx="150" cy="96" r="24" fill="none" stroke="#3ee07a" stroke-width="3"/>
      <path d="M140 108 q-2 -20 14 -26 q-2 12 6 16 q-8 4 -20 10z" fill="#efe9dc"/>
      <path d="M136 112 q4 -10 14 -10 q-6 8 -14 10z" fill="#3ee07a"/>
      <text x="150" y="140" text-anchor="middle" fill="#efe9dc" font-size="15" font-weight="800" letter-spacing="1.5" style="font-family:var(--sans)">BAREFOOT</text>
      <text x="150" y="174" text-anchor="middle" fill="#0b2618" font-size="13" font-weight="800" letter-spacing="2.5" style="font-family:var(--sans)">ESSENTIALS</text>
      <text x="150" y="222" text-anchor="middle" fill="#efe9dc" font-size="30" font-weight="800" style="font-family:var(--sans)">10 kg</text>
      <text x="150" y="244" text-anchor="middle" fill="#3ee07a" font-size="8.5" letter-spacing="1.5" style="font-family:var(--mono)">BIENEQ MTY</text>
    </g></g>`
};

export const COURSES: Course[] = [
  { id: "anatomia", title: "Anatomía y comprensión del casco equino", short: "Anatomía del casco", level: "Introductorio", dur: "A tu ritmo", status: "Disponible", price: 790, launch: 590, desc: "Un curso visual para reconocer las estructuras del casco y aprender a describir lo que observas, sin sustituir la valoración de un profesional.", aud: "Propietarios, cuidadores y personas que comienzan a aprender sobre el casco equino.", out: ["Identificar las principales estructuras externas del casco.", "Relacionar el casco con las estructuras internas y el movimiento.", "Registrar observaciones de forma ordenada y descriptiva.", "Reconocer cuándo una preocupación debe consultarse con un profesional."], mods: ["Bienvenida y observación segura", "Estructuras visibles del casco", "Estructuras internas y movimiento", "Repaso y consulta profesional"] },
  { id: "barefoot", title: "Barefoot Integral", short: "Barefoot Integral", level: "Programa central", dur: "A tu ritmo", status: "Disponible", price: 1990, launch: 1490, desc: "Un programa sobre observación del casco, movimiento, entorno, alimentación básica y colaboración con profesionales.", aud: "Propietarios y cuidadores que desean comprender el cuidado integral del caballo.", out: ["Describir observaciones del casco y del movimiento sin emitir un diagnóstico.", "Identificar aspectos del entorno que conviene revisar.", "Reunir información sobre forraje, agua y manejo para conversar con profesionales.", "Organizar un registro de seguimiento y reconocer cuándo pedir ayuda."], mods: ["Fundamentos y necesidades básicas", "Observación del casco y del movimiento", "Entorno y manejo", "Alimentación básica", "Seguridad y demostración profesional", "Transición, alertas y seguimiento"] },
  { id: "pro", title: "Barefoot Integral Pro", short: "Barefoot Integral Pro", level: "Avanzado con mentoría", dur: "8 semanas", status: "Próximamente", desc: "Programa avanzado con estudio de casos, sesiones de acompañamiento y trabajo progresivo durante 8 semanas.", aud: "Personas con experiencia relevante que buscan profundizar mediante casos y acompañamiento.", out: ["Documentar y comunicar observaciones de manera estructurada.", "Analizar casos con atención al contexto.", "Preparar preguntas y seguimiento con profesionales competentes."], mods: ["Alcance y caso inicial", "Anatomía aplicada", "Movimiento", "Entorno", "Alimentación y consulta", "Decisiones profesionales", "Seguimiento", "Presentación final"] }
];


export type Tier = { n: string; tg: string; p: number; d: string; inc: string[]; lim?: string; hl?: boolean };
/* Próxima clínica: cambia aquí la fecha y se actualiza en todo el sitio. */
export const CLINIC = {
  name: "Clínica Barefoot Integral",
  dates: "6 y 7 de febrero, 2027",
  short: "6–7 FEB",
  month: "Febrero 2027",
  days: "6·7",
  day1: "Sábado 6",
  day2: "Domingo 7",
  place: "Monterrey, N.L.",
  /** Inicio y fin (hora de Monterrey) para la cuenta regresiva y Google. */
  start: "2027-02-06T10:00:00-06:00",
  end: "2027-02-07T18:00:00-06:00",
};
/* Extras opcionales de la clínica presencial. */
export const EXTRAS = [
  { id: "traslado", n: "Traslado", p: 1000, d: "Ida y vuelta desde el aeropuerto de Monterrey" },
  { id: "estancia", n: "Estancia", p: 1500, d: "Hospedaje premium por 2 noches en la sede" },
];

/**
 * Promoción «Trae a alguien»: con un plan presencial, cada acompañante entra como Oyente con descuento,
 * con o sin estancia. Cambia aquí los precios y se actualizan en todo el sitio y en el cobro.
 */
export const COMPANION = { p: 3500, stay: 1000, max: 4 };

export const TIERS: Record<"presencial" | "online", Tier[]> = {
  presencial: [
    { n: "Oyente", tg: "Aprende observando", p: 4500, d: "Acceso total a la teoría y observación de las prácticas en pista.", inc: ["Teoría completa de ambos días", "Observación de prácticas con caballos", "Manual digital Bieneq", "Coffee break y comida (2 días)", "Constancia de participación"] },
    { n: "Practicante", tg: "Aprende haciendo", p: 8500, hl: true, d: "La experiencia completa: practicas con caballos reales bajo supervisión.", inc: ["Todo lo de Oyente", "Práctica personalizada con caballos", "Uso de herramientas Bieneq", "Kit de bienvenida premium", "Grupo de seguimiento posterior"] },
  ],
  online: [
    { n: "Esencial", tg: "Da el primer paso", p: 990, d: "Conoce el enfoque barefoot como espectador de la teoría del primer día, en vivo.", inc: [`Teoría del ${CLINIC.day1.toLowerCase()} en vivo`, "Transmisión simultánea con la clínica", "Acceso como espectador"], lim: "Sin preguntas, grabaciones, manual ni constancia. No incluye el segundo día." },
    { n: "Participativo", tg: "Aprende y resuelve dudas", p: 2490, d: "Sigue la teoría de ambos días y participa en los bloques de preguntas.", inc: ["Teoría de ambos días en vivo", "Preguntas en bloques designados", "Moderador de preguntas", "Grabaciones por 7 días", "Manual digital Bieneq"], lim: "Sin constancia, revisión de caso ni sesión posterior." },
    { n: "VIP", tg: "Mayor acompañamiento", p: 3500, hl: true, d: "Aprende en vivo, repasa con calma y vuelve con tus dudas a una sesión grupal.", inc: ["Todo lo de Participativo", "Grabaciones por 30 días", "Constancia digital", "Sesión grupal posterior", "Revisión educativa de un caso"], lim: "El seguimiento es grupal; no incluye asesoría individual." },
  ],
};

/** Testimonios en video de alumnos: [nombre, lugar, id de YouTube, foto]. */
export const TESTIMONIALS: [string, string, string, FotoKey][] = [
  ["Alonso Álvarez", "Apaseo el Grande, Gto.", "ClsvEWI-3CI", "testimonios/alonso-alvarez"],
  ["Antonio Rodríguez", "Parras, Coah.", "QUaaMzjiRB4", "testimonios/antonio-rodriguez"],
  ["Dante Torres", "Toluca, Edo. Méx.", "rM0tBunVGdc", "testimonios/dante-torres"],
  ["MVZ Iván Huerta", "Puebla, Pue.", "vI-gKEhcdL8", "testimonios/ivan-huerta"],
];

/**
 * Casos reales (antes / después). Para agregar uno: sube las dos fotos a public/fotos/casos,
 * regístralas en photos.ts y añade una entrada aquí. Los campos opcionales solo se muestran si existen.
 */
export type Case = {
  id: string; title: string; kind: string; before: FotoKey; after: FotoKey;
  horse?: string; place?: string; problem?: string; time?: string; result?: string;
};
export const CASES: Case[] = [
  { id: "caso-01", title: "Caso 01", kind: "Rehabilitación · vista solar", before: "casos/caso2-despues", after: "casos/caso2-antes" },
  { id: "caso-02", title: "Caso 02", kind: "Transición barefoot", before: "casos/caso1-antes", after: "casos/caso1-despues" },
];

/** Redes y cifras que se muestran en el sitio. */
export const SOCIAL = { igFollowers: "70K", igUrl: "https://instagram.com/bieneqmty" };

/** Cifras principales: [número, sufijo, título, detalle]. */
export const STATS: [number, string, string, string][] = [
  [70, "K", "Seguidores en Instagram", "Una comunidad que aprende con nosotros."],
  [60, "", "Caballos rehabilitados", "De cojeras crónicas a rendimiento pleno."],
  [10, "+", "Clínicas presenciales", "En México y Latinoamérica."],
  [8, "", "Años de práctica", "Trabajo de campo, caso por caso."],
  [470, "K", "Vistas en reels", "Divulgación que cambia hábitos."],
];

/**
 * Clínicas realizadas, de la más reciente a la más antigua.
 * Solo lleva foto cuando la foto es de esa clínica.
 */
export type PastClinic = { name: string; when?: string; place: string; hours?: string; mark: string; photo?: FotoKey; status: "Realizada" | "Agotada" };
export const PAST_CLINICS: PastClinic[] = [
  { name: "Barefoot Integral", when: "17 y 18 oct 2026", place: "Monterrey, N.L.", mark: "Oct 2026", photo: "clinicas/oct2026-grupo", status: "Realizada" },
  { name: "Barefoot Integral", when: "15 y 16 ago 2026", place: "Monterrey, N.L.", mark: "Ago 2026", photo: "clinicas/ago2026-grupo", status: "Realizada" },
  { name: "Clínica Intensiva Barefoot", place: "Monterrey, N.L.", hours: "16 h", mark: "Intensiva", photo: "clinicas/intensiva-herramientas", status: "Agotada" },
  { name: "Clínica Barefoot 03", place: "Tampico, Tamps.", hours: "12 h", mark: "Tampico", photo: "clinicas/tampico-1", status: "Agotada" },
  { name: "Clínica 01", when: "Oct 2023", place: "Monterrey, N.L.", mark: "Oct 2023", photo: "clinicas/clinica01-grupo", status: "Agotada" },
];
