import type { Metadata } from "next";
import { Cta, PageHero, Pill } from "@/components/blocks";
import { Arrow } from "@/components/icons";
import { Hoof } from "@/components/art";
import Tiers from "@/components/Tiers";
import { CLINIC } from "@/lib/data";

export const metadata: Metadata = { title: "Clínicas", description: "Clínica Barefoot Integral: dos días de teoría y práctica con caballos reales, presencial en Monterrey o en línea." };

const DAYS = [
  { d: CLINIC.day1, h: "Teoría y biomecánica", s: [["10:00", "Bienvenida y fundamentos", "Introducción al sistema barefoot y anatomía básica."], ["13:00", "Comida", "Espacio para convivir; comida incluida en planes presenciales."], ["14:00", "Taller práctico", "Evaluación de aplomos y primeras prácticas con herramientas."], ["17:00", "Cierre de jornada", "Preguntas y reflexiones del primer día."]] },
  { d: CLINIC.day2, h: "Inmersión técnica", s: [["10:00", "Revisión y ajuste", "Análisis de casos reales y técnica de corte."], ["13:00", "Comida", "Comida en las instalaciones."], ["14:00", "Práctica intensiva", "Cada alumno trabaja bajo supervisión directa."], ["17:00", "Constancias", "Entrega de reconocimientos y convivencia final."]] },
];
const FAQ = [
  ["¿Necesito llevar mis propias herramientas?", "No es necesario. Bieneq te proporciona un kit profesional completo durante la clínica. Si ya tienes las tuyas, tráelas y te asesoramos sobre su mantenimiento y uso correcto."],
  ["¿Qué nivel de experiencia se requiere?", "La metodología está diseñada para aprenderse desde cero. Principiantes y podólogos con experiencia encuentran valor, porque nos enfocamos en fundamentos biológicos que suelen omitirse en la formación tradicional."],
  ["¿Cómo será la transmisión en línea?", "En vivo por Zoom, al mismo tiempo que los bloques de teoría presenciales, con cámara, micrófono y una persona que modera las preguntas. El acceso se comparte al confirmar tu inscripción. La práctica con caballos no se incluye en los planes en línea."],
  ["¿Qué pasa si no puedo conectarme en vivo?", "Esencial no incluye grabaciones. Participativo incluye 7 días de acceso a las grabaciones de teoría y VIP incluye 30 días, contados desde su entrega."],
  ["¿Qué planes incluyen comida y constancia?", "Oyente y Practicante incluyen comida los dos días y constancia. Online VIP incluye constancia digital; Esencial y Participativo no la incluyen. Los planes en línea no incluyen alimentación, hospedaje ni traslado."],
  ["¿Qué debo llevar?", "Ganas de aprender y cuestionar lo tradicional, ropa cómoda para trabajo en campo y, si eres practicante, guantes de protección."],
];
const lineBorder = { borderColor: "rgba(11,38,24,.25)" };
const pastBorder = { borderColor: "rgba(239,233,220,.2)" };

