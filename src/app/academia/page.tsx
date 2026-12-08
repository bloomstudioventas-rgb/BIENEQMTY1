import type { Metadata } from "next";
import Link from "next/link";
import { Cta, PageHero, Pill } from "@/components/blocks";
import { Arrow } from "@/components/icons";
import { COURSES, courseUrl, money, waLink } from "@/lib/data";
import { courseMinutes, lessonsOf } from "@/lib/lessons";
import { Foto } from "@/components/Foto";
import JsonLd from "@/components/JsonLd";
import { SITE } from "@/lib/site";

export const metadata: Metadata = { alternates: { canonical: "/academia" }, title: "Academia", description: "Bieneq Academy: cursos en línea de anatomía del casco y Barefoot Integral, a tu ritmo." };

export default function Academia() {
  return (
    <>
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "ItemList",
        itemListElement: COURSES.map((c, i) => ({
          "@type": "ListItem", position: i + 1,
          item: { "@type": "Course", name: c.title, description: c.desc, inLanguage: "es", provider: { "@type": "Organization", name: SITE.name, sameAs: SITE.url } },
        })),
      }} />
      <PageHero crumb="Academia" title={<>Bieneq <span className="lime">Academy.</span></>}
        lead="Cursos en línea para entender el casco y acompañar mejor a tu caballo. Aprende a tu ritmo, desde cualquier lugar, con el método de José Manuel Luna."
        side={<><Pill dot>100% en línea</Pill><Pill>A tu ritmo</Pill><Pill>{COURSES.length} programas</Pill><a className="btn btn-lime" href="#cursos" style={{ marginTop: 8 }}>Ver cursos <Arrow /></a><Link className="ac-aula" href="/aula">¿Ya eres alumno? Entra a tu aula →</Link></>} />

      <section className="sec paper grid-bg" id="cursos">
        <div className="wrap">
          <div className="head rv"><span className="num">01 · Programas</span><h2 className="disp">Elige tu <span style={{ color: "var(--lime-d)" }}>ruta.</span></h2><p>Empieza por la anatomía, continúa con Barefoot Integral y, si quieres profundizar, súmate a la lista del programa Pro con mentoría.</p></div>
          <div className="courses">
            {COURSES.map((c, i) => {
              const soon = c.status !== "Disponible";
              const msg = soon ? `Hola BieneqMty, quiero estar en la lista de espera de ${c.title}.` : `Hola BieneqMty, quiero inscribirme al curso en línea ${c.title}.`;
              return (
                <article className="course rv" key={c.id} id={c.id}>
                  <div className="l">
                    <div className="meta"><span className={soon ? "soon" : "on"}>{c.status}</span><span>{c.level}</span><span>{c.dur}</span><span>{c.mods.length} lecciones</span>{courseMinutes(c.id) > 0 && <span>{courseMinutes(c.id)} min</span>}</div>
                    <span className="mono" style={{ opacity: 0.6 }}>Curso {String(i + 1).padStart(2, "0")}</span>
                    <h3><Link href={courseUrl(c)}>{c.short}</Link></h3>
                    <p>{c.desc}</p>
                    <p style={{ fontSize: 15 }}><b>Para quién:</b> {c.aud}</p>
                    <ul className="out">{c.out.map(o => <li key={o}>{o}</li>)}</ul>
                  </div>
                  <div className="r">
                    <h4>Contenido</h4>
                    <ol>{c.mods.map(m => <li key={m}>{m}</li>)}</ol>
                    <div className="price"><span className="mono" style={{ opacity: 0.6 }}>Inversión</span><b>{c.price ? money(c.price) : soon ? "Por anunciar" : "Precio por anunciar"}</b></div>
                    <Link className={"btn " + (soon ? "btn-line" : "btn-lime")} href={courseUrl(c)}>{soon ? "Ver curso" : "Ver curso e inscribirme"} <Arrow /></Link>
                    {lessonsOf(c.id).length > 0 ? <Link className="ac-alt" href={`${courseUrl(c)}#muestra`}>▶ Ver la lección 1 gratis</Link> : <a className="ac-alt" href={waLink(msg)} target="_blank" rel="noopener noreferrer">{soon ? "Unirme a la lista de espera" : "Preguntar por WhatsApp"}</a>}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="sec" style={{ background: "var(--g8)" }}>
        <div className="wrap">
          <div className="head rv"><span className="num">02 · Cómo funciona</span><h2 className="disp">Así <span className="lime">aprendes.</span></h2></div>
          <div className="how rv">
            <div><span className="mono lime">Paso 1</span><b>Inscríbete</b><span>Pagas en línea con Mercado Pago y entras directo a tu aula digital.</span></div>
            <div><span className="mono lime">Paso 2</span><b>Estudia a tu ritmo</b><span>Presentaciones interactivas con diagramas, ejercicios de observación y tus notas. Los videos se agregan conforme se publiquen.</span></div>
            <div><span className="mono lime">Paso 3</span><b>Aplica y consulta</b><span>Registra observaciones de tu caballo y aprende cuándo pedir ayuda profesional.</span></div>
          </div>
          <div className="pair rv">
            <figure><Foto k="clinicas/teoria-4" alt="José Manuel Luna dando una clase con presentación" fill sizes="(max-width:860px) 100vw, 55vw" /></figure>
            <figure><Foto k="leccion/suela-cerca" alt="Vista solar de un casco limpio, como la verás en el curso" fill sizes="(max-width:860px) 100vw, 45vw" /></figure>
          </div>
          <p className="note" style={{ marginTop: 40, color: "rgba(239,233,220,.6)" }}>Los cursos son educativos y no sustituyen la valoración de un veterinario o profesional del casco.</p>
        </div>
      </section>

      <Cta title={<>¿Prefieres aprender <span className="lime">en campo?</span></>}
        text="Nuestras clínicas presenciales combinan teoría y práctica con caballos reales durante dos días."
        primary={["/clinicas", "Ver clínicas"]} secondary={["/ebooks", "Guías gratis"]} />
    </>
  );
}
