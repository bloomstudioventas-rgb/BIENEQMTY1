import type { Metadata } from "next";
import ClinicHistory from "@/components/ClinicHistory";
import Link from "next/link";
import { Cta } from "@/components/blocks";
import { LpClose, LpPerks, LpProof, LpTicker, LpTrust } from "@/components/lp/Lp";
import { Arrow } from "@/components/icons";
import { Foto } from "@/components/Foto";
import Gallery, { type GalGroup } from "@/components/Gallery";
import Tiers from "@/components/Tiers";
import { CLINIC, EXTRAS, TESTIMONIALS, TIERS, WA, money } from "@/lib/data";
import JsonLd from "@/components/JsonLd";
import Countdown from "@/components/Countdown";
import ClinicBar from "@/components/ClinicBar";
import PlanCompare from "@/components/PlanCompare";
import Planner from "@/components/Planner";
import { privacyReady } from "@/lib/privacy";
import AddToCalendar from "@/components/AddToCalendar";
import { SITE, abs } from "@/lib/site";

export const metadata: Metadata = { alternates: { canonical: "/clinicas" }, title: "Clínicas", description: "Clínica Barefoot Integral: dos días de teoría y práctica con caballos reales, presencial en Monterrey o en línea." };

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
const GALLERY: GalGroup[] = [
  { label: "Práctica", items: [
    { k: "clinicas/practica-4", alt: "Alumnos observan el recorte de un caballo negro" },
    { k: "clinicas/practica-1", alt: "Alumno recortando un casco" },
    { k: "clinicas/practica-3", alt: "Práctica supervisada al aire libre" },
    { k: "clinicas/practica-6", alt: "Alumnos alrededor de un caballo durante la práctica" },
    { k: "clinicas/practica-2", alt: "Práctica bajo techo con dos caballos" },
    { k: "clinicas/practica-5", alt: "Revisión de aplomos en grupo" },
    { k: "clinicas/clinica01-practica-1", alt: "Clínica 01: práctica con un caballo negro" },
    { k: "clinicas/clinica01-practica-2", alt: "Clínica 01: recorte supervisado" },
    { k: "clinicas/clinica01-practica-3", alt: "Clínica 01: alumnos en la práctica" },
    { k: "clinicas/clinica01-practica-4", alt: "Clínica 01: práctica junto a la camioneta" },
    { k: "jose/jose-caballo-3", alt: "José Manuel Luna con un caballo palomino" },
  ] },
  { label: "Teoría", items: [
    { k: "clinicas/teoria-4", alt: "Clase teórica con presentación" },
    { k: "clinicas/teoria-2", alt: "Taller de herramientas en el aula" },
    { k: "clinicas/teoria-3", alt: "Alumnos trabajando en la mesa del aula" },
    { k: "clinicas/teoria-1", alt: "Explicación de anatomía con material de apoyo" },
    { k: "clinicas/clinica01-teoria", alt: "Clínica 01: sesión teórica" },
  ] },
  { label: "La sede", items: [
    { k: "sede/alberca-1", alt: "Alberca de las instalaciones" },
    { k: "sede/terraza", alt: "Terraza techada" },
    { k: "sede/aula-1", alt: "Aula de teoría" },
    { k: "sede/aula-2", alt: "Aula de teoría con reconocimientos" },
    { k: "sede/jardin-1", alt: "Jardín y alberca" },
    { k: "sede/recamara-1", alt: "Recámara para la estancia" },
    { k: "sede/recamara-2", alt: "Recámara con dos camas" },
    { k: "sede/cocina", alt: "Cocina y asador" },
    { k: "sede/terraza-2", alt: "Vista desde la terraza" },
    { k: "sede/alberca-2", alt: "Alberca entre árboles" },
    { k: "sede/jardin-2", alt: "Jardín junto a la alberca" },
    { k: "sede/potrero-1", alt: "Caballos en el potrero" },
    { k: "sede/potrero-2", alt: "Potrero con cerca" },
    { k: "sede/casa-1", alt: "Casa principal y andador" },
    { k: "sede/casa-2", alt: "Casa principal vista desde el jardín" },
    { k: "sede/alberca-3", alt: "Alberca y jardín" },
  ] },
  { label: "Clínicas anteriores", items: [
    { k: "clinicas/oct2026-grupo", alt: "Barefoot Integral, octubre 2026: grupo con José" },
    { k: "clinicas/ago2026-grupo", alt: "Barefoot Integral, agosto 2026: grupo con un caballo blanco" },
    { k: "clinicas/intensiva-herramientas", alt: "Clínica Intensiva: taller de herramientas" },
    { k: "clinicas/clinica01-grupo", alt: "Clínica 01, Monterrey: grupo con sus constancias" },
    { k: "clinicas/tampico-1", alt: "Clínica Tampico: práctica junto al remolque" },
    { k: "clinicas/tampico-2", alt: "Clínica Tampico: grupo con un caballo blanco" },
    { k: "clinicas/tampico-3", alt: "Clínica Tampico: teoría bajo la carpa" },
    { k: "clinicas/tampico-4", alt: "Clínica Tampico: revisión del casco" },
    { k: "clinicas/tampico-5", alt: "Clínica Tampico: práctica en el jardín" },
    { k: "clinicas/visita-tommy-vasquez", alt: "Visita de Tommy Vásquez al rancho" },
  ] },
];
const INFO_IMG = { borderColor: "rgba(239,233,220,.2)" };

