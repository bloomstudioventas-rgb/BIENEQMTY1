import type { Metadata } from "next";
import { Foto } from "@/components/Foto";
import Countdown from "@/components/Countdown";
import Tiers from "@/components/Tiers";
import Planner from "@/components/Planner";
import { privacyReady } from "@/lib/privacy";
import AddToCalendar from "@/components/AddToCalendar";
import { LpClose, LpEye, LpFaq, LpPerks, LpTrust, LpTicker, LpAuthor, LpBar, LpFoot, LpProof, LpTop } from "@/components/lp/Lp";
import { CLINIC, TIERS, TESTIMONIALS, money, waLink } from "@/lib/data";
import type { FotoKey } from "@/lib/photos";

export const metadata: Metadata = {
  title: `${CLINIC.name} · ${CLINIC.dates}`,
  description: `Dos días de teoría y práctica con caballos reales con José Manuel Luna. ${CLINIC.dates}, ${CLINIC.place}, presencial o en línea.`,
  robots: { index: false, follow: true },
  openGraph: { images: ["/clinicas/opengraph-image.jpg"] },
};

const DAYS: [string, string, [string, string][]][] = [
  [CLINIC.day1, "Teoría y biomecánica", [["10:00", "Bienvenida y fundamentos"], ["13:00", "Comida"], ["14:00", "Taller práctico: aplomos y herramientas"], ["17:00", "Preguntas y cierre del día"]]],
  [CLINIC.day2, "Inmersión técnica", [["10:00", "Casos reales y técnica de corte"], ["13:00", "Comida"], ["14:00", "Práctica intensiva supervisada"], ["17:00", "Constancias y convivencia"]]],
];

const PHOTOS: [FotoKey, string][] = [
  ["clinicas/practica-4", "Alumnos observan el recorte de un caballo"],
  ["clinicas/practica-1", "Alumno recortando un casco"],
  ["clinicas/teoria-4", "Clase teórica con presentación"],
  ["clinicas/practica-6", "Práctica alrededor de un caballo"],
  ["clinicas/ago2026-grupo", "Grupo de la clínica de agosto 2026"],
  ["clinicas/intensiva-herramientas", "Taller de herramientas"],
  ["clinicas/oct2026-grupo", "Grupo de la clínica de octubre 2026"],
  ["sede/alberca-1", "La sede en Monterrey"],
];

const FAQ: [string, string][] = [
  ["¿Qué nivel de experiencia se requiere?", "La metodología está diseñada para aprenderse desde cero. Principiantes y podólogos con experiencia encuentran valor, porque nos enfocamos en fundamentos biológicos que suelen omitirse en la formación tradicional."],
  ["¿Necesito llevar mis propias herramientas?", "No es necesario. Bieneq te proporciona un kit profesional completo durante la clínica. Si ya tienes las tuyas, tráelas y te asesoramos sobre su mantenimiento y uso correcto."],
  ["¿Cómo será la transmisión en línea?", "En vivo por Zoom, al mismo tiempo que los bloques de teoría presenciales, con cámara, micrófono y una persona que modera las preguntas. El acceso se comparte al confirmar tu inscripción. La práctica con caballos no se incluye en los planes en línea."],
  ["¿Qué planes incluyen comida y constancia?", "Oyente y Practicante incluyen comida los dos días y constancia. Online VIP incluye constancia digital; Esencial y Participativo no la incluyen. Los planes en línea no incluyen alimentación, hospedaje ni traslado."],
  ["¿Qué debo llevar?", "Ganas de aprender y cuestionar lo tradicional, ropa cómoda para trabajo en campo y, si eres practicante, guantes de protección."],
];

