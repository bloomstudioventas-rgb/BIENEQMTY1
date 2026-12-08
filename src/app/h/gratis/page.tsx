import type { Metadata } from "next";
import Image from "next/image";
import FreeGet from "@/components/FreeGet";
import Peek from "@/components/Peek";
import { LpTicker, LpAuthor, LpBar, LpFoot, LpProof, LpTop, cover, packInfo, samples, upsell } from "@/components/lp/Lp";
import { FREE } from "@/lib/offers";
import { privacyReady } from "@/lib/privacy";

export const revalidate = 3600;
export const metadata: Metadata = {
  title: "Guía gratis: Los 5 pilares del barefoot",
  description: "Descarga gratis la guía de José Manuel Luna: qué es el barefoot, cómo funciona el casco y qué necesita tu caballo.",
  robots: { index: false, follow: true },
  openGraph: { images: ["/ebooks/portadas/pilares.jpg"] },
};

export default function LpGratis() {
  const [g1, g2] = FREE;
  const common = { paid: upsell(), pack: packInfo(), privacy: privacyReady(), more: "/h/guias" };
  return (
    <div className="lp">
      <section className="lp-hero">
        <LpTop tag="Guía gratuita · PDF" />
        <div className="lp-hero-in">
          <div className="lp-copy">
            <span className="lp-kick">Gratis · {g1.pages} páginas · Descarga inmediata</span>
            <h1>¿Tu caballo podría vivir <em>sin herraduras?</em></h1>
            <p>Descubre los <b>5 pilares del barefoot</b>: qué es, cómo funciona el casco por fuera y por dentro, y qué necesita tu caballo para lograrlo.</p>
            <FreeGet id={g1.id} title={g1.title} next={g1.next} {...common} cls="btn btn-lime lp-cta" label="Quiero mi guía gratis" />
            <small className="lp-micro">Sin costo. Solo te pedimos nombre, WhatsApp y correo.</small>
          </div>
          <div className="lp-book"><Image src={cover(g1.id)} alt={`Portada de ${g1.title}`} width={360} height={466} sizes="(max-width:700px) 62vw, 340px" priority /><span>Gratis</span></div>
        </div>
      </section>
      <LpTicker items={["Recorte","Movimiento","Alimentación","Entorno","Seguimiento","Autoevaluación"]} />

      <section className="lp-sec">
        <LpProof />
        <h2>Lo que vas a <em>aprender</em></h2>
        <ol className="lp-list">
          {[["Qué es (y qué no es) el barefoot", "Por qué no se trata solo de quitar la herradura."],
            ["El casco por fuera y por dentro", "Las partes que vas a observar y las estructuras que no se ven."],
            ["Qué cambia con una herradura", "Cómo trabaja el casco al apoyar: el «segundo corazón» del caballo."],
            ["Los 5 pilares, explicados", "Recorte, movimiento, alimentación, entorno y seguimiento, con un paso para empezar hoy."],
            ["Tu autoevaluación", "Una hoja para ver cómo está tu caballo hoy y por dónde empezar."]].map(([t, d], i) => (
            <li key={t}><i>{String(i + 1).padStart(2, "0")}</i><div><b>{t}</b><p>{d}</p></div></li>
          ))}
        </ol>
        <div className="lp-peek"><Peek title={g1.title} pages={samples(g1.id)} /></div>
        <FreeGet id={g1.id} title={g1.title} next={g1.next} {...common} cls="btn btn-lime lp-cta" label="Descargar gratis" />
      </section>

      <section className="lp-sec lp-alt">
        <LpAuthor text="Fundador de BieneqMty, especialista en podología equina y sistema barefoot. Escribe para que cualquier persona que cuida caballos entienda el casco y sepa cuándo pedir ayuda profesional." />
      </section>

      <section className="lp-sec">
        <div className="lp-bonus">
          <Image src={cover(g2.id)} alt={`Portada de ${g2.title}`} width={180} height={233} sizes="120px" />
          <div>
            <span className="mono">También gratis</span>
            <b>{g2.title}</b>
            <p>{g2.desc}</p>
            <FreeGet id={g2.id} title={g2.title} next={g2.next} {...common} cls="btn btn-ink" label="Descargar también" />
          </div>
        </div>
      </section>

      <LpFoot />
      <LpBar note="Guía gratis · PDF"><FreeGet id={g1.id} title={g1.title} next={g1.next} {...common} cls="btn btn-lime" label="Descargar gratis" /></LpBar>
    </div>
  );
}
