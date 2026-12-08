/**
 * Estrategia de precios de Bieneq Academy: cursos, paquete, ebooks de pago y créditos entre productos.
 * Escalera: guías gratis → ebooks ($199) → Anatomía → Barefoot Integral → videollamada / clínica → Pro.
 */
import { CLINIC, COMPANION, COURSES, EXTRAS, TIERS, type Course } from "./data";

/** Precio de lanzamiento de los cursos. Al pasar la fecha, todo vuelve solo al precio normal. */
export const LAUNCH = { ends: "2027-01-31T23:59:59-06:00", endsText: "31 de enero de 2027" };
export const launchOn = (now = Date.now()) => now < new Date(LAUNCH.ends).getTime();
export const nowPrice = (x: { price?: number; launch?: number }, now?: number) => (x.price ? (x.launch && launchOn(now) ? x.launch : x.price) : undefined);

/**
 * Ebooks de pago. El repositorio es público, así que los PDF NO van en el código:
 * se suben a Vercel Blob y su enlace (secreto) se guarda en Vercel como variable de entorno
 * EBOOK_URL_<ID> (por ejemplo EBOOK_URL_CUATRO_FOTOS). Mientras falte la variable, la guía
 * se muestra «En preparación» y no se puede comprar. El sitio entrega el PDF sin revelar el enlace.
 */
export type Ebook = { id: string; n: string; title: string; desc: string; points: string[]; price: number; pages: number; cv: string };
export const ebookEnv = (id: string) => "EBOOK_URL_" + id.toUpperCase().replace(/-/g, "_");
export const ebookUrl = (id: string) => process.env[ebookEnv(id)];
export const ebookReady = (b: Ebook) => !!ebookUrl(b.id);
export const EBOOKS: Ebook[] = [
  { id: "cuatro-fotos", n: "Guía práctica · Vol. 03", title: "Las 4 fotos: seguimiento del casco", desc: "Cómo tomar las fotos lateral, frontal, solar y posterior siempre igual, para comparar mes a mes y llevar un registro útil para tu profesional.", points: ["Ángulos, distancia y luz", "Cómo ordenar tus fotos por fecha y pata", "Ficha de seguimiento incluida"], price: 199, pages: 18, cv: "cv3" },
  { id: "transicion", n: "Guía práctica · Vol. 04", title: "Transición de herrado a descalzo, mes a mes", desc: "Qué esperar en cada etapa del cambio, cómo acompañarlo con movimiento, entorno y botas, y qué señales consultar con un profesional.", points: ["Etapas de la transición", "Uso de botas al inicio", "Alertas para llamar al veterinario"], price: 199, pages: 15, cv: "cv4" },
  { id: "alimentacion", n: "Guía práctica · Vol. 05", title: "Alimentación y minerales para el casco", desc: "La base de la dieta, qué vigilar con azúcares y almidones y qué minerales participan en la calidad del casco, para conversarlo con tu profesional.", points: ["Forraje, agua y sal", "Azúcares y almidones", "Minerales para el casco"], price: 199, pages: 13, cv: "cv5" },
];
/**
 * Guías gratuitas. El PDF está en /content/ebooks (es gratis, puede ir en el repositorio) y se descarga
 * desde /api/ebooks/gratis/<id> después de dejar nombre, WhatsApp y correo en el formulario.
 */
export type FreeBook = { id: string; n: string; title: string; desc: string; points: string[]; pages: number; next: string };
export const FREE: FreeBook[] = [
  { id: "pilares", n: "Guía gratuita · Vol. 01", title: "Los 5 pilares del barefoot", desc: "Qué es el pie descalzo, cómo funciona el casco por fuera y por dentro, y qué necesita tu caballo para lograrlo.", points: ["Qué es (y qué no es) el barefoot", "Anatomía externa e interna del casco", "Expansión, contracción y efectos del herrado", "Autoevaluación de tu caballo"], pages: 12, next: "transicion" },
  { id: "etologia", n: "Guía gratuita · Vol. 02", title: "Etología y necesidades básicas", desc: "Cómo vive, se mueve y se relaciona el caballo, y qué necesita en su día a día para estar sano y en equilibrio.", points: ["Las 3 necesidades que no se negocian", "Lee el lenguaje corporal de tu caballo", "Rutina diaria y caballerizas", "Cuándo llamar al veterinario"], pages: 12, next: "alimentacion" },
];

/** Las 3 guías juntas. */
export const PACK = { id: "pack", title: "Las 3 guías prácticas" };
export const packFull = () => EBOOKS.reduce((s, b) => s + b.price, 0);
/** Promoción del paquete: precio especial hasta la fecha indicada; después cuesta lo mismo que las 3 por separado. */
export const PACK_PROMO = { price: 449, ends: "2026-12-31T23:59:59-06:00", endsText: "31 de diciembre" };
export const packPromoOn = (now = Date.now()) => now < new Date(PACK_PROMO.ends).getTime();
export const packPrice = (now?: number) => (packPromoOn(now) ? PACK_PROMO.price : packFull());

