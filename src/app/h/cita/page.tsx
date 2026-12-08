import type { Metadata } from "next";
import Link from "next/link";
import { Foto } from "@/components/Foto";
import { LpTicker, LpBar, LpFoot, LpProof, LpTop } from "@/components/lp/Lp";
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
          </div>
        </div>
      </section>
      <LpTicker items={["Fotos","Videos","Radiografías","Dudas resueltas","Plan claro"]} />

      <section className="lp-sec">
        <LpProof />
        <h2>Cómo <em>funciona</em></h2>
        <ol className="lp-list">{STEPS.map(([t, d], i) => <li key={t}><i>{String(i + 1).padStart(2, "0")}</i><div><b>{t}</b><p>{d}</p></div></li>)}</ol>
        <Link className="btn btn-lime lp-cta" href="/citas#videollamada">Elegir día y hora</Link>
        <p className="lp-free">La asesoría es educativa y no sustituye la valoración presencial de un veterinario. Ante dolor, cojera o una urgencia, llama a tu veterinario.</p>
      </section>

      <LpFoot />
      <LpBar note={`Videollamada · ${money(CALL.price)}`}><Link className="btn btn-lime" href="/citas#videollamada">Agendar</Link></LpBar>
    </div>
  );
}
