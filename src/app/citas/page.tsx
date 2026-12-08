import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, Pill } from "@/components/blocks";
import Booking from "@/components/Booking";
import Expectations from "@/components/Expectations";
import { Foto } from "@/components/Foto";

export const metadata: Metadata = { alternates: { canonical: "/citas" }, title: "Citas", description: "Agenda una clínica personalizada en Monterrey o una evaluación por videollamada con José Manuel Luna." };

const FAQ: [string, string][] = [
  ["¿Cuál modalidad me conviene?", "Si estás en Monterrey o puedes traer a tu caballo, la presencial permite revisar aplomos y hacer el recorte en el momento. Si estás lejos o quieres una segunda opinión, la videollamada funciona muy bien con buenos videos y fotos."],
  ["¿Cuánto cuesta?", "La videollamada cuesta $1,500 MXN, o $1,200 MXN si eres alumno de un curso en línea de Bieneq Academy. La clínica presencial se cotiza según el caso, y te damos el precio al confirmar por WhatsApp."],
  ["¿Cuándo se confirma mi cita?", "Al terminar el formulario se abre WhatsApp con tus datos listos para enviar. Te respondemos para confirmar disponibilidad; no hay ningún cargo hasta entonces."],
  ["¿Qué pasa si necesito cambiar la fecha?", "Escríbenos por WhatsApp lo antes posible y buscamos otro horario juntos."],
  ["¿Cuánto tarda en verse el resultado?", "Los primeros cambios empiezan a notarse alrededor de los 3 meses. El resultado real toma aproximadamente de 9 meses a 2 años, según cada caballo, y requiere constancia del dueño."],
  ["¿La evaluación sustituye al veterinario?", "No. Trabajamos el casco y te decimos qué observamos; si vemos algo que requiere atención veterinaria, te lo diremos con claridad."],
];

export default function Citas() {
  return (
    <>
      <PageHero crumb="Citas" title={<>Clínica <span className="lime">a tu medida.</span></>}
        lead="Evaluación presencial en Monterrey o asesoría por videollamada desde cualquier parte del mundo. Elige modalidad, fecha y hora; confirmamos contigo por WhatsApp."
        side={<><Pill dot>Respuesta el mismo día</Pill><Pill>Lunes a sábado</Pill><Link className="pill" href="/test">¿No sabes cuál elegir? Haz el test →</Link></>} />
      <section className="sec paper grid-bg">
        <div className="wrap"><Booking /></div>
      </section>
      <section className="sec" style={{ background: "var(--g8)" }}>
        <div className="wrap">
          <div className="head rv"><span className="num">Qué incluye</span><h2 className="disp">Cada evaluación, <span className="lime">completa.</span></h2></div>
          <div className="info rv">
            <div><div className="im"><Foto k="galeria/recorte-tenaza" alt="Recorte de un casco durante una evaluación presencial" fill sizes="(max-width:860px) 100vw, 33vw" /></div><span className="mono lime">Presencial</span><b>Aplomos y casco</b><span>Análisis de aplomos, recorte correctivo y plan de rehabilitación en Monterrey.</span></div>
            <div><div className="im"><Foto k="jose/jose-camisa" alt="José Manuel Luna" fill sizes="(max-width:860px) 100vw, 33vw" style={{ objectPosition: "50% 25%" }} /></div><span className="mono lime">Videollamada</span><b>Revisión remota</b><span>Revisión de radiografías y videos de movimiento en videollamada HD, desde cualquier lugar.</span></div>
            <div><div className="im"><Foto k="leccion/suela-cerca" alt="Vista solar de un casco limpio" fill sizes="(max-width:860px) 100vw, 33vw" /></div><span className="mono lime">Ambas</span><b>Plan claro</b><span>Te decimos qué necesita tu caballo, qué esperar y cuánto tiempo tomará.</span></div>
          </div>
        </div>
      </section>
      <section className="sec grid-bg" style={{ background: "var(--g9)" }}>
        <div className="wrap">
          <div className="head rv"><span className="num">Antes de empezar</span><h2 className="disp">Expectativas <span className="lime">reales.</span></h2><p>Lo que puedes esperar, en cuánto tiempo y qué necesita poner cada quien.</p></div>
          <Expectations />
        </div>
      </section>
      <section className="sec paper">
        <div className="wrap faq-wrap">
          <div className="head rv"><span className="num">Preguntas</span><h2 className="disp">Antes de <span style={{ color: "var(--lime-d)" }}>agendar.</span></h2></div>
          <div className="faq rv">
            {FAQ.map(([q, a], i) => <details key={q} open={i === 0}><summary>{q}</summary><p>{a}</p></details>)}
          </div>
        </div>
      </section>
    </>
  );
}
