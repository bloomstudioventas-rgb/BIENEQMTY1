import type { Metadata } from "next";
import Link from "next/link";
import { Cta, PageHero, Pill } from "@/components/blocks";
import JsonLd from "@/components/JsonLd";
import { Foto } from "@/components/Foto";
import { Arrow } from "@/components/icons";
import { SITE } from "@/lib/site";
import Stats from "@/components/Stats";
import ClinicHistory from "@/components/ClinicHistory";
import { SOCIAL } from "@/lib/data";

export const metadata: Metadata = {
  alternates: { canonical: "/nosotros" },
  title: "Quiénes somos",
  description: "José Manuel Luna y BieneqMty: podología equina y sistema barefoot en Monterrey. Rehabilitamos, enseñamos y equipamos a quienes cuidan caballos.",
};

const PILLARS: [string, string, string, string][] = [
  ["Rehabilitamos", "Evaluación y recorte funcional del casco, en Monterrey o por videollamada, con registro fotográfico de cada visita.", "/citas", "Agendar evaluación"],
  ["Enseñamos", "Clínicas presenciales con caballos reales, cursos en línea y guías para entender el casco.", "/clinicas", "Ver clínicas"],
  ["Equipamos", "Herramientas de precisión y Barefoot Essentials, el mineral para el casco.", "/tienda", "Ir a la tienda"],
];

const PERSON = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "José Manuel Luna",
  jobTitle: "Fundador · Podología equina",
  url: `${SITE.url}/nosotros`,
  image: `${SITE.url}/fotos/jose/jose-perfil.jpg`,
  worksFor: { "@id": `${SITE.url}/#negocio` },
  knowsAbout: ["Podología equina", "Sistema barefoot", "Biomecánica equina"],
  sameAs: [SITE.instagram, SITE.youtube, SITE.facebook],
};

export default function Nosotros() {
  return (
    <>
      <JsonLd data={PERSON} />
      <PageHero crumb="Quiénes somos" title={<>Quiénes <span className="lime">somos.</span></>}
        lead="Impulsando la revolución del bienestar equino en México: devolverle la salud natural a cada casco con ciencia, educación y herramientas de precisión."
        side={<><Pill dot>Monterrey, N.L.</Pill><Pill>{SOCIAL.igFollowers} seguidores en Instagram</Pill><Pill>Podología equina · barefoot</Pill></>} />

      <section className="sec paper">
        <div className="wrap">
          <div className="founder" style={{ alignItems: "center" }}>
            <div className="slot ph rv">
              <Foto k="jose/jose-sombrero" alt="José Manuel Luna junto a un caballo palomino" fill sizes="(max-width:900px) 100vw, 40vw" style={{ objectPosition: "50% 30%" }} />
              <div className="cap mono"><span>José Manuel Luna</span><span>Fundador</span></div>
            </div>
            <div className="rv">
              <span className="mono" style={{ color: "var(--lime-d)" }}>Quién está detrás</span>
              <h2 className="disp" style={{ fontSize: "clamp(48px,6vw,92px)", marginTop: 14 }}>José Manuel <span style={{ color: "var(--lime-d)" }}>Luna</span></h2>
              <p style={{ fontSize: 18, opacity: 0.78, maxWidth: "54ch", margin: "22px 0" }}>Fundador y especialista barefoot. Ha desarrollado una metodología que une la ciencia anatómica con el respeto biológico del caballo.</p>
              <blockquote className="nos-q">“Eleva tus estándares. Trata a los caballos como <span style={{ color: "var(--lime-d)" }}>merecen.</span>”</blockquote>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 22 }}>
                <span className="pill nos-pill">Certificado IPPELP</span><span className="pill nos-pill">Especialista en biomecánica</span><span className="pill nos-pill">100+ casos de éxito</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="sec grid-bg" style={{ background: "var(--g9)" }}>
        <div className="wrap">
          <div className="head rv"><span className="num">En cifras</span><h2 className="disp">Resultados que se <span className="lime">miden.</span></h2></div>
          <Stats />
        </div>
      </section>

      <section className="sec paper grid-bg">
        <div className="wrap">
          <div className="head rv"><span className="num">Historial</span><h2 className="disp">Clínicas <span style={{ color: "var(--lime-d)" }}>realizadas.</span></h2><p>Teoría y práctica con caballos reales, en Monterrey y otras ciudades de México.</p></div>
          <ClinicHistory />
          <div className="rv" style={{ marginTop: 28 }}><Link className="btn btn-ink" href="/clinicas">Próxima clínica <Arrow /></Link></div>
        </div>
      </section>

      <section className="sec paper">
        <div className="wrap">
          <div className="head rv"><span className="num">Lo que hacemos</span><h2 className="disp">Tres formas de <span style={{ color: "var(--lime-d)" }}>ayudarte.</span></h2></div>
          <div className="pillars">
            {PILLARS.map(([t, d, h, l], i) => (
              <Link key={t} href={h} className="pillar rv"><span className="mono">0{i + 1}</span><b>{t}</b><span>{d}</span><em>{l} <Arrow /></em></Link>
            ))}
          </div>
          <div className="recon nos-recon rv">
            <figure><Foto k="sede/reconocimientos-1" alt="Pared con reconocimientos y diplomas" fill sizes="(max-width:860px) 50vw, 33vw" /><figcaption>Reconocimientos</figcaption></figure>
            <figure><Foto k="leccion/jose-escofina" alt="José Manuel Luna pasando la escofina a un casco" fill sizes="(max-width:860px) 50vw, 33vw" /><figcaption>En campo</figcaption></figure>
            <figure><Foto k="sede/aula-1" alt="Aula de la sede en Monterrey" fill sizes="(max-width:860px) 50vw, 33vw" /><figcaption>Sede Monterrey</figcaption></figure>
          </div>
          <div style={{ marginTop: 28 }}><Link className="btn btn-ink" href="/casos">Ver casos reales <Arrow /></Link></div>
        </div>
      </section>

      <Cta title={<>¿Empezamos <span className="lime">con tu caballo?</span></>}
        text="Agenda una evaluación presencial en Monterrey o una asesoría por videollamada."
        primary={["/citas", "Agendar evaluación"]} secondary={["/casos", "Ver casos reales"]} />
    </>
  );
}
