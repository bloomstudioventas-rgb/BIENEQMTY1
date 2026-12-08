import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Cta } from "@/components/blocks";
import { Arrow } from "@/components/icons";
import { Foto } from "@/components/Foto";
import JsonLd from "@/components/JsonLd";
import Buy, { BuyItem, CreditNote, PriceTag, canPay, waMsg } from "@/components/aula/Buy";
import CourseBar from "@/components/aula/CourseBar";
import PayNotice from "@/components/aula/PayNotice";
import Slides from "@/components/aula/Slides";
import { COURSES, SOCIAL, TESTIMONIALS, courseUrl, money, waLink } from "@/lib/data";
import { courseMinutes, lessonsOf } from "@/lib/lessons";
import { SITE, abs } from "@/lib/site";
import { BUNDLE, bundleFull, bundleLive, nowPrice } from "@/lib/offers";

export const dynamicParams = false;
/* Se regenera cada hora para que el precio de lanzamiento termine solo en su fecha. */
export const revalidate = 3600;
export const generateStaticParams = () => COURSES.map(c => ({ curso: c.id }));
const get = (id: string) => COURSES.find(c => c.id === id);

export async function generateMetadata({ params }: { params: Promise<{ curso: string }> }): Promise<Metadata> {
  const c = get((await params).curso);
  if (!c) return {};
  return { title: `${c.title} · Curso en línea`, description: c.desc, alternates: { canonical: courseUrl(c) }, openGraph: { title: `${c.title} · Bieneq Academy`, description: c.desc, url: courseUrl(c), siteName: SITE.name, locale: "es_MX", type: "website", images: ["/academia/opengraph-image.jpg"] } };
}

const AFTER: [string, string][] = [
  ["Pagas seguro", "Con Mercado Pago: tarjeta de crédito o débito, saldo de Mercado Pago u OXXO, según las opciones que te muestre al pagar."],
  ["Entras a tu aula", "Al aprobarse el pago entras directo al curso. Si pagas en OXXO, entras cuando Mercado Pago acredite el pago."],
  ["Guardas tu enlace", "Te damos un enlace personal para entrar desde tu celular, tablet o computadora."],
  ["Avanzas a tu ritmo", "Ves cada lección cuando quieras, marcas las que terminas y continúas donde te quedaste."],
];

const ic = (d: string) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>;
const INCLUDES: [React.ReactNode, string, string][] = [
  [ic("M3 5h18v11H3zM8 20h8M12 16v4"), "Presentaciones interactivas", "Cada lección explicada con diagramas del casco, paso a paso."],
  [ic("M9 11l3 3 8-8M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9"), "Ejercicios de observación", "Para aplicar lo aprendido con tu propio caballo."],
  [ic("M4 4h16v16H4zM8 8h8M8 12h8M8 16h5"), "Notas y avance", "Tus notas y lecciones terminadas se guardan en tu aula."],
  [ic("M7 2h10v20H7zM11 18h2"), "Desde cualquier dispositivo", "Celular, tablet o computadora, con tu enlace personal."],
  [ic("M23 7l-7 5 7 5zM1 5h15v14H1z"), "Lecciones en video", "José explica cada lección en video. Se agregan a tu aula conforme se publiquen."],
  [ic("M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM12 8v4l3 2"), "Exámenes sobre fotos reales", "Tocas en la foto la parte que se te pide y ves tu resultado al momento."],
  [ic("M6 2h9l5 5v15H6zM14 2v6h6M9 13h8M9 17h8"), "Ficha de seguimiento", "Para imprimir o guardar en PDF y llevar el registro de tu caballo."],
  [ic("M21 12a9 9 0 0 1-13.5 7.8L3 21l1.2-4.5A9 9 0 1 1 21 12z"), "Dudas por WhatsApp", "Pregúntanos desde cualquier lección."],
];

