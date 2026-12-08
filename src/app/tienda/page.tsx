import type { Metadata } from "next";
import Link from "next/link";
import { Cta, PageHero, Pill } from "@/components/blocks";
import { Tool } from "@/components/art";
import Shop from "@/components/Shop";
import PromoBanner from "@/components/shop/Promo";
import { Foto } from "@/components/Foto";
import { PROMO, PRODUCTS, SOCIAL, TESTIMONIALS, waLink } from "@/lib/data";
import JsonLd from "@/components/JsonLd";
import { FOTOS } from "@/lib/photos";
import { SITE, abs } from "@/lib/site";

export const metadata: Metadata = { alternates: { canonical: "/tienda" }, title: "Tienda", description: "Herramientas profesionales para el cuidado del casco y Barefoot Essentials, el suplemento mineral para el sistema barefoot." };

export default function Tienda() {
  return (
    <>
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "ItemList",
        itemListElement: PRODUCTS.map((p, i) => ({
          "@type": "ListItem", position: i + 1,
          item: {
            "@type": "Product", name: p.name, description: p.desc, brand: { "@type": "Brand", name: SITE.name },
            ...(p.photos ? { image: abs(FOTOS[p.photos[0]].src) } : { image: abs("/tienda/opengraph-image.jpg") }),
            ...(p.price != null ? { offers: { "@type": "Offer", price: p.price, ...(p.was ? { priceValidUntil: PROMO.until } : {}), priceCurrency: "MXN", availability: "https://schema.org/InStock", url: abs(`/tienda#${p.id}`) } } : {}),
          },
        })),
      }} />
      <PageHero crumb="Tienda" title={<>Herramientas <span className="lime">de precisión.</span></>}
        lead="Seleccionadas y probadas en campo por nuestro equipo. Lo mismo que usamos en cada recorte, ahora en tus manos. Y ahora también Barefoot Essentials, nuestro mineral para el casco."
        side={<><Link className="pill" href="/tienda/barefoot-essentials"><i />Nuevo: Barefoot Essentials →</Link><Pill>Envíos a todo México</Pill><Pill>Pedido y pago por WhatsApp</Pill></>}
        art={<Tool k="nipper" className="art" style={{ color: "var(--bone)" }} />} />
      <section className="sec paper grid-bg">
        <div className="wrap">
          <PromoBanner />
          <div className="why-buy rv">
            <a className="proof dark" href={SOCIAL.igUrl} target="_blank" rel="noopener noreferrer">
              <span className="avs" aria-hidden="true">{TESTIMONIALS.map(([n, , , f]) => <span key={n}><Foto k={f} alt="" fill sizes="40px" /></span>)}</span>
              <span><b><em>{SOCIAL.igFollowers}</em> personas siguen nuestro trabajo</b><small>en Instagram · @bieneqmty</small></span>
            </a>
            <ul>
              <li><b>Las usamos nosotros</b> en cada recorte</li>
              <li><b>Te asesoramos</b> antes de comprar</li>
              <li><b>Envíos</b> a todo México</li>
            </ul>
          </div>
          <Shop />
          <div className="guar rv">
            <div><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6l-8-3Z" /><path d="m9 12 2 2 4-4" /></svg><div><b>Calidad probada</b><span>Herramientas que usamos a diario en campo.</span></div></div>
            <div><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 7h11v9H3zM14 10h4l3 3v3h-7z" /><circle cx="7" cy="18" r="2" /><circle cx="17" cy="18" r="2" /></svg><div><b>Envío nacional</b><span>Te confirmamos costo y tiempo por WhatsApp.</span></div></div>
            <div><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 12a9 9 0 1 1-3-6.7L21 8" /><path d="M21 3v5h-5" /></svg><div><b>Asesoría de uso</b><span>Te enseñamos a usar y mantener cada herramienta.</span></div></div>
          </div>
          <div className="gift rv">
            <div>
              <span className="mono">Regalos de Navidad</span>
              <h2 className="disp">¿Buscas el regalo para alguien <span className="lime">que trabaja con caballos?</span></h2>
              <p>Un herrador, un jinete, tu caballerango o tú mismo. Dinos para quién es y cuánto quieres gastar, y te recomendamos la herramienta ideal.</p>
            </div>
            <a className="btn btn-lime" href={waLink("Hola BieneqMty, busco un regalo de Navidad para alguien que trabaja con caballos. ¿Qué me recomiendan?")} target="_blank" rel="noopener noreferrer">Ayúdame a elegir un regalo</a>
          </div>
        </div>
      </section>
      <Cta title={<>¿No sabes <span className="lime">cuál elegir?</span></>}
        text="Escríbenos y te recomendamos el equipo ideal según tu nivel y el tipo de trabajo que haces."
        primary={[waLink("Hola BieneqMty, ¿me ayudan a elegir herramientas?"), "Pedir recomendación"]} secondary={["/academia", "Aprender a usarlas"]} />
    </>
  );
}
