import type { Metadata } from "next";
import { Cta, PageHero, Pill } from "@/components/blocks";
import { Arrow } from "@/components/icons";
import { Hoof } from "@/components/art";
import Download from "@/components/Download";
import Book3D from "@/components/Book3D";
import { Foto } from "@/components/Foto";
import { waLink } from "@/lib/data";

export const metadata: Metadata = { alternates: { canonical: "/ebooks" }, title: "Ebooks y guías", description: "Guías gratuitas de José Manuel Luna: Los 5 pilares del barefoot y Etología y necesidades básicas." };

/* Para activar la descarga directa, copia el PDF a /public/ebooks/ y escribe su nombre en `file`. */
const BOOKS = [
  { cv: "cv1", n: "Guía rápida · Vol. 01", meta: "Guía rápida", title: "Los 5 pilares del barefoot", file: undefined as string | undefined, desc: "Una introducción clara al pie descalzo: qué es, sus beneficios y qué necesita tu caballo para lograrlo.", items: ["Qué es el pie descalzo o barefoot", "Anatomía externa e interna del casco", "Alimentación metabólicamente adecuada", "Expansión, contracción y efectos del herrado"] },
  { cv: "cv2", n: "Guía · Vol. 02", meta: "Guía", title: "Etología y necesidades básicas", file: undefined as string | undefined, desc: "Cómo vive, se mueve y se relaciona el caballo, y qué necesita en su día a día para estar sano y en equilibrio.", items: ["Comportamiento natural del caballo", "Movimiento, manada y entorno", "Forraje, agua y manejo"] },
];

export default function Ebooks() {
  return (
    <>
      <PageHero crumb="Ebooks" title={<>Ebooks <span className="lime">y guías.</span></>}
        lead="Material escrito por José Manuel Luna para que entiendas el casco y las necesidades de tu caballo. Empieza gratis con nuestras guías."
        side={<><Pill dot>Descarga gratuita</Pill><Pill>Formato PDF</Pill></>}
        art={<svg className="art" viewBox="0 0 300 300" aria-hidden="true"><rect x="60" y="40" width="150" height="210" rx="8" fill="none" stroke="#efe9dc" strokeWidth="3" /><rect x="95" y="25" width="150" height="210" rx="8" fill="none" stroke="#efe9dc" strokeWidth="3" transform="rotate(8 170 130)" /></svg>} />

      <section className="sec paper grid-bg">
        <div className="wrap">
          <div className="head rv"><span className="num">01 · Biblioteca</span><h2 className="disp">Gratis para <span style={{ color: "var(--lime-d)" }}>empezar.</span></h2><p>Dos guías para dar tus primeros pasos en el bienestar equino. Descárgalas y compártelas.</p></div>
          <div className="books">
            {BOOKS.map(b => (
              <div className="book-c rv" key={b.title}>
                <Book3D cv={b.cv}>
                  {b.cv === "cv1"
                    ? <svg viewBox="-10 -10 420 460" aria-hidden="true"><Hoof /></svg>
                    : <svg viewBox="0 0 300 300" aria-hidden="true"><circle cx="150" cy="150" r="110" fill="none" stroke="#0b2618" strokeWidth="3" /><circle cx="150" cy="150" r="70" fill="none" stroke="#0b2618" strokeWidth="3" /></svg>}
                  <span className="n">{b.n}</span><h3>{b.title}</h3><span className="au">José Manuel Luna · BieneqMty</span>
                </Book3D>
                <div>
                  <div className="meta"><span>{b.meta}</span><span>PDF</span></div>
                  <h4>{b.title}</h4>
                  <p>{b.desc}</p>
                  <ul>{b.items.map(i => <li key={i}>{i}</li>)}</ul>
                  <div style={{ display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap" }}>
                    <span className="free">Gratis<small>PDF</small></span>
                    <Download title={b.title} file={b.file} />
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="author rv">
            <figure><Foto k="jose/jose-perfil" alt="José Manuel Luna" fill sizes="180px" /></figure>
            <div>
              <span className="mono" style={{ color: "var(--lime-d)" }}>Sobre el autor</span>
              <h3>José Manuel Luna</h3>
              <p>Fundador de BieneqMty y especialista en podología equina y sistema barefoot. Escribe estas guías para que cualquier persona que cuida caballos entienda el casco y sepa cuándo pedir ayuda profesional.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="sec" style={{ background: "var(--g8)" }}>
        <div className="wrap">
          <div className="head rv"><span className="num">02 · Próximamente</span><h2 className="disp">Ebooks <span className="lime">en camino.</span></h2><p>Estamos preparando ebooks más completos. Déjanos tu WhatsApp y te avisamos cuando salgan.</p></div>
          <div className="books">
            <div className="book-c rv">
              <Book3D cv="cv3"><span className="n">Ebook · En preparación</span><h3>Tu próximo ebook Bieneq</h3><span className="au">BieneqMty</span></Book3D>
              <div>
                <div className="meta"><span style={{ borderColor: "rgba(239,233,220,.3)" }}>Próximamente</span></div>
                <h4>Lista de aviso</h4>
                <p style={{ opacity: 0.75 }}>Sé de los primeros en saber cuándo publiquemos nuevos títulos.</p>
                <a className="btn btn-lime" href={waLink("Hola BieneqMty, avísenme cuando salgan nuevos ebooks.")} target="_blank" rel="noopener noreferrer">Avísame por WhatsApp <Arrow /></a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Cta title={<>¿Quieres ir <span className="lime">más profundo?</span></>}
        text="Pasa de la lectura a la práctica con nuestros cursos en línea o una clínica presencial."
        primary={["/academia", "Ver cursos"]} secondary={["/clinicas", "Ver clínicas"]} />
    </>
  );
}
