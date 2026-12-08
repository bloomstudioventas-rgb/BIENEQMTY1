import type { Metadata } from "next";
import Link from "next/link";
import { Foto } from "@/components/Foto";
import { Cta, Pill } from "@/components/blocks";
import AddBtn from "@/components/be/AddBtn";
import ProductBar from "@/components/shop/ProductBar";
import Calc from "@/components/be/Calc";
import { Wa } from "@/components/icons";
import JsonLd from "@/components/JsonLd";
import { MAYOREO_MIN, BE, BE_PRICE, PRODUCTS, bePerDay, money, waLink } from "@/lib/data";
import { SITE, abs } from "@/lib/site";

const P = PRODUCTS.find(p => p.id === "barefoot-essentials")!;
const lo = bePerDay(BE.doseMin).toFixed(2), hi = bePerDay(BE.doseMax).toFixed(2), cap = Math.ceil(bePerDay(BE.doseMax));
const TITLE = "Barefoot Essentials · Mineral para el sistema barefoot";
const DESC = `Suplemento mineral Bieneq para el casco del caballo: biotina, zinc, calcio, fósforo y aminoácidos esenciales. Costal de 10 kg a ${money(BE_PRICE)}, desde $${lo} al día por caballo adulto.`;

export const metadata: Metadata = {
  title: TITLE, description: DESC, alternates: { canonical: P.page },
  openGraph: { title: TITLE, description: DESC, url: P.page, siteName: SITE.name, locale: "es_MX", type: "website" },
};

const WHY = [
  ["Crecimiento saludable del casco", "Biotina, zinc y aminoácidos esenciales: los nutrientes que participan en la formación de un estuche córneo firme."],
  ["Soporte estructural", "Calcio y fósforo en proporción para acompañar el trabajo diario de un caballo que pisa descalzo."],
  ["Nutrición optimizada", "Un complemento sencillo de dosificar: se mezcla con su ración diaria, sin cambiar toda su alimentación."],
  ["Fórmula natural", "Ingredientes de alta calidad, pensados para el método barefoot que enseñamos y practicamos en Bieneq."],
];
const WHO: [string, string, string][] = [
  ["Caballerizas y ranchos", "Abastece a todo tu hato con un solo pedido y precio por volumen.", "Hola BieneqMty, tengo una caballeriza y quiero precio de mayoreo de Barefoot Essentials."],
  ["Herradores y podólogos", "Recomiéndalo a tus clientes y acompaña la transición barefoot con nutrición.", "Hola BieneqMty, soy herrador/podólogo y me interesa Barefoot Essentials para mis clientes."],
  ["Tiendas y distribuidores", "Vende Barefoot Essentials en tu zona. Cuéntanos de tu negocio.", "Hola BieneqMty, me interesa distribuir Barefoot Essentials en mi zona."],
];
const FAQ: [string, string][] = [
  ["¿Cuánto le doy a mi caballo?", "Potros: de 300 a 350 g diarios. Caballos adultos: de 450 a 500 g diarios. La cantidad exacta depende del peso de cada caballo. Mézclalo con su ración y ofrécele siempre agua limpia y fresca."],
  ["¿Cuánto me dura un costal?", "Un costal de 10 kg le dura de 20 a 22 días a un caballo adulto y de 28 a 33 días a un potro, según su peso. Usa la calculadora para ver tu caso exacto."],
  ["¿Sustituye su alimento?", "No. Es un complemento mineral: acompaña una dieta basada en forraje de buena calidad, no la reemplaza."],
  ["¿Hacen envíos?", "Sí, a todo México. Te confirmamos el costo y el tiempo de entrega por WhatsApp al hacer tu pedido."],
  ["¿Lo venden en Mercado Libre?", `Sí, ahí cuesta ${money(P.mlPrice ?? 0)} con la Compra Protegida de Mercado Libre. Directo con nosotros por WhatsApp lo pagas a ${money(BE_PRICE)}: te ahorras ${money((P.mlPrice ?? 0) - BE_PRICE)} por costal.`],
  ["¿Tienen precio de mayoreo?", `Sí, a partir de ${MAYOREO_MIN} costales. Si tienes caballeriza o quieres distribuirlo, escríbenos y te cotizamos según el volumen.`],
  ["¿Lo puede tomar un caballo con herraduras?", "Está pensado para el sistema barefoot, pero cualquier caballo necesita un casco bien nutrido. Si tu caballo tiene alguna condición de salud, consúltalo con tu veterinario."],
];

