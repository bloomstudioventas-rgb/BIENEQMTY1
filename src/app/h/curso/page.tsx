import type { Metadata } from "next";
import Link from "next/link";
import { BuyItem, waMsg } from "@/components/aula/Buy";
import { Foto } from "@/components/Foto";
import { Play } from "@/components/icons";
import { LpClose, LpFaq, LpEye, LpPerks, LpTrust, LpTicker, LpAuthor, LpBar, LpFoot, LpProof, LpTop } from "@/components/lp/Lp";
import { COURSES, TESTIMONIALS, money } from "@/lib/data";
import { lessonsOf } from "@/lib/lessons";
import { BUNDLE, LAUNCH, bundleLive, launchOn, nowPrice } from "@/lib/offers";

export const revalidate = 3600;
export const metadata: Metadata = {
  title: "Curso en línea: Anatomía del casco",
  description: "Aprende a reconocer las estructuras del casco y a describir lo que observas. Curso en línea de José Manuel Luna, con la lección 1 gratis.",
  robots: { index: false, follow: true },
};

const INCLUDES: [string, string][] = [
  ["Presentaciones interactivas", "Cada lección con diagramas del casco, paso a paso."],
  ["Exámenes sobre fotos reales", "Tocas en la foto la parte que se te pide y ves tu resultado al momento."],
  ["Ejercicios con tu caballo", "Para aplicar lo aprendido desde la primera lección."],
  ["Ficha de seguimiento", "Para imprimir y llevar el registro de tu caballo."],
  ["A tu ritmo, sin caducidad", "Desde el celular, la tablet o la computadora."],
  ["Dudas por WhatsApp", "Pregúntanos desde cualquier lección."],
];

const FAQ: [string, string][] = [
  ["¿Por cuánto tiempo tengo acceso?", "El acceso no vence: entras cuando quieras desde tu enlace personal y ves las lecciones las veces que necesites."],
  ["¿Cómo entro al curso después de pagar?", "Al aprobarse el pago, Mercado Pago te regresa a nuestro sitio y entras directo a tu aula. Ahí mismo te damos tu enlace personal: guárdalo para entrar desde otros dispositivos."],
  ["Pagué en OXXO, ¿cuándo puedo entrar?", "Cuando Mercado Pago acredite tu pago. Vuelve a la página de confirmación que te mostramos al pagar o escríbenos por WhatsApp con tu comprobante y te damos acceso."],
  ["¿Me sirve si después voy a una clínica?", "Sí. Lo que pagaste por tus cursos en línea se descuenta de tu inscripción a una clínica presencial. Solo avísanos al inscribirte."],
  ["¿El curso sustituye la revisión de un profesional?", "No. Los cursos son educativos y no sustituyen la valoración de un veterinario o profesional del casco."],
];

export default function LpCurso() {
  const c = COURSES.find(x => x.id === "anatomia")!;
  const L = lessonsOf(c.id);
  const price = nowPrice(c)!;
  const on = !!c.launch && launchOn();
  const buy = (cls: string, label: string) => <BuyItem k={`c:${c.id}`} label={label} wa={waMsg(c)} cls={cls} />;
  return (
    <div className="lp">
      <section className="lp-hero lp-photo">
        <div className="lp-bg"><Foto k="leccion/jose-escofina" alt="" fill priority sizes="100vw" style={{ objectPosition: "50% 30%" }} /></div>
        <LpTop tag="Curso en línea" />
        <div className="lp-hero-in one">
          <div className="lp-copy">
            <span className="lp-kick">{L.length} lecciones · A tu ritmo · Lección 1 gratis</span>
            <h1>Aprende a <em>leer el casco</em> de tu caballo.</h1>
            <p>Reconoce cada estructura, relaciónala con lo que pasa por dentro y lleva un registro que tu veterinario o tu profesional del casco van a agradecer.</p>
            <div className="lp-price"><b>{money(price)}</b>{on && <s>{money(c.price!)}</s>}<span>{on ? `precio de lanzamiento hasta el ${LAUNCH.endsText}` : "pago único"}</span></div>
            {buy("btn btn-lime lp-cta", "Inscribirme ahora")}
            <Link className="lp-try" href={`/academia/${c.id}#muestra`}><Play /> Ver la lección 1 gratis</Link>
            <LpTrust />
          </div>
        </div>
      </section>
      <LpTicker items={["Observación segura","Estructuras visibles","Estructuras internas","Movimiento","Cuándo consultar","Lección 1 gratis"]} />

      <section className="lp-sec">
        <LpProof />
        <LpEye n="01">Lo que logras</LpEye>
        <h2>Al terminar <em>vas a poder</em></h2>
        <ol className="lp-list">{(c.out ?? []).map((t, i) => <li key={t}><i>{String(i + 1).padStart(2, "0")}</i><div><b>{t}</b></div></li>)}</ol>
      </section>

      <section className="lp-sec lp-dark">
        <LpEye n="02">El curso</LpEye>
        <h2>Qué <em>incluye</em></h2>
        <LpPerks items={[["clock", "A tu ritmo, sin caducidad"], ["phone", "Celular, tablet o compu"], ["chat", "Dudas por WhatsApp"], ["lock", "Pago seguro"]]} />
        <ul className="lp-grid">{INCLUDES.map(([t, d]) => <li key={t}><b>{t}</b><span>{d}</span></li>)}</ul>
        <div className="lp-pack">
          <div><b>{money(price)}</b><span>{on ? `En lugar de ${money(c.price!)}, hasta el ${LAUNCH.endsText}.` : "Pago único con Mercado Pago."}</span></div>
          {buy("btn btn-lime", "Inscribirme")}
        </div>
        {bundleLive() && <p className="lp-note">¿Quieres el programa completo? <Link href="/academia#paquete">Anatomía + Barefoot Integral por {money(nowPrice(BUNDLE)!)}, con las 3 guías prácticas incluidas →</Link></p>}
      </section>

      <section className="lp-sec">
        <LpEye n="03">Testimonios</LpEye>
        <h2>Alumnos de nuestras <em>clínicas</em></h2>
        <p className="lp-sub">Testimonios en video de personas que tomaron una clínica presencial con José.</p>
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
        <LpAuthor text="Fundador de BieneqMty, especialista en podología equina y sistema barefoot. Enseña en clínicas presenciales y en este curso te comparte su forma de observar un casco." />
        <p className="lp-free">El curso es educativo: no sustituye la valoración de un veterinario o de un profesional del casco.</p>
      </section>

      <section className="lp-sec">
        <LpEye n="04">Preguntas</LpEye>
        <h2>Antes de <em>inscribirte</em></h2>
        <LpFaq items={FAQ} />
      </section>

      <LpClose photo="leccion/jose-escofina" title={<>Aprende a <em>leer el casco.</em></>} text={`${L.length} lecciones a tu ritmo por ${money(price)}${on ? `, precio de lanzamiento hasta el ${LAUNCH.endsText}` : ""}.`}>
        {buy("btn btn-lime lp-cta", "Inscribirme ahora")}
        <Link className="lp-try" href={`/academia/${c.id}#muestra`}><Play /> Antes, ver la lección 1 gratis</Link>
      </LpClose>

      <LpFoot />
      <LpBar note={`Anatomía del casco · ${money(price)}`}>{buy("btn btn-lime", "Inscribirme")}</LpBar>
    </div>
  );
}
