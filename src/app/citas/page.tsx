import type { Metadata } from "next";
import { PageHero, Pill } from "@/components/blocks";
import Booking from "@/components/Booking";
import { Foto } from "@/components/Foto";

export const metadata: Metadata = { alternates: { canonical: "/citas" }, title: "Citas", description: "Agenda una clínica personalizada en Monterrey o una evaluación por videollamada con José Manuel Luna." };

export default function Citas() {
  return (
    <>
      <PageHero crumb="Citas" title={<>Clínica <span className="lime">a tu medida.</span></>}
        lead="Evaluación presencial en Monterrey o asesoría por videollamada desde cualquier parte del mundo. Elige modalidad, fecha y hora; confirmamos contigo por WhatsApp."
        side={<><Pill dot>Respuesta el mismo día</Pill><Pill>Lunes a sábado</Pill></>} />
      <section className="sec paper grid-bg">
        <div className="wrap"><Booking /></div>
      </section>
      <section className="sec" style={{ background: "var(--g8)" }}>
        <div className="wrap">
          <div className="head rv"><span className="num">Qué incluye</span><h2 className="disp">Cada evaluación, <span className="lime">completa.</span></h2></div>
          <div className="info rv">
            <div><div className="im"><Foto k="campo/recorte-2" alt="Recorte de un casco durante una evaluación presencial" fill sizes="(max-width:860px) 100vw, 33vw" /></div><span className="mono lime">Presencial</span><b>Aplomos y casco</b><span>Análisis de aplomos, recorte correctivo y plan de rehabilitación en Monterrey.</span></div>
            <div><div className="im"><Foto k="jose/jose-camisa" alt="José Manuel Luna" fill sizes="(max-width:860px) 100vw, 33vw" style={{ objectPosition: "50% 25%" }} /></div><span className="mono lime">Videollamada</span><b>Revisión remota</b><span>Revisión de radiografías y videos de movimiento en videollamada HD, desde cualquier lugar.</span></div>
            <div><div className="im"><Foto k="campo/casco-2" alt="Vista solar de un casco sano" fill sizes="(max-width:860px) 100vw, 33vw" /></div><span className="mono lime">Ambas</span><b>Plan claro</b><span>Te decimos qué necesita tu caballo, qué esperar y cuánto tiempo tomará.</span></div>
          </div>
        </div>
      </section>
    </>
  );
}