export default function Clinicas() {
  return (
    <>
      <PageHero crumb="Clínicas" title={<>Clínica <span className="lime">Barefoot</span> Integral</>}
        lead="Dos días intensivos que combinan teoría científica con práctica real en pista. Nuestra clínica insignia, diseñada para transformar tu forma de ver el casco."
        side={<>
          <Pill dot>Inscripciones abiertas</Pill><Pill>{CLINIC.dates}</Pill><Pill>Sede {CLINIC.place}</Pill><Pill>Presencial o en línea</Pill>
          <a className="btn btn-lime" href="#planes" style={{ marginTop: 8 }}>Ver planes <Arrow /></a>
        </>} />

      <section className="sec paper grid-bg" id="planes">
        <div className="wrap">
          <div className="head rv">
            <span className="num">01 · Planes</span>
            <h2 className="disp">Elige cómo <span style={{ color: "var(--lime-d)" }}>vivirla.</span></h2>
            <p>En persona, con caballos reales, o desde cualquier lugar con la transmisión en vivo. Todos los planes incluyen la teoría completa con José Manuel Luna.</p>
          </div>
          <Tiers />
        </div>
      </section>

      <section className="sec grid-bg" style={{ background: "var(--g8)" }}>
        <div className="wrap">
          <div className="head rv"><span className="num">02 · Programa</span><h2 className="disp">Dos días, <span className="lime">sin relleno.</span></h2></div>
          <div className="days rv">
            {DAYS.map(day => (
              <div className="day" key={day.d}>
                <span className="mono lime">{day.d}</span><h3>{day.h}</h3>
                {day.s.map(([t, b, s]) => <div className="slot-r" key={t}><time>{t}</time><div><b>{b}</b><span>{s}</span></div></div>)}
              </div>
            ))}
          </div>
          <div className="info rv" style={{ marginTop: 16 }}>
            <div><span className="mono lime">Incluido</span><b>Kit profesional</b><span>Te prestamos herramientas Bieneq durante la clínica. Si traes las tuyas, te asesoramos sobre su uso.</span></div>
            <div><span className="mono lime">Extra opcional</span><b>Traslado · $1,000</b><span>Transporte ida y vuelta desde el aeropuerto de Monterrey.</span></div>
            <div><span className="mono lime">Extra opcional</span><b>Estancia · $1,500</b><span>Hospedaje premium por 2 noches dentro de nuestras instalaciones.</span></div>
          </div>
        </div>
      </section>

      <section className="sec paper">
        <div className="wrap">
          <div className="founder" style={{ alignItems: "center" }}>
            <div className="slot rv" style={{ background: "var(--ink)" }}>
              <svg viewBox="-10 -10 420 460" aria-hidden="true" style={{ padding: "12%" }}><Hoof /></svg>
              <div className="cap mono"><span>Foto · José Manuel Luna</span><span>4:5</span></div>
            </div>
            <div className="rv">
              <span className="mono" style={{ color: "var(--lime-d)" }}>Instructor</span>
              <h2 className="disp" style={{ fontSize: "clamp(48px,6vw,92px)", marginTop: 14 }}>José Manuel <span style={{ color: "var(--lime-d)" }}>Luna</span></h2>
              <p style={{ fontSize: 18, opacity: 0.78, maxWidth: "54ch", margin: "22px 0" }}>Fundador y especialista barefoot. Ha desarrollado una metodología que une la ciencia anatómica con el respeto biológico del caballo.</p>
              <div className="meta" style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                <span className="pill" style={lineBorder}>Certificado IPPELP</span><span className="pill" style={lineBorder}>Especialista en biomecánica</span><span className="pill" style={lineBorder}>100+ casos de éxito</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="sec paper" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="head rv"><span className="num">03 · Dudas</span><h2 className="disp">Preguntas <span style={{ color: "var(--lime-d)" }}>frecuentes.</span></h2></div>
          <div className="faq rv">
            {FAQ.map(([q, a], i) => <details key={q} open={i === 0}><summary>{q}</summary><p>{a}</p></details>)}
          </div>
        </div>
      </section>

      <section className="sec" style={{ background: "var(--g8)", paddingTop: "clamp(60px,7vw,100px)" }}>
        <div className="wrap">
          <div className="head rv"><span className="num">04 · Historial</span><h2 className="disp">Clínicas <span className="lime">anteriores.</span></h2></div>
          <div className="past rv" style={{ marginTop: 0 }}>
            <div style={pastBorder}><span><b>Barefoot Integral</b><small>17 y 18 oct 2026 · Monterrey</small></span><i>Realizada</i></div>
            <div style={pastBorder}><span><b>Barefoot Integral</b><small>15 y 16 ago 2026 · Monterrey</small></span><i>Realizada</i></div>
            <div style={pastBorder}><span><b>Clínica Barefoot 03</b><small>Tampico, Tamps. · 12 h</small></span><i>Agotada</i></div>
            <div style={pastBorder}><span><b>Clínica 01</b><small>Oct 2023 · Monterrey</small></span><i>Agotada</i></div>
          </div>
        </div>
      </section>

      <Cta title={<>¿Prefieres algo <span className="lime">a tu medida?</span></>}
        text="Si no puedes asistir en estas fechas, agenda una clínica personalizada en tu rancho o una evaluación por videollamada."
        primary={["/citas", "Clínica personalizada"]} secondary={["/academia", "Ver cursos en línea"]} />
    </>
  );
}
