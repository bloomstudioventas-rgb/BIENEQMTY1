import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Peek from "@/components/Peek";
import { BuyItem } from "@/components/aula/Buy";
import { LpClose, LpFaq, LpEye, LpPerks, LpTicker, LpAuthor, LpBar, LpFoot, LpProof, LpTop, cover, samples } from "@/components/lp/Lp";
import { money, waLink } from "@/lib/data";
import { EBOOKS, EBOOK_CREDIT, PACK, PACK_PROMO, ebookReady, packFull, packPrice, packPromoOn } from "@/lib/offers";
import Countdown from "@/components/Countdown";

export const revalidate = 3600;
export const metadata: Metadata = {
  title: "Las 3 guías prácticas del casco",
  description: "Seguimiento con 4 fotos, transición de herrado a descalzo y alimentación para el casco. Las 3 guías de José Manuel Luna en PDF.",
  robots: { index: false, follow: true },
  openGraph: { images: ["/ebooks/portadas/cuatro-fotos.jpg"] },
};

const SOLVES: Record<string, string> = {
  "cuatro-fotos": "no sabes si tu caballo está mejorando.",
  transicion: "le quitaste las herraduras (o lo estás pensando) y no sabes qué esperar.",
  alimentacion: "no sabes si lo que come le está ayudando a su casco.",
};

const FAQ: [string, string][] = [
  ["¿Cómo recibo las guías?", "Las pagas con Mercado Pago y se descargan en ese momento. También quedan guardadas en tu aula para descargarlas de nuevo desde tu enlace personal."],
  ["¿Puedo imprimirlas?", "Sí. Están en tamaño carta e incluyen hojas para llenar a mano, como la ficha de seguimiento, el calendario de 12 meses o el registro de alimentación."],
  ["¿Cómo funciona el crédito para los cursos?", `Lo que pagues por las guías se descuenta de tu primer curso en línea, hasta ${money(EBOOK_CREDIT)}. Se aplica solo al pagar, desde el mismo dispositivo o con tu enlace personal.`],
  ["¿Son para principiantes?", "Sí. Están escritas para dueños y cuidadores de caballos, sin lenguaje técnico innecesario y con un glosario al final."],
  ["¿Sustituyen al veterinario?", "No. Son educativas: te ayudan a observar, registrar y conversar mejor con tu veterinario o tu profesional del casco. Ante cualquier duda de salud, consulta."],
];

