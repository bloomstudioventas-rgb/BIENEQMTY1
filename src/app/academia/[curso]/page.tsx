import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Cta } from "@/components/blocks";
import { Arrow, Wa } from "@/components/icons";
import JsonLd from "@/components/JsonLd";
import PayNotice from "@/components/aula/PayNotice";
import { COURSES, courseUrl, money, waLink } from "@/lib/data";
import { SITE, abs } from "@/lib/site";

export const dynamicParams = false;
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

export default async function CoursePage({ params }: { params: Promise<{ curso: string }> }) {
  const c = get((await params).curso);
  if (!c) notFound();
  const soon = c.status !== "Disponible";
  const canPay = !soon && !!c.price && !!process.env.MP_ACCESS_TOKEN;
  const msg = soon ? `Hola BieneqMty, quiero estar en la lista de espera de ${c.title}.` : `Hola BieneqMty, quiero inscribirme al curso en línea ${c.title}.`;
  const i = COURSES.indexOf(c);
  const FAQ: [string, string][] = [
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
        hasCourseInstance: { "@type": "CourseInstance", courseMode: "online", courseWorkload: c.dur },
        ...(c.price ? { offers: { "@type": "Offer", price: c.price, priceCurrency: "MXN", category: "Paid", url: abs(courseUrl(c)) } } : {}),
      }} />
      <section className="phero grid-bg ac-hero">
        <div className="wrap">
          <div>
            <div className="crumb"><Link href="/">Inicio</Link><span>/</span><Link href="/academia">Academia</Link><span>/</span><span>{c.short}</span></div>
            <span className="mono ac-kick">Curso {String(i + 1).padStart(2, "0")} · {c.level}</span>
            <h1 className="disp">{c.title}</h1>
            <p className="lead">{c.desc}</p>
            <div className="ac-meta"><span className={soon ? "soon" : "on"}>{c.status}</span><span>100% en línea</span><span>{c.dur}</span><span>{c.mods.length} lecciones</span></div>
          </div>
          <aside className="ac-buy" id="inscripcion">
            <span className="mono">Inversión</span>
            <b className="ac-price">{c.price ? money(c.price) : "Por anunciar"}</b>
            {c.price && <small>Pago único · acceso a tu aula en línea</small>}
            <PayNotice />
            {canPay ? (
              <form action="/api/academia/checkout" method="post">
                <input type="hidden" name="curso" value={c.id} />
                <button className="btn btn-lime wide" type="submit">Comprar curso <Arrow /></button>
              </form>
            ) : (
              <a className={"btn wide " + (soon ? "btn-line" : "btn-lime")} href={waLink(msg)} target="_blank" rel="noopener noreferrer"><Wa /> {soon ? "Unirme a la lista de espera" : "Inscribirme por WhatsApp"}</a>
            )}
            {canPay && <a className="ac-alt" href={waLink(`Hola BieneqMty, tengo dudas sobre el curso ${c.title}.`)} target="_blank" rel="noopener noreferrer">¿Dudas? Pregúntanos por WhatsApp</a>}
            {canPay && <p className="ac-secure"><span aria-hidden="true">🔒</span> Pago procesado por Mercado Pago. Nosotros nunca vemos los datos de tu tarjeta.</p>}
            <Link className="ac-alt" href="/aula">¿Ya lo compraste? Entra a tu aula →</Link>
          </aside>
        </div>
      </section>

      <section className="sec paper">
        <div className="wrap ac-grid">
          <div>
            <div className="head"><span className="num">01 · Lo que vas a aprender</span><h2 className="disp">Al terminar <span style={{ color: "var(--lime-d)" }}>podrás:</span></h2></div>
            <ul className="ac-out">{c.out.map(o => <li key={o}>{o}</li>)}</ul>
            <p className="ac-aud"><b>Para quién es:</b> {c.aud}</p>
          </div>
          <div>
            <div className="head"><span className="num">02 · Temario</span><h2 className="disp">{c.mods.length} <span style={{ color: "var(--lime-d)" }}>lecciones.</span></h2></div>
            <ol className="ac-mods">{c.mods.map((m, j) => <li key={m}><span className="mono">{String(j + 1).padStart(2, "0")}</span>{m}</li>)}</ol>
          </div>
        </div>
      </section>

      <section className="sec" style={{ background: "var(--g8)" }}>
        <div className="wrap">
          <div className="head"><span className="num">03 · Después de inscribirte</span><h2 className="disp">Así <span className="lime">funciona.</span></h2></div>
          <div className="ac-steps">{AFTER.map(([t, d], j) => <div key={t}><span className="mono lime">Paso {j + 1}</span><b>{t}</b><span>{d}</span></div>)}</div>
        </div>
      </section>

      <section className="sec paper">
        <div className="wrap" style={{ maxWidth: 900 }}>
          <div className="head"><span className="num">04 · Preguntas frecuentes</span><h2 className="disp">Antes de <span style={{ color: "var(--lime-d)" }}>inscribirte.</span></h2></div>
          <div className="faq">{FAQ.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
        </div>
      </section>

      <Cta title={<>Empieza <span className="lime">hoy.</span></>} text={`${c.title}: ${c.mods.length} lecciones en línea, a tu ritmo.`}
        primary={canPay ? ["#inscripcion", "Comprar curso"] : [waLink(msg), soon ? "Unirme a la lista de espera" : "Inscribirme por WhatsApp"]} secondary={["/academia", "Ver todos los cursos"]} />
    </>
  );
}
