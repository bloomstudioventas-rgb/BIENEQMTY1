import type { Metadata } from "next";
import { Cta, PageHero, Pill } from "@/components/blocks";
import CaseCard from "@/components/CaseCard";
import { Foto } from "@/components/Foto";
import { Play } from "@/components/icons";
import { CASES, TESTIMONIALS, waLink } from "@/lib/data";

export const metadata: Metadata = {
  alternates: { canonical: "/casos" },
  title: "Casos reales",
  description: "Antes y después de cascos que acompañamos en BieneqMty, y testimonios en video de alumnos de nuestras clínicas.",
};

export default function Casos() {
  return (
    <>
      <PageHero crumb="Casos reales" title={<>Casos <span className="lime">reales.</span></>}
        lead="Fotos de cascos de caballos que acompañamos y lo que cuentan nuestros alumnos. Desliza cada foto para comparar el antes y el después."
        side={<><Pill dot>{CASES.length} casos documentados</Pill><Pill>{TESTIMONIALS.length} testimonios en video</Pill></>} />

      <section className="sec paper grid-bg">
        <div className="wrap">
          <div className="head rv"><span className="num">01 · Antes y después</span><h2 className="disp">El casco <span style={{ color: "var(--lime-d)" }}>lo demuestra.</span></h2></div>
          <div className="cases" style={{ marginTop: 0 }}>{CASES.map(c => <CaseCard key={c.id} c={c} full />)}</div>
        </div>
      </section>

      <section className="sec paper" id="testimonios" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="head rv"><span className="num">02 · Testimonios</span><h2 className="disp">Lo cuentan quienes <span style={{ color: "var(--lime-d)" }}>lo vivieron.</span></h2><p>Alumnos de nuestras clínicas, en video.</p></div>
          <div className="tst rv">
            {TESTIMONIALS.map(([n, p, v, f]) => (
              <a key={v} href={`https://www.youtube.com/watch?v=${v}`} target="_blank" rel="noopener noreferrer">
                <span className="av"><Foto k={f} alt={`${n} con su constancia de la clínica`} fill sizes="96px" style={{ objectPosition: "50% 22%" }} /><span className="pl"><Play /></span></span><span><b>{n}</b><span>{p}</span></span><span className="yt">Ver en YouTube ↗</span>
              </a>
            ))}
          </div>
          <a className="share-case rv" href={waLink("Hola BieneqMty, mi caballo mejoró con ustedes y quiero compartir mis fotos de antes y después.")} target="_blank" rel="noopener noreferrer">
            <b>¿Tu caballo mejoró con nosotros?</b><span>Mándanos tus fotos de antes y después por WhatsApp y comparte tu caso →</span>
          </a>
        </div>
      </section>

      <Cta title={<>¿Tu caballo es <span className="lime">el siguiente?</span></>}
        text="Agenda una evaluación presencial en Monterrey o por videollamada. Te decimos con claridad qué necesita su casco."
        primary={["/citas", "Agendar evaluación"]} secondary={["/clinicas", "Aprende en una clínica"]} />
    </>
  );
}