export default async function CoursePage({ params }: { params: Promise<{ curso: string }> }) {
  const c = get((await params).curso);
  if (!c) notFound();
  const soon = c.status !== "Disponible";
  const pay = canPay(c);
  const L = lessonsOf(c.id), mins = courseMinutes(c.id);
  const i = COURSES.indexOf(c);
  const now = nowPrice(c);
  const price = now ? money(now) : "Por anunciar";
  const pack = bundleLive() && BUNDLE.courses.includes(c.id);
  const FAQ: [string, string][] = [
    ["¿Cómo son las lecciones?", "Cada lección tiene una presentación interactiva con fotos reales y diagramas, un examen rápido, puntos clave, un ejercicio de observación y espacio para tus notas. Los videos de José se agregan a tu aula conforme se publiquen, sin costo extra."],
    ["¿Por cuánto tiempo tengo acceso?", "El acceso no vence: entras cuando quieras desde tu enlace personal y ves las lecciones las veces que necesites."],
    ["¿Me sirve si después voy a una clínica?", "Sí. Lo que pagaste por tus cursos en línea se descuenta de tu inscripción a una clínica presencial. Solo avísanos al inscribirte."],
    ["¿Necesito experiencia previa?", `No necesariamente. Este curso es para: ${c.aud.charAt(0).toLowerCase() + c.aud.slice(1)}`],
    ["¿Cómo entro al curso después de pagar?", "Al aprobarse el pago, Mercado Pago te regresa a nuestro sitio y entras directo a tu aula. Ahí mismo te damos tu enlace personal: guárdalo para entrar desde otros dispositivos."],
    ["Pagué en OXXO, ¿cuándo puedo entrar?", "Cuando Mercado Pago acredite tu pago. Vuelve a la página de confirmación que te mostramos al pagar o escríbenos por WhatsApp con tu comprobante y te damos acceso."],
    ["Cambié de celular o perdí mi enlace", "Escríbenos por WhatsApp con el correo con el que pagaste y te mandamos un enlace nuevo."],
    ["¿El curso sustituye la revisión de un profesional?", "No. Los cursos son educativos y no sustituyen la valoración de un veterinario o profesional del casco."],
  ];
  return (
    <>
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "Course", name: c.title, description: c.desc, inLanguage: "es",
        provider: { "@type": "Organization", name: SITE.name, sameAs: SITE.url },
        hasCourseInstance: { "@type": "CourseInstance", courseMode: "online", courseWorkload: c.dur, instructor: { "@type": "Person", name: "José Manuel Luna" } },
        ...(now ? { offers: { "@type": "Offer", price: now, priceCurrency: "MXN", category: "Paid", url: abs(courseUrl(c)) } } : {}),
      }} />

      <section className="phero grid-bg ac-hero">
        <div className="wrap">
          <div>
            <div className="crumb"><Link href="/">Inicio</Link><span>/</span><Link href="/academia">Academia</Link><span>/</span><span>{c.short}</span></div>
            <span className="mono ac-kick">Curso {String(i + 1).padStart(2, "0")} · {c.level}</span>
            <h1 className="disp">{c.title}</h1>
            <p className="lead">{c.desc}</p>
            <div className="ac-meta"><span className={soon ? "soon" : "on"}>{c.status}</span><span>100% en línea</span><span>{c.mods.length} lecciones</span>{mins > 0 && <span>{mins} min de contenido</span>}<span>Con José Manuel Luna</span></div>
            {L.length > 0 && <a className="ac-try" href="#muestra"><span aria-hidden="true">▶</span> Ver la lección 1 gratis</a>}
          </div>
          <aside className="ac-buy" id="inscripcion">
            <span className="mono">Inversión</span>
            <PriceTag x={c} />
            {now && <small>Pago único · acceso sin fecha de vencimiento</small>}
            <PayNotice />
            <Buy c={c} />
            {pay && <CreditNote />}
            <ul className="ac-inc">
              <li>{c.mods.length} lecciones con presentación interactiva</li>
              <li>Ejercicios de observación y notas personales</li>
              <li>Avance guardado, desde cualquier dispositivo</li>
              <li>Exámenes sobre fotos reales y ficha de seguimiento</li>
              <li>Videos de José conforme se publiquen</li>
              <li>Lo que pagas se descuenta de una clínica presencial</li>
            </ul>
            {pack && (
              <div className="ac-pack">
                <span className="mono">Ahorra con el paquete</span>
                <b>Los 2 cursos por {money(nowPrice(BUNDLE)!)}</b>
                <small>En lugar de {money(bundleFull())} por separado. Incluye las guías de pago conforme se publiquen.</small>
                <BuyItem k={`p:${BUNDLE.id}`} label="Quiero el paquete" wa={`Hola BieneqMty, quiero el paquete ${BUNDLE.title}.`} cls="btn btn-line wide" />
              </div>
            )}
            {pay && <p className="ac-secure"><span aria-hidden="true">🔒</span> Pago procesado por Mercado Pago. Nosotros nunca vemos los datos de tu tarjeta.</p>}
            <a className="ac-alt" href={waLink(`Hola BieneqMty, tengo dudas sobre el curso ${c.title}.`)} target="_blank" rel="noopener noreferrer">¿Dudas? Pregúntanos por WhatsApp</a>
            <Link className="ac-alt" href="/aula">¿Ya lo compraste? Entra a tu aula →</Link>
          </aside>
        </div>
      </section>

      {L.length > 0 && (
        <section className="sec ac-demo" id="muestra">
          <div className="wrap">
            <div className="head"><span className="num">Lección gratis</span><h2 className="disp">Pruébalo <span className="lime">antes de comprar.</span></h2><p>Esta es la lección 1 completa, tal como la verás en tu aula. Avanza con las flechas o deslizando con el dedo.</p></div>
            <Slides slides={L[0].slides} course={c.id} n={1} preview end={<a className="sl-b go" href="#inscripcion">{soon ? "Unirme a la lista" : "Quiero el curso completo →"}</a>} />
          </div>
        </section>
      )}

      <section className="sec paper">
        <div className="wrap ac-grid">
          <div>
            <div className="head"><span className="num">01 · Lo que vas a aprender</span><h2 className="disp">Al terminar <span style={{ color: "var(--lime-d)" }}>podrás:</span></h2></div>
            <ul className="ac-out">{c.out.map(o => <li key={o}>{o}</li>)}</ul>
            <p className="ac-aud"><b>Para quién es:</b> {c.aud}</p>
          </div>
          <div>
            <div className="head"><span className="num">02 · Temario</span><h2 className="disp">{c.mods.length} <span style={{ color: "var(--lime-d)" }}>lecciones.</span></h2></div>
            <div className="ac-mods">
              {c.mods.map((m, j) => (
                <details key={m} open={j === 0}>
                  <summary><span className="mono">{String(j + 1).padStart(2, "0")}</span><b>{m}</b>{j === 0 && L[0] ? <em className="free">Gratis</em> : L[j] ? <em>{L[j].min} min</em> : <em>Próximamente</em>}</summary>
                  {L[j] ? <ul>{L[j].keys.map(k => <li key={k}>{k}</li>)}<li className="ex">Ejercicio: {L[j].exercise.t}</li></ul> : <p>El contenido de esta lección se publica pronto.</p>}
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="sec ac-incs">
        <div className="wrap">
          <div className="head"><span className="num">03 · Qué incluye</span><h2 className="disp">Todo en <span className="lime">tu aula.</span></h2></div>
          <div className="ac-incg">{INCLUDES.map(([icon, t, d]) => <div key={t}>{icon}<b>{t}</b><span>{d}</span></div>)}</div>
        </div>
      </section>

      <section className="sec paper">
        <div className="wrap ac-teacher">
          <figure><Foto k="leccion/jose-sonrie" alt="José Manuel Luna sonriendo junto a un caballo" fill sizes="(max-width:900px) 100vw, 40vw" style={{ objectPosition: "50% 30%" }} /></figure>
          <div>
            <span className="num">04 · Tu instructor</span>
            <h2 className="disp">José Manuel <span style={{ color: "var(--lime-d)" }}>Luna.</span></h2>
            <blockquote>“Eleva tus estándares. Trata a los caballos como merecen.”</blockquote>
            <p>Fundador de BieneqMty, dedicado a la podología equina y al sistema barefoot en Monterrey. Enseña en clínicas presenciales y ahora en línea, con el mismo método que usa en campo.</p>
            <a className="proof dark" href={SOCIAL.igUrl} target="_blank" rel="noopener noreferrer">
              <span className="avs" aria-hidden="true">{TESTIMONIALS.map(([n, , , f]) => <span key={n}><Foto k={f} alt="" fill sizes="40px" /></span>)}</span>
              <span><b><em>{SOCIAL.igFollowers}</em> personas siguen su trabajo</b><small>en Instagram · @bieneqmty</small></span>
            </a>
            <div className="row"><Link className="btn btn-ink" href="/nosotros">Conoce su historia <Arrow /></Link><Link className="btn btn-line" href="/casos" style={{ color: "var(--ink)", borderColor: "rgba(11,38,24,.3)" }}>Ver casos reales</Link></div>
          </div>
        </div>
      </section>

      <section className="sec" style={{ background: "var(--g8)" }}>
        <div className="wrap">
          <div className="head"><span className="num">05 · Después de inscribirte</span><h2 className="disp">Así <span className="lime">funciona.</span></h2></div>
          <div className="ac-steps">{AFTER.map(([t, d], j) => <div key={t}><span className="mono lime">Paso {j + 1}</span><b>{t}</b><span>{d}</span></div>)}</div>
        </div>
      </section>

      <section className="sec paper">
        <div className="wrap" style={{ maxWidth: 900 }}>
          <div className="head"><span className="num">06 · Preguntas frecuentes</span><h2 className="disp">Antes de <span style={{ color: "var(--lime-d)" }}>inscribirte.</span></h2></div>
          <div className="faq">{FAQ.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
        </div>
      </section>

      <Cta title={<>Empieza <span className="lime">hoy.</span></>} text={`${c.title}: ${c.mods.length} lecciones en línea, a tu ritmo.`}
        primary={pay ? ["#inscripcion", "Comprar curso"] : [waLink(waMsg(c)), soon ? "Unirme a la lista de espera" : "Inscribirme por WhatsApp"]} secondary={["/academia", "Ver todos los cursos"]} />
      <CourseBar title={c.short} price={price} cta={pay ? "Comprar" : soon ? "Lista de espera" : "Inscribirme"} demo={L.length > 0} />
    </>
  );
}
