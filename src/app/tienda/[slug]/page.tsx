import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Cta } from "@/components/blocks";
import JsonLd from "@/components/JsonLd";
import BuyBox from "@/components/shop/BuyBox";
import Gallery from "@/components/shop/Gallery";
import MiniCard from "@/components/shop/MiniCard";
import ProductBar from "@/components/shop/ProductBar";
import { PROMO, PRODUCTS, money, productUrl, waLink } from "@/lib/data";
import PromoBanner, { Was } from "@/components/shop/Promo";
import { FOTOS } from "@/lib/photos";
import { SITE, abs } from "@/lib/site";

// Barefoot Essentials tiene su propia página (/tienda/barefoot-essentials); aquí van los demás.
const LIST = PRODUCTS.filter(p => !p.page);
const get = (slug: string) => LIST.find(p => p.id === slug);

export const dynamicParams = false;
export function generateStaticParams() {
  return LIST.map(p => ({ slug: p.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = get((await params).slug);
  if (!p) return {};
  const url = productUrl(p), image = p.photos ? FOTOS[p.photos[0]].src : "/tienda/opengraph-image.jpg";
  const description = `${p.short} ${money(p.price ?? 0)}. Envíos a todo México.`;
  return {
    title: p.name, description, alternates: { canonical: url },
    openGraph: { title: `${p.name} · ${SITE.name}`, description, url, siteName: SITE.name, locale: "es_MX", type: "website", images: [{ url: image, alt: p.name }] },
  };
}

const INFO: [string, string][] = [
  ["Envíos a todo México", "Te confirmamos costo y tiempo de entrega por WhatsApp antes de pagar."],
  ["Compra segura", "Pedido y pago coordinados directamente con nuestro equipo."],
  ["Asesoría de uso", "Te enseñamos a usar y mantener tu herramienta para que te dure años."],
];

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = get((await params).slug);
  if (!p) notFound();
  const url = abs(productUrl(p));
  const related = PRODUCTS.filter(x => x.id !== p.id).sort((a, b) => (a.cat === p.cat ? -1 : 0) - (b.cat === p.cat ? -1 : 0)).slice(0, 4);
  return (
    <>
      <JsonLd data={[
        {
          "@context": "https://schema.org", "@type": "Product", name: p.name, description: p.desc, sku: p.id, category: p.cat,
          image: p.photos ? p.photos.map(k => abs(FOTOS[k].src)) : [abs("/tienda/opengraph-image.jpg")],
          brand: { "@type": "Brand", name: SITE.name },
          offers: { "@type": "Offer", price: p.price, ...(p.was ? { priceValidUntil: PROMO.until } : {}), priceCurrency: "MXN", availability: "https://schema.org/InStock", url, seller: { "@type": "Organization", name: SITE.name } },
        },
        {
          "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
            { "@type": "ListItem", position: 1, name: "Inicio", item: abs("/") },
            { "@type": "ListItem", position: 2, name: "Tienda", item: abs("/tienda") },
            { "@type": "ListItem", position: 3, name: p.name, item: url },
          ],
        },
      ]} />

      <section className="pp">
        <div className="wrap">
          <nav className="crumb pp-crumb" aria-label="Ruta"><Link href="/">Inicio</Link><span>/</span><Link href="/tienda">Tienda</Link><span>/</span><Link href={`/tienda?c=${encodeURIComponent(p.cat)}`}>{p.cat}</Link><span>/</span><span aria-current="page">{p.name}</span></nav>
          <div className="pp-grid">
            <Gallery p={p} />
            <div className="pp-info">
              <span className="mono pp-tag">{p.tag} · {p.cat}</span>
              <h1 className="disp">{p.name}</h1>
              <div className="pp-price"><b>{money(p.price ?? 0)}</b><Was p={p} /><Was p={p} badge /><span>MXN · precio directo Bieneq</span></div>
              {p.was && <PromoBanner slim />}
              <p className="pp-short">{p.short}</p>
              <ul className="pp-feats">{p.feats.map(f => <li key={f}>{f}</li>)}</ul>
              <BuyBox p={p} />
              <ul className="pp-trust">
                {INFO.map(([t, d]) => <li key={t}><b>{t}</b><span>{d}</span></li>)}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="sec paper" style={{ paddingTop: "clamp(40px,5vw,70px)" }}>
        <div className="wrap pp-more">
          <div className="faq">
            <details open><summary>Descripción</summary><p>{p.desc}</p></details>
            <details><summary>Especificaciones</summary><dl className="specs" style={{ marginBottom: 24 }}>{p.specs.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl></details>
            <details><summary>Envíos y pagos</summary><p>Enviamos a todo México. Al hacer tu pedido por WhatsApp te confirmamos existencias, costo y tiempo de envío, y te compartimos las formas de pago. No se cobra nada hasta que confirmes.</p></details>
            <details><summary>¿Dudas sobre este producto?</summary><p>Escríbenos y te ayudamos a saber si es la herramienta correcta para tu nivel y tu tipo de trabajo. <a href={waLink(`Hola BieneqMty, tengo una duda sobre ${p.name}.`)} target="_blank" rel="noopener noreferrer" style={{ color: "var(--lime-d)", fontWeight: 700 }}>Preguntar por WhatsApp →</a></p></details>
          </div>
        </div>
      </section>

      <section className="sec paper" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="head"><span className="num">Tienda</span><h2 className="disp">También te puede <span style={{ color: "var(--lime-d)" }}>interesar.</span></h2></div>
          <div className="mcards">{related.map(x => <MiniCard key={x.id} p={x} />)}</div>
        </div>
      </section>

      <Cta title={<>¿Aprendes <span className="lime">a usarla?</span></>}
        text="En la Academia y en nuestras clínicas te enseñamos a trabajar el casco con la técnica correcta y con seguridad."
        primary={["/clinicas", "Ver clínicas"]} secondary={["/academia", "Cursos en línea"]} />
      <ProductBar p={p} />
    </>
  );
}