const lineBorder = { borderColor: "rgba(11,38,24,.25)" };

export default function Clinicas() {
  return (
    <>
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "Event", name: CLINIC.name, startDate: CLINIC.start, endDate: CLINIC.end,
        eventStatus: "https://schema.org/EventScheduled", eventAttendanceMode: "https://schema.org/MixedEventAttendanceMode",
        description: "Dos días de teoría y práctica con caballos reales sobre el sistema barefoot y el cuidado del casco, con José Manuel Luna.",
        image: abs("/clinicas/opengraph-image.jpg"),
        location: [
          { "@type": "Place", name: "Instalaciones Bieneq", address: { "@type": "PostalAddress", addressLocality: "Monterrey", addressRegion: "Nuevo León", addressCountry: "MX" } },
          { "@type": "VirtualLocation", url: abs("/clinicas") },
        ],
        organizer: { "@type": "Organization", name: SITE.name, url: SITE.url },
        performer: { "@type": "Person", name: "José Manuel Luna" },
        offers: [...TIERS.presencial, ...TIERS.online].map(t => ({ "@type": "Offer", name: t.n, price: t.p, priceCurrency: "MXN", availability: "https://schema.org/InStock", url: `https://wa.me/${WA}` })),
      }} />
      <section className="cl-hero">
        <div className="cl-bg"><Foto k="clinicas/practica-4" alt="" fill priority sizes="100vw" style={{ objectPosition: "50% 40%" }} /></div>
        <div className="wrap">
          <div className="cl-copy">
            <div className="crumb"><Link href="/">Inicio</Link><span>/</span><span>Clínicas</span></div>
            <span className="lp-kick">Inscripciones abiertas · {CLINIC.dates}</span>
            <h1 className="disp">Clínica <span className="lime">Barefoot</span> Integral</h1>
            <p className="lead">Dos días intensivos de teoría científica y práctica real con caballos, con José Manuel Luna. Presencial en {CLINIC.place} o en vivo desde cualquier lugar.</p>
            <div className="cl-ctas">
              <a className="btn btn-lime lp-cta" href="#planes">Ver planes y reservar <Arrow /></a>
            </div>
            <LpPerks items={[["cam", "Presencial o en línea"], ["clock", `${CLINIC.day1} y ${CLINIC.day2.toLowerCase()}`], ["chat", "Reservas por WhatsApp"]]} />
            <LpTrust />
          </div>
          <aside className="cl-card">
            <span className="mono lime">Próxima clínica</span>
            <b className="cl-date">{CLINIC.days}<small>{CLINIC.month}</small></b>
            <span className="cl-place">Sede {CLINIC.place}</span>
            <Countdown compact />
            <dl>
              <div><dt>Presencial</dt><dd>desde {money(Math.min(...TIERS.presencial.map(t => t.p)))}</dd></div>
              <div><dt>En línea</dt><dd>desde {money(Math.min(...TIERS.online.map(t => t.p)))}</dd></div>
            </dl>
            <a className="btn btn-lime" href="#planes">Elegir mi plan <Arrow /></a>
            <AddToCalendar />
          </aside>
        </div>
      </section>
      <LpTicker items={["Biomecánica", "Aplomos", "Herramientas", "Técnica de corte", "Casos reales", "Práctica supervisada", "Constancia"]} />

      <section className="sec paper grid-bg" id="planes">
        <div className="wrap">
          <div className="head rv">
            <span className="num">01 · Planes</span>
            <h2 className="disp">Elige cómo <span style={{ color: "var(--lime-d)" }}>vivirla.</span></h2>
            <p>En persona, con caballos reales, o desde cualquier lugar con la transmisión en vivo. Todos los planes incluyen la teoría completa con José Manuel Luna.</p>
          </div>
          <Tiers />
          <PlanCompare />
          <Planner mp={!!process.env.MP_ACCESS_TOKEN} privacy={privacyReady()} />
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
            <div style={INFO_IMG}><div className="im"><Foto k="tienda/hoofpick-2" alt="Hoofpick Bieneq limpiando un casco" fill sizes="(max-width:860px) 100vw, 33vw" /></div><span className="mono lime">Incluido</span><b>Kit profesional</b><span>Te prestamos herramientas Bieneq durante la clínica. Si traes las tuyas, te asesoramos sobre su uso.</span></div>
            <div><div className="im"><Foto k="sede/casa-1" alt="Llegada a las instalaciones Bieneq" fill sizes="(max-width:860px) 100vw, 33vw" /></div><span className="mono lime">Extra opcional</span><b>Traslado · {money(EXTRAS[0].p)}</b><span>Transporte ida y vuelta desde el aeropuerto de Monterrey.</span></div>
            <div><div className="im"><Foto k="sede/recamara-1" alt="Recámara de la estancia" fill sizes="(max-width:860px) 100vw, 33vw" /></div><span className="mono lime">Extra opcional</span><b>Estancia · {money(EXTRAS[1].p)}</b><span>Hospedaje premium por 2 noches dentro de nuestras instalaciones.</span></div>
          </div>
        </div>
      </section>

      <section className="sec paper">
        <div className="wrap">
          <div className="founder" style={{ alignItems: "center" }}>
            <div className="slot ph rv">
              <Foto k="jose/jose-caballo-2" alt="José Manuel Luna con un caballo palomino" fill sizes="(max-width:900px) 100vw, 40vw" />
              <div className="cap mono"><span>José Manuel Luna</span><span>Instructor</span></div>
            </div>
            <div className="rv">
              <span className="mono" style={{ color: "var(--lime-d)" }}>Instructor</span>
              <h2 className="disp" style={{ fontSize: "clamp(48px,6vw,92px)", marginTop: 14 }}>José Manuel <span style={{ color: "var(--lime-d)" }}>Luna</span></h2>
              <p style={{ fontSize: 18, opacity: 0.78, maxWidth: "54ch", margin: "22px 0" }}>Fundador y especialista barefoot. Ha desarrollado una metodología que une la ciencia anatómica con el respeto biológico del caballo.</p>
              <div className="meta" style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                <span className="pill" style={lineBorder}>Certificado IPPELP</span><span className="pill" style={lineBorder}>Especialista en biomecánica</span><span className="pill" style={lineBorder}>100+ casos de éxito</span>
              </div>
              <div className="recon">
                <figure><Foto k="sede/reconocimientos-1" alt="Pared con reconocimientos y diplomas" fill sizes="(max-width:860px) 50vw, 25vw" /><figcaption>Reconocimientos</figcaption></figure>
                <figure><Foto k="sede/reconocimientos-2" alt="Más reconocimientos enmarcados" fill sizes="(max-width:860px) 50vw, 25vw" /></figure>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="sec paper">
        <div className="wrap">
          <div className="head rv"><span className="num">03 · Alumnos</span><h2 className="disp">Lo cuentan <span style={{ color: "var(--lime-d)" }}>ellos.</span></h2><p>Testimonios en video de personas que tomaron una clínica presencial con José.</p></div>
          <div className="rv"><LpProof /></div>
          <div className="lp-tst rv">
            {TESTIMONIALS.map(([n, p, v, f]) => (
              <a key={v} href={`https://www.youtube.com/watch?v=${v}`} target="_blank" rel="noopener noreferrer">
                <span className="av"><Foto k={f} alt={n} fill sizes="64px" style={{ objectPosition: "50% 22%" }} /></span>
                <span><b>{n}</b><small>{p}</small></span><em>Ver video</em>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="sec grid-bg" style={{ background: "var(--g9)" }} id="galeria">
        <div className="wrap">
          <div className="head rv"><span className="num">04 · Galería</span><h2 className="disp">Así se <span className="lime">vive.</span></h2><p>Fotos reales de nuestras clínicas y de la sede en Monterrey, donde te hospedas si eliges el extra de estancia.</p></div>
          <div className="rv"><Gallery groups={GALLERY} dark /></div>
        </div>
      </section>

      <section className="sec paper">
        <div className="wrap">
          <div className="head rv"><span className="num">05 · Dudas</span><h2 className="disp">Preguntas <span style={{ color: "var(--lime-d)" }}>frecuentes.</span></h2></div>
          <div className="faq rv">
            {FAQ.map(([q, a], i) => <details key={q} open={i === 0}><summary>{q}</summary><p>{a}</p></details>)}
          </div>
        </div>
      </section>

      <section className="sec" style={{ background: "var(--g8)", paddingTop: "clamp(60px,7vw,100px)" }}>
        <div className="wrap">
          <div className="head rv"><span className="num">06 · Historial</span><h2 className="disp">Clínicas <span className="lime">realizadas.</span></h2></div>
          <ClinicHistory dark />
        </div>
      </section>

      <LpClose photo="jose/jose-caballo-2" title={<>Nos vemos <em>en febrero.</em></>} text={`${CLINIC.name}: ${CLINIC.dates}, ${CLINIC.place} Elige tu plan y reserva tu lugar por WhatsApp.`}>
        <a className="btn btn-lime lp-cta" href="#planes">Ver planes y reservar</a>
      </LpClose>

      <Cta title={<>¿Prefieres algo <span className="lime">a tu medida?</span></>}
        text="Si no puedes asistir en estas fechas, agenda una clínica personalizada en tu rancho o una evaluación por videollamada."
        primary={["/citas", "Clínica personalizada"]} secondary={["/academia", "Ver cursos en línea"]} />
      <ClinicBar />
    </>
  );
}