export default function LpClinica() {
  const from = Math.min(...TIERS.online.map(t => t.p));
  const pres = Math.min(...TIERS.presencial.map(t => t.p));
  const wa = waLink(`Hola BieneqMty, tengo una duda sobre la ${CLINIC.name} (${CLINIC.dates}).`);
  return (
    <div className="lp">
      <section className="lp-hero lp-photo">
        <div className="lp-bg"><Foto k="clinicas/practica-4" alt="" fill priority sizes="100vw" style={{ objectPosition: "50% 40%" }} /></div>
        <LpTop tag="Clínica presencial y en línea" />
        <div className="lp-hero-in one">
          <div className="lp-copy">
            <span className="lp-kick">{CLINIC.dates} · {CLINIC.place}</span>
            <h1>Dos días con <em>caballos reales.</em></h1>
            <p>Teoría y práctica en pista con José Manuel Luna: evalúa aplomos, usa las herramientas y recorta bajo supervisión. Si estás lejos, síguela en vivo.</p>
            <div className="lp-cd"><span className="mono">Empieza en</span><Countdown compact /></div>
            <div className="lp-price"><b>{money(pres)}</b><span>presencial · en línea desde {money(from)}</span></div>
            <a className="btn btn-lime lp-cta" href="#planes">Ver planes y reservar</a>
            <LpPerks items={[["cam", "Presencial o en línea"], ["chat", "Reservas por WhatsApp"], ["clock", "Sábado y domingo"]]} />
            <LpTrust />
          </div>
        </div>
      </section>
      <LpTicker items={["Biomecánica", "Aplomos", "Herramientas", "Técnica de corte", "Casos reales", "Práctica supervisada"]} />

      <section className="lp-sec">
        <LpProof />
        <LpEye n="01">El programa</LpEye>
        <h2>Dos días, <em>sin relleno</em></h2>
        <div className="lp-days">
          {DAYS.map(([d, h, s]) => (
            <article key={d}>
              <span className="mono">{d} de febrero</span>
              <b>{h}</b>
              <ol>{s.map(([t, x]) => <li key={t}><time>{t}</time>{x}</li>)}</ol>
            </article>
          ))}
        </div>
      </section>

      <section className="lp-sec lp-dark">
        <LpEye n="02">Así se vive</LpEye>
        <h2>Fotos de <em>clínicas reales</em></h2>
        <div className="lp-strip">
          {PHOTOS.map(([k, alt]) => <figure key={k}><Foto k={k} alt={alt} fill sizes="(max-width:700px) 78vw, 380px" /><figcaption>{alt}</figcaption></figure>)}
        </div>
      </section>

      <section className="lp-sec" id="planes">
        <LpEye n="03">Planes</LpEye>
        <h2>Elige cómo <em>vivirla</em></h2>
        <p className="lp-sub">En persona con caballos reales o desde cualquier lugar con la transmisión en vivo. Todos incluyen la teoría con José.</p>
        <div className="lp-tiers"><Tiers /><Planner mp={!!process.env.MP_ACCESS_TOKEN} privacy={privacyReady()} /></div>
      </section>

      <section className="lp-sec">
        <LpEye n="04">Testimonios</LpEye>
        <h2>Alumnos de <em>clínicas anteriores</em></h2>
        <div className="lp-tst">
          {TESTIMONIALS.map(([n, p, v, f]) => (
            <a key={v} href={`https://www.youtube.com/watch?v=${v}`} target="_blank" rel="noopener noreferrer">
              <span className="av"><Foto k={f} alt={n} fill sizes="64px" style={{ objectPosition: "50% 22%" }} /></span>
              <span><b>{n}</b><small>{p}</small></span><em>Ver video</em>
            </a>
          ))}
        </div>
      </section>

      <section className="lp-sec lp-alt">
        <LpAuthor text="Fundador de BieneqMty, especialista en podología equina y sistema barefoot. Ha impartido más de 10 clínicas presenciales en México y Latinoamérica." />
      </section>

      <section className="lp-sec">
        <LpEye n="05">Preguntas</LpEye>
        <h2>Antes de <em>reservar</em></h2>
        <LpFaq items={FAQ} />
      </section>

      <LpClose photo="jose/jose-caballo-2" title={<>Nos vemos <em>en febrero.</em></>} text={`${CLINIC.name}: ${CLINIC.dates}, ${CLINIC.place} Presencial desde ${money(pres)} o en línea desde ${money(from)}.`}>
        <a className="btn btn-lime lp-cta" href="#inscripcion">Reservar mi lugar</a>
        <a className="lp-try" href={wa} target="_blank" rel="noopener noreferrer">Tengo una duda, escribir por WhatsApp</a>
        <div className="lp-cal"><AddToCalendar /></div>
      </LpClose>

      <LpFoot />
      <LpBar note={`Clínica · ${CLINIC.short}`}><a className="btn btn-lime" href="#planes">Reservar</a></LpBar>
    </div>
  );
}