export default function LpGuias() {
  const ready = EBOOKS.every(ebookReady);
  const pagesTotal = EBOOKS.reduce((s, b) => s + b.pages, 0);
  const promo = packPromoOn(), price = packPrice(), full = packFull();
  const packBtn = (cls: string, label: string) => ready
    ? <BuyItem k={`e:${PACK.id}`} label={label} wa="Hola BieneqMty, quiero el paquete de las 3 guías." cls={cls} />
    : <a className={cls} href={waLink("Hola BieneqMty, quiero el paquete de las 3 guías prácticas.")} target="_blank" rel="noopener noreferrer">{label}</a>;
  return (
    <div className="lp">
      <section className="lp-hero">
        <LpTop tag="Guías prácticas · PDF" />
        <div className="lp-hero-in">
          <div className="lp-copy">
            <span className="lp-kick">3 guías · {pagesTotal} páginas · Para imprimir</span>
            <h1>Cuida el casco de tu caballo <em>con un plan.</em></h1>
            <p>Pasos concretos, hojas para llenar y alertas claras: cómo registrar su avance, cómo acompañar la transición y cómo alimentarlo para un casco sano.</p>
            {promo && <div className="lp-cd"><span className="mono">Precio especial · termina en</span><Countdown compact to={PACK_PROMO.ends} what="el fin de la promoción" /></div>}
            <div className="lp-price"><b>{money(price)}</b>{promo && <s>{money(full)}</s>}<span>{promo ? `las 3 guías · solo hasta el ${PACK_PROMO.endsText}` : "las 3 guías"}</span></div>
            {packBtn("btn btn-lime lp-cta", "Quiero las 3 guías")}
            <LpPerks items={[["lock", "Pago seguro con Mercado Pago"], ["bolt", "Descarga inmediata"], ["print", "Para imprimir"], ["phone", "Se quedan en tu aula"]]} />
          </div>
          <div className="lp-fan" aria-hidden="true">{EBOOKS.map(b => <Image key={b.id} src={cover(b.id)} alt="" width={300} height={388} sizes="(max-width:700px) 40vw, 220px" priority />)}</div>
        </div>
      </section>
      <LpTicker items={["Las 4 fotos","Transición mes a mes","Alimentación y minerales","Fichas para imprimir","Alertas claras"]} />

      <section className="lp-sec">
        <LpProof />
        <LpEye n="01">Las guías</LpEye>
        <h2>Una guía para <em>cada problema</em></h2>
        <div className="lp-books">
          {EBOOKS.map(b => (
            <article key={b.id} className="lp-bk">
              <Image src={cover(b.id)} alt={`Portada de ${b.title}`} width={240} height={310} sizes="110px" />
              <div>
                <p className="lp-for"><span>Para ti si</span> {SOLVES[b.id]}</p>
                <b>{b.title}</b>
                <ul>{b.points.map(p => <li key={p}>{p}</li>)}</ul>
                <Peek title={b.title} pages={samples(b.id)} />
                <div className="lp-bk-buy"><span>{money(b.price)} sola</span>{ebookReady(b) && <BuyItem k={`e:${b.id}`} label="Comprar solo esta" wa={`Hola BieneqMty, quiero la guía ${b.title}.`} cls="lp-link" />}</div>
              </div>
            </article>
          ))}
        </div>
        <LpEye n="02">Por dentro</LpEye>
        <h2>Hojas que <em>sí vas a usar</em></h2>
        <div className="lp-gal"><Peek big title="Las 3 guías" pages={EBOOKS.flatMap(b => samples(b.id))} /></div>
      </section>

      <section className="lp-sec lp-dark">
        <LpEye n="03">El paquete</LpEye>
        <h2>Más fácil que <em>adivinar</em></h2>
        <ul className="lp-checks">
          <li>Tamaño carta, con fichas, calendario y registros para llenar a mano.</li>
          <li>Escritas para dueños y cuidadores, con glosario al final.</li>
          <li>Se quedan en tu aula: las descargas cuando quieras.</li>
          <li>Lo que pagues se descuenta de tu primer curso en línea (hasta {money(EBOOK_CREDIT)}).</li>
        </ul>
        <div className="lp-pack">
          <div><b>Las 3 por {money(price)}</b><span>{promo ? `Ahorras ${money(full - price)} hasta el ${PACK_PROMO.endsText}. Después regresan a ${money(full)}.` : "Todo el plan en una sola compra."}</span></div>
          {packBtn("btn btn-lime", "Comprar las 3")}
        </div>
      </section>

      <section className="lp-sec lp-alt">
        <LpAuthor text="Fundador de BieneqMty, especialista en podología equina y sistema barefoot. Las guías son educativas: te ayudan a observar, registrar y conversar mejor con tu veterinario o profesional del casco." />
        <p className="lp-free">¿Primero quieres probar? <Link href="/h/gratis">Descarga gratis «Los 5 pilares del barefoot» →</Link></p>
      </section>

      <section className="lp-sec">
        <LpEye n="04">Preguntas</LpEye>
        <h2>Antes de <em>comprar</em></h2>
        <LpFaq items={FAQ} />
      </section>

      <LpClose img={cover("transicion")} title={<>Las 3 guías, <em>un solo plan.</em></>} text={`${pagesTotal} páginas en PDF por ${money(price)}${promo ? ` en lugar de ${money(full)}, solo hasta el ${PACK_PROMO.endsText}` : ""}. Se descargan al pagar y se quedan en tu aula.`}>
        {packBtn("btn btn-lime lp-cta", "Quiero las 3 guías")}
      </LpClose>

      <LpFoot />
      <LpBar note={`3 guías · ${money(price)}`} img={cover("transicion")}>{packBtn("btn btn-lime", "Comprar")}</LpBar>
    </div>
  );
}
