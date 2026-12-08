import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Cta, PageHero, Pill } from "@/components/blocks";
import { Arrow } from "@/components/icons";
import FreeGet, { type Upsell } from "@/components/FreeGet";
import { Foto } from "@/components/Foto";
import Peek from "@/components/Peek";
import { money, waLink } from "@/lib/data";
import { BuyItem } from "@/components/aula/Buy";
import { privacyReady } from "@/lib/privacy";
import { BUNDLE, EBOOKS, EBOOK_CREDIT, FREE, PACK, PACK_PROMO, bundleLive, ebookReady, nowPrice, packFull, packPrice, packPromoOn } from "@/lib/offers";
import Countdown from "@/components/Countdown";

/* Se regenera cada hora: así refleja las guías que se publiquen. */
export const revalidate = 3600;

export const metadata: Metadata = { alternates: { canonical: "/ebooks" }, title: "Ebooks y guías", description: "Guías de José Manuel Luna: dos gratuitas para empezar y guías prácticas sobre seguimiento del casco, transición y alimentación." };

const cover = (id: string) => `/ebooks/portadas/${id}.jpg`;
const pages = (id: string) => [1, 2, 3].map(i => `/ebooks/vista/${id}-${i}.jpg`);

const ROUTE: [string, string, string, string][] = [
  ["01", "Guías gratis", "Entiende el casco y lo que necesita tu caballo.", "#gratis"],
  ["02", "Guías prácticas", `Pasos concretos para aplicarlo. ${money(EBOOKS[0].price)} cada una.`, "#guias"],
  ["03", "Cursos en línea", "Aprende a observar con video y ejercicios. Lección 1 gratis.", "/academia"],
  ["04", "Con José", "Videollamada para tu caso o clínica presencial.", "/citas"],
];

const FAQ: [string, string][] = [
  ["¿Las guías gratuitas tienen algún costo?", "No. Solo te pedimos tu nombre, WhatsApp y correo una vez, y la guía se descarga al instante. Puedes pedir que borremos tus datos cuando quieras."],
  ["¿Cómo recibo una guía práctica?", "La pagas con Mercado Pago y se descarga en ese momento. También queda guardada en tu aula para descargarla de nuevo desde tu enlace personal."],
  ["¿Puedo imprimirlas?", "Sí. Están en tamaño carta e incluyen hojas para llenar a mano, como la ficha de seguimiento, el calendario de 12 meses o el registro de alimentación."],
  ["¿Cómo funciona el crédito para los cursos?", `Lo que pagues por una guía se descuenta de tu primer curso en línea, hasta ${money(EBOOK_CREDIT)}. Se aplica solo al pagar, desde el mismo dispositivo o con tu enlace personal.`],
  ["¿Son para principiantes?", "Sí. Están escritas para dueños y cuidadores de caballos, sin lenguaje técnico innecesario y con un glosario al final."],
  ["¿Sustituyen al veterinario?", "No. Son educativas: te ayudan a observar, registrar y conversar mejor con tu veterinario o tu profesional del casco. Ante cualquier duda de salud, consulta."],
];

