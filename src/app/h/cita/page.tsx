import type { Metadata } from "next";
import Link from "next/link";
import { Foto } from "@/components/Foto";
import { LpClose, LpFaq, LpEye, LpPerks, LpTrust, LpTicker, LpBar, LpFoot, LpProof, LpTop } from "@/components/lp/Lp";
import { money } from "@/lib/data";
import { CALL } from "@/lib/offers";

export const metadata: Metadata = {
  title: "Videollamada con José Manuel Luna",
  description: "Revisa el caso de tu caballo por videollamada con José Manuel Luna, desde cualquier lugar.",
  robots: { index: false, follow: true },
};

const STEPS: [string, string][] = [
  ["Agenda", "Elige día y hora en el sitio. Confirmamos contigo por WhatsApp."],
  ["Prepara", "Ten a la mano fotos de los cascos, un video al paso y, si tienes, radiografías."],
  ["Conecta", "Revisamos juntos el caso de tu caballo y resolvemos tus dudas."],
  ["Sal con un plan", "Sabes qué observar, qué cambiar y qué consultar con tu veterinario."],
];

const FAQ: [string, string][] = [
  ["¿Cuándo se confirma mi cita?", "Al terminar el formulario se abre WhatsApp con tus datos listos para enviar. Te respondemos para confirmar disponibilidad; no hay ningún cargo hasta entonces."],
  ["¿Qué necesito tener a la mano?", "Fotos de los cascos, un video de tu caballo al paso y, si tienes, radiografías."],
  ["¿Qué pasa si necesito cambiar la fecha?", "Escríbenos por WhatsApp lo antes posible y buscamos otro horario juntos."],
  ["¿Sustituye al veterinario?", "No. La asesoría es educativa y no sustituye la valoración presencial de un veterinario. Ante dolor, cojera o una urgencia, llama a tu veterinario."],
];

export default function LpCita() {
  return (
    <div className="lp">
      <section className="lp-hero lp-photo">
        <div className="lp-bg"><Foto k="jose/jose-camisa" alt="" fill priority sizes="100vw" style={{ objectPosition: "50% 25%" }} /></div>
        <LpTop tag="Asesoría por videollamada" />
        <div className="lp-hero-in one">
          <div className="lp-copy">
            <span className="lp-kick">Desde cualquier lugar · Con José Manuel Luna</span>
            <h1>¿Dudas con el casco de tu caballo? <em>Revisémoslo juntos.</em></h1>
            <p>Una videollamada para revisar sus fotos, videos y radiografías, y salir con un plan claro para trabajar con tu profesional.</p>
            <div className="lp-price"><b>{money(CALL.price)}</b><span>o {money(CALL.student)} si eres alumno de un curso en línea</span></div>
            <Link className="btn btn-lime lp-cta" href="/citas#videollamada">Agendar mi videollamada</Link>
            <LpPerks items={[["cam", "Desde cualquier lugar"], ["clock", "Tú eliges día y hora"], ["chat", "Confirmamos por WhatsApp"]]} />
            <LpTrust />
          </div>
        </div>
      </section>
      <LpTicker items={["Fotos","Videos","Radiografías","Dudas resueltas","Plan claro"]} />

      <section className="lp-sec">
        <LpProof />
        <LpEye n="01">El proceso</LpEye>
        <h2>Cómo <em>funciona</em></h2>
        <ol className="lp-list">{STEPS.map(([t, d], i) => <li key={t}><i>{String(i + 1).padStart(2, "0")}</i><div><b>{t}</b><p>{d}</p></div></li>)}</ol>
        <Link className="btn btn-lime lp-cta" href="/citas#videollamada">Elegir día y hora</Link>
        <p className="lp-free">La asesoría es educativa y no sustituye la valoración presencial de un veterinario. Ante dolor, cojera o una urgencia, llama a tu veterinario.</p>
      </section>

      <section className="lp-sec">
        <LpEye n="02">Preguntas</LpEye>
        <h2>Antes de <em>agendar</em></h2>
        <LpFaq items={FAQ} />
      </section>

      <LpClose photo="jose/jose-camisa" title={<>Revisemos <em>a tu caballo.</em></>} text={`Videollamada con José Manuel Luna: ${money(CALL.price)}, o ${money(CALL.student)} si eres alumno de un curso en línea.`}>
        <Link className="btn btn-lime lp-cta" href="/citas#videollamada">Agendar mi videollamada</Link>
      </LpClose>

      <LpFoot />
      <LpBar note={`Videollamada · ${money(CALL.price)}`}><Link className="btn btn-lime" href="/citas#videollamada">Agendar</Link></LpBar>
    </div>
  );
}
