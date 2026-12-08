import type { Metadata } from "next";
import Image from "next/image";
import FreeGet from "@/components/FreeGet";
import Peek from "@/components/Peek";
import { LpClose, LpFaq, LpEye, LpPerks, LpTicker, LpAuthor, LpBar, LpFoot, LpProof, LpTop, cover, packInfo, samples, upsell } from "@/components/lp/Lp";
import { FREE } from "@/lib/offers";
import { privacyReady } from "@/lib/privacy";

export const revalidate = 3600;
export const metadata: Metadata = {
  title: "Guía gratis: Los 5 pilares del barefoot",
  description: "Descarga gratis la guía de José Manuel Luna: qué es el barefoot, cómo funciona el casco y qué necesita tu caballo.",
  robots: { index: false, follow: true },
  openGraph: { images: ["/ebooks/portadas/pilares.jpg"] },
};

const FAQ: [string, string][] = [
  ["¿De verdad es gratis?", "Sí. Solo te pedimos tu nombre, WhatsApp y correo una vez, y la guía se descarga al instante. Puedes pedir que borremos tus datos cuando quieras."],
  ["¿En qué formato llega?", "En PDF: la lees en el celular o la imprimes en tamaño carta."],
  ["¿Es para principiantes?", "Sí. Está escrita para dueños y cuidadores de caballos, sin lenguaje técnico innecesario."],
  ["¿Sustituye al veterinario?", "No. Es educativa: te ayuda a observar y conversar mejor con tu veterinario o tu profesional del casco. Ante cualquier duda de salud, consulta."],
];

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
            <LpPerks items={[["bolt", "Descarga inmediata"], ["phone", "Léela en el celular"], ["print", "O imprímela"]]} />
          </div>
          <div className="lp-book"><Image src={cover(g1.id)} alt={`Portada de ${g1.title}`} width={360} height={466} sizes="(max-width:700px) 62vw, 340px" priority /><span>Gratis</span></div>
        </div>
      </section>
      <LpTicker items={["Recorte","Movimiento","Alimentación","Entorno","Seguimiento","Autoevaluación"]} />

      <section className="lp-sec">
        <LpProof />
        <LpEye n="01">El contenido</LpEye>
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
        <LpEye n="02">Por dentro</LpEye>
        <h2>Así se ve <em>la guía</em></h2>
        <div className="lp-gal"><Peek big title={g1.title} pages={samples(g1.id)} /></div>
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

      <section className="lp-sec">
        <LpEye n="03">Preguntas</LpEye>
        <h2>Antes de <em>descargar</em></h2>
        <LpFaq items={FAQ} />
      </section>

      <LpClose img={cover(g1.id)} title={<>Empieza hoy, <em>gratis.</em></>} text={`${g1.pages} páginas para entender el casco de tu caballo y por dónde empezar. Llega al instante.`}>
        <FreeGet id={g1.id} title={g1.title} next={g1.next} {...common} cls="btn btn-lime lp-cta" label="Quiero mi guía gratis" />
      </LpClose>

      <LpFoot />
      <LpBar note="Guía gratis · PDF" img={cover(g1.id)}><FreeGet id={g1.id} title={g1.title} next={g1.next} {...common} cls="btn btn-lime" label="Descargar gratis" /></LpBar>
    </div>
  );
}