/** Paquete de los dos cursos disponibles. Incluye las guías de pago conforme se publiquen. */
export const BUNDLE = { id: "anatomia-barefoot", title: "Anatomía + Barefoot Integral", short: "Paquete completo", courses: ["anatomia", "barefoot"], price: 2290, launch: 1890 };

/** Lo que pagaste por una guía se descuenta de tu primer curso (una vez). */
export const EBOOK_CREDIT = 199;
/** Guía que se ofrece con descuento al comprar un curso. */
export const BUMP_PRICE = 149;
export const bumpBook = () => EBOOKS.find(ebookReady);
/** Videollamada con José: precio normal y precio para alumnos. */
export const CALL = { price: 1500, student: 1200 };

const live = (c?: Course) => !!c && c.status === "Disponible" && !!c.price;
export const bundleLive = () => BUNDLE.courses.every(id => live(COURSES.find(c => c.id === id)));
export const bundleFull = (now?: number) => BUNDLE.courses.reduce((s, id) => s + (nowPrice(COURSES.find(c => c.id === id)!, now) ?? 0), 0);

/** Algo que se puede comprar en línea: `c:curso`, `p:paquete`, `e:guía` o `e:pack`. */
export type Item = { key: string; kind: "course" | "bundle" | "ebook" | "pack" | "clinic"; title: string; price: number; courses: string[]; books: string[]; ok: boolean; back: string };

/**
 * Inscripción a la próxima clínica: `k:<p|o>-<plan>~<extras separados por punto>~<personas>`,
 * por ejemplo `k:p-Practicante~traslado.estancia~2`. El precio se calcula aquí, nunca en el navegador.
 */
export const clinicKey = (m: "presencial" | "online", plan: string, extras: string[], n: number, comp = 0, compStay = false) =>
  `k:${m === "presencial" ? "p" : "o"}-${plan}~${extras.join(".")}~${n}` + (comp > 0 ? `~${comp}${compStay ? "s" : ""}` : "");
/** Precio de cada acompañante de la promoción. */
export const companionPrice = (stay: boolean) => COMPANION.p + (stay ? COMPANION.stay : 0);
export function clinicItem(key: string, now = Date.now()): Item | null {
  const m = /^k:([po])-([A-Za-z]+)~([a-z.]*)~(\d{1,2})(?:~(\d)(s?))?$/.exec(key);
  if (!m) return null;
  const pres = m[1] === "p";
  const tier = TIERS[pres ? "presencial" : "online"].find(t => t.n === m[2]);
  const n = Number(m[4]);
  const ids = m[3] ? m[3].split(".") : [];
  const extras = EXTRAS.filter(e => ids.includes(e.id));
  const comp = Number(m[5] ?? 0), compStay = m[6] === "s";
  if (!tier || n < 1 || n > 10 || extras.length !== ids.length || (!pres && (extras.length || comp)) || comp > COMPANION.max) return null;
  const each = tier.p + extras.reduce((s, e) => s + e.p, 0);
  const name = (pres ? "Presencial " : "Online ") + tier.n + (extras.length ? " + " + extras.map(e => e.n.toLowerCase()).join(" + ") : "");
  const compTxt = comp ? ` + ${comp} acompañante${comp > 1 ? "s" : ""} oyente${comp > 1 ? "s" : ""}${compStay ? " con estancia" : ""} (promo)` : "";
  return { key, kind: "clinic", title: `${CLINIC.name} (${CLINIC.dates}): ${name}${n > 1 ? ` × ${n} personas` : ""}${compTxt}`, price: each * n + comp * companionPrice(compStay), courses: [], books: [], ok: now < new Date(CLINIC.start).getTime(), back: "/clinicas" };
}

export function itemOf(key: string, now?: number): Item | null {
  if (key.startsWith("k:")) return clinicItem(key, now);
  const [t, id] = key.split(":");
  if (t === "c") {
    const c = COURSES.find(x => x.id === id);
    if (!c) return null;
    return { key, kind: "course", title: `Curso en línea: ${c.title}`, price: nowPrice(c, now) ?? 0, courses: [c.id], books: [], ok: live(c), back: `/academia/${c.id}` };
  }
  if (t === "p" && id === BUNDLE.id) return { key, kind: "bundle", title: `Paquete: ${BUNDLE.title}`, price: nowPrice(BUNDLE, now)!, courses: BUNDLE.courses, books: EBOOKS.map(b => b.id), ok: bundleLive(), back: "/academia" };
  if (t === "e" && id === PACK.id) return { key, kind: "pack", title: `Ebooks: ${PACK.title}`, price: packPrice(now), courses: [], books: EBOOKS.map(b => b.id), ok: EBOOKS.every(ebookReady), back: "/ebooks" };
  if (t === "e") {
    const b = EBOOKS.find(x => x.id === id);
    return b ? { key, kind: "ebook", title: `Ebook: ${b.title}`, price: b.price, courses: [], books: [b.id], ok: ebookReady(b), back: "/ebooks" } : null;
  }
  return null;
}