export default function Ebooks() {
  const upsell: Upsell[] = EBOOKS.map(b => ({ id: b.id, n: b.n.replace("Guía práctica · ", ""), title: b.title, price: money(b.price), cover: cover(b.id), ready: ebookReady(b) }));
  const promo = packPromoOn();
  const pack = { price: money(packPrice()), full: money(packFull()), credit: money(EBOOK_CREDIT), until: promo ? PACK_PROMO.endsText : undefined };
  return (
    <>
      <PageHero crumb="Ebooks" title={<>Ebooks <span className="lime">y guías.</span></>}
        lead="Material escrito por José Manuel Luna para que entiendas el casco y las necesidades de tu caballo. Empieza gratis y sigue con las guías prácticas."
        side={<><Pill dot>2 guías gratis</Pill><Pill>Guías prácticas desde {money(EBOOKS[0].price)}</Pill><Pill>PDF tamaño carta</Pill></>}
        art={<div className="ebk-stack" aria-hidden="true">{["etologia", "pilares", "cuatro-fotos"].map(id => <Image key={id} src={cover(id)} alt="" width={240} height={310} sizes="200px" priority={id === "cuatro-fotos"} />)}</div>} />

      <section className="sec paper grid-bg" id="gratis">
        <div className="wrap">
          <div className="head rv"><span className="num">01 · Empieza gratis</span><h2 className="disp">Gratis para <span style={{ color: "var(--lime-d)" }}>empezar.</span></h2><p>Dos guías completas, con el mismo cuidado que las de pago. Déjanos tu WhatsApp y tu correo, y se descargan al instante.</p></div>
          <div className="ebk-free">
            {FREE.map(b => (
              <article className="ebk rv" key={b.id}>
                <div className="ebk-cv"><Image src={cover(b.id)} alt={`Portada de ${b.title}`} width={360} height={466} sizes="(max-width:860px) 60vw, 240px" /><span className="ebk-tag">Gratis</span></div>
                <div className="ebk-b">
                  <div className="meta"><span>{b.n}</span><span>PDF · {b.pages} páginas</span></div>
                  <h3>{b.title}</h3>
                  <p>{b.desc}</p>
                  <ul>{b.points.map(i => <li key={i}>{i}</li>)}</ul>
                  <Peek title={b.title} pages={pages(b.id)} />
                  <div className="ebk-get">
                    <span className="free">Gratis<small>PDF</small></span>
                    <FreeGet id={b.id} title={b.title} next={b.next} paid={upsell} pack={pack} privacy={privacyReady()} />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="sec ebk-route-s">
        <div className="wrap">
          <div className="head rv"><span className="num">Tu ruta</span><h2 className="disp">De la lectura <span style={{ color: "var(--lime-d)" }}>a la práctica.</span></h2></div>
          <ol className="ebk-route rv">
            {ROUTE.map(([n, t, d, href]) => <li key={n}><a href={href}><span className="mono">{n}</span><b>{t}</b><p>{d}</p></a></li>)}
          </ol>
        </div>
      </section>

      <section className="sec eb-paid" style={{ background: "var(--g8)" }} id="guias">
        <div className="wrap">
          <div className="head rv"><span className="num">02 · Guías prácticas</span><h2 className="disp">Cortas, claras <span className="lime">y al grano.</span></h2><p>Cada guía resuelve una sola cosa, con pasos concretos, hojas para imprimir y alertas claras. Y lo que pagues se descuenta de tu primer curso en línea (hasta {money(EBOOK_CREDIT)}).</p></div>
          <div className="eb-grid">
            {EBOOKS.map(b => (
              <article className="eb rv" key={b.id}>
                <div className="ebk-cv dark"><Image src={cover(b.id)} alt={`Portada de ${b.title}`} width={360} height={466} sizes="(max-width:860px) 60vw, 300px" /></div>
                <div className="eb-b">
                  <div className="meta"><span>{ebookReady(b) ? "Disponible" : "En preparación"}</span><span>PDF · {b.pages} páginas</span></div>
                  <h4>{b.title}</h4>
                  <p>{b.desc}</p>
                  <ul>{b.points.map(i => <li key={i}>{i}</li>)}</ul>
                  <Peek title={b.title} pages={pages(b.id)} />
                  <div className="eb-buy">
                    <b>{money(b.price)}</b>
                    {ebookReady(b)
                      ? <BuyItem k={`e:${b.id}`} label="Comprar guía" wa={`Hola BieneqMty, quiero la guía ${b.title}.`} cls="btn btn-lime" />
                      : <a className="btn btn-line" href={waLink(`Hola BieneqMty, avísenme cuando salga la guía ${b.title}.`)} target="_blank" rel="noopener noreferrer">Avísame cuando salga <Arrow /></a>}
                  </div>
                </div>
              </article>
            ))}
          </div>
          <div className="eb-pack rv">
            <div className="ebk-fan" aria-hidden="true">{EBOOKS.map(b => <Image key={b.id} src={cover(b.id)} alt="" width={120} height={155} sizes="80px" />)}</div>
            <div>
              <span className="mono lime">{promo ? `Promoción hasta el ${PACK_PROMO.endsText}` : "Todo en una compra"}</span>
              <h3>{PACK.title} por {money(packPrice())}</h3>
              <p>{promo ? <>En lugar de {money(packFull())}. Después del {PACK_PROMO.endsText} regresan a su precio normal. </> : null}{bundleLive() ? <>Y si compras el <Link href="/academia#paquete">paquete de cursos ({money(nowPrice(BUNDLE)!)})</Link>, las 3 guías ya vienen incluidas.</> : null}</p>
              {promo && <div className="eb-cd"><span className="mono">La promoción termina en</span><Countdown compact to={PACK_PROMO.ends} what="el fin de la promoción" /></div>}
            </div>
            {EBOOKS.every(ebookReady)
              ? <BuyItem k={`e:${PACK.id}`} label="Quiero las 3 guías" wa="Hola BieneqMty, quiero el paquete de las 3 guías." cls="btn btn-lime" />
              : <a className="btn btn-lime" href={waLink("Hola BieneqMty, avísenme cuando estén listas las 3 guías prácticas.")} target="_blank" rel="noopener noreferrer">Avísame cuando estén listas <Arrow /></a>}
          </div>
        </div>
      </section>

      <section className="sec paper">
        <div className="wrap ebk-end">
          <div>
            <div className="head rv"><span className="num">03 · Preguntas</span><h2 className="disp">Antes de <span style={{ color: "var(--lime-d)" }}>descargar.</span></h2></div>
            <div className="faq rv">{FAQ.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
          </div>
          <div className="author rv">
            <figure><Foto k="jose/jose-perfil" alt="José Manuel Luna" fill sizes="180px" /></figure>
            <div>
              <span className="mono" style={{ color: "var(--lime-d)" }}>Sobre el autor</span>
              <h3>José Manuel Luna</h3>
              <p>Fundador de BieneqMty y especialista en podología equina y sistema barefoot. Escribe estas guías para que cualquier persona que cuida caballos entienda el casco y sepa cuándo pedir ayuda profesional.</p>
            </div>
          </div>
        </div>
      </section>

      <Cta title={<>¿Quieres ir <span className="lime">más profundo?</span></>}
        text="Pasa de la lectura a la práctica con nuestros cursos en línea o una clínica presencial."
        primary={["/academia", "Ver cursos"]} secondary={["/clinicas", "Ver clínicas"]} />
    </>
  );
}