export default function BarefootEssentials() {
  return (
    <>
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "Product", name: P.name, description: DESC, image: abs("/tienda/opengraph-image.jpg"),
        brand: { "@type": "Brand", name: SITE.name }, category: "Suplemento mineral equino",
        offers: { "@type": "Offer", price: BE_PRICE, priceCurrency: "MXN", availability: "https://schema.org/InStock", url: abs(P.page!) },
      }} />

      <section className="phero grid-bg be-hero">
        <div className="wrap">
          <div>
            <div className="crumb"><Link href="/">Inicio</Link><span>/</span><Link href="/tienda">Tienda</Link><span>/</span><span>Barefoot Essentials</span></div>
            <span className="be-kick mono"><b>Nuevo</b> Nutrición Bieneq</span>
            <h1 className="disp">Barefoot <span className="lime">Essentials.</span></h1>
            <p className="lead">El mineral esencial para el sistema barefoot. Lo que el casco necesita para crecer fuerte, en un costal de 10 kg.</p>
            <div className="be-price">
              <div><b>{money(BE_PRICE)}</b><span>Costal de 10 kg · precio directo Bieneq</span>{P.mlPrice && <span className="be-save"><s>{money(P.mlPrice)}</s> en Mercado Libre · <b>ahorras {money(P.mlPrice - BE_PRICE)}</b></span>}</div>
              <div className="pd-day"><span>Desde</span><b>${lo}</b><span>al día por caballo adulto</span></div>
            </div>
            <div className="ctas">
              <AddBtn />
              <a className="btn btn-line" href={waLink(`Hola BieneqMty, quiero pedir Barefoot Essentials (10 kg, ${money(BE_PRICE)}).`)} target="_blank" rel="noopener noreferrer"><Wa /> Pedir por WhatsApp</a>
            </div>
            {P.ml && <a className="be-ml" href={P.ml} target="_blank" rel="noopener noreferrer"><span className="ml-dot" aria-hidden="true" />¿Prefieres Mercado Libre? <b>Cómpralo ahí{P.mlPrice ? ` (${money(P.mlPrice)})` : ""} con Compra Protegida →</b></a>}
            <div className="be-pills"><Pill dot>Envíos a todo México</Pill><Pill>Mayoreo desde {MAYOREO_MIN} costales</Pill><Pill>Pedido y pago por WhatsApp</Pill></div>
          </div>
          <div className="be-art be-photo"><Foto k="tienda/be-1" alt="Costal de Barefoot Essentials de 10 kg frente a un caballo" fill priority sizes="(max-width:980px) 90vw, 45vw" /></div>
        </div>
      </section>

      <section className="sec paper">
        <div className="wrap">
          <div className="head rv"><span className="num">01 · Por qué</span><h2 className="disp">Un casco fuerte <span style={{ color: "var(--lime-d)" }}>empieza adentro.</span></h2><p>El recorte y el movimiento hacen su parte; la nutrición hace la otra. Barefoot Essentials cubre los minerales clave para que el casco crezca sano mientras tu caballo vive descalzo.</p></div>
          <div className="be-why rv">
            {WHY.map(([t, d], i) => <div key={t}><span className="mono">{String(i + 1).padStart(2, "0")}</span><b>{t}</b><p>{d}</p></div>)}
          </div>
        </div>
      </section>

      <section className="sec" style={{ background: "var(--g8)" }}>
        <div className="wrap">
          <figure className="be-wide rv"><Foto k="tienda/be-2" alt="Costal de Barefoot Essentials en el campo junto a la huella de un casco" fill sizes="(max-width:1200px) 100vw, 1200px" /></figure>
          <div className="be-cost rv">
            <div>
              <span className="num">02 · Lo que cuesta de verdad</span>
              <h2 className="disp">Menos de <span className="lime">${cap} al día.</span></h2>
              <p>Un costal de {money(BE_PRICE)} se reparte en unas tres semanas de uso. Para un caballo adulto, cada día cuesta entre <b>${lo}</b> y <b>${hi}</b>, según su peso. Para un potro, entre <b>${bePerDay(BE.foal[0]).toFixed(2)}</b> y <b>${bePerDay(BE.foal[1]).toFixed(2)}</b>.</p>
            </div>
            <div className="be-eq">
              <div><b>{money(BE_PRICE)}</b><span>1 costal de 10 kg</span></div>
              <i>÷</i>
              <div><b>20–22</b><span>días de uso*</span></div>
              <i>=</i>
              <div className="hl"><b>${lo}</b><span>al día, desde</span></div>
            </div>
            <p className="fine">* Para un caballo adulto, con 450 a 500 g diarios según su peso. Para un potro (300 a 350 g diarios) el costal rinde de 28 a 33 días.</p>
          </div>
        </div>
      </section>

      <section className="sec paper grid-bg" id="calculadora">
        <div className="wrap">
          <div className="head rv"><span className="num">03 · Calculadora</span><h2 className="disp">¿Cuánto <span style={{ color: "var(--lime-d)" }}>necesitas?</span></h2><p>Dinos cuántos caballos tienes y te decimos cuántos costales necesitas al mes y cuánto vas a invertir.</p></div>
          <Calc />
        </div>
      </section>

      <section className="sec" style={{ background: "var(--g9)" }} id="mayoreo">
        <div className="wrap">
          <div className="head rv"><span className="num">04 · Mayoreo</span><h2 className="disp">¿Compras <span className="lime">por volumen?</span></h2><p>Precio especial a partir de {MAYOREO_MIN} costales, para quien alimenta a muchos caballos o quiere venderlo. Escríbenos y te cotizamos según tu volumen.</p></div>
          <div className="be-who rv">
            {WHO.map(([t, d, m]) => (
              <a key={t} href={waLink(m)} target="_blank" rel="noopener noreferrer"><b>{t}</b><span>{d}</span><em><Wa /> Cotizar mayoreo</em></a>
            ))}
          </div>
        </div>
      </section>

      <section className="sec paper">
        <div className="wrap be-spec">
          <div className="rv">
            <span className="num">05 · Ficha técnica</span>
            <h2 className="disp">Lo que <span style={{ color: "var(--lime-d)" }}>contiene.</span></h2>
            <dl className="specs" style={{ marginTop: 24 }}>{P.specs.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>
            <p className="use" style={{ marginTop: 18 }}><b>Modo de uso.</b> {P.use}</p>
          </div>
          <div className="anl rv">
            <span className="mono">Análisis garantizado</span>
            <dl>{P.analysis!.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>
          </div>
        </div>
      </section>

      <section className="sec paper" style={{ paddingTop: 0 }}>
        <div className="wrap faq-wrap">
          <div className="head rv"><span className="num">06 · Dudas</span><h2 className="disp">Preguntas <span style={{ color: "var(--lime-d)" }}>frecuentes.</span></h2></div>
          <div className="faq rv">
            {FAQ.map(([q, a], i) => <details key={q} open={i === 0}><summary>{q}</summary><p>{a}</p></details>)}
          </div>
        </div>
      </section>

      <Cta title={<>Empieza <span className="lime">hoy.</span></>}
        text={`Un costal de 10 kg por ${money(BE_PRICE)}. Te confirmamos envío y forma de pago por WhatsApp.`}
        primary={[waLink(`Hola BieneqMty, quiero pedir Barefoot Essentials (10 kg, ${money(BE_PRICE)}).`), "Pedir por WhatsApp"]} secondary={P.ml ? [P.ml, "Comprar en Mercado Libre"] : ["/tienda", "Ver toda la tienda"]} />
      <ProductBar p={P} second={["#calculadora", "Calcular"]} />
    </>
  );
}
