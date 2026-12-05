"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { PRODUCTS, money, waLink, type Product } from "@/lib/data";
import { cart } from "@/lib/cart";
import { Tool } from "./art";
import { Arrow, Close } from "./icons";
import { Foto } from "./Foto";

type Order = "dest" | "asc" | "desc";
const ORDERS: [Order, string][] = [["dest", "Destacados"], ["asc", "Menor precio"], ["desc", "Mayor precio"]];
const lineBtn = { color: "var(--ink)", borderColor: "rgba(11,38,24,.3)" };

export default function Shop() {
  const [o, setO] = useState<Order>("dest");
  const [sel, setSel] = useState<Product | null>(null);
  const [ph, setPh] = useState(0);
  const dlg = useRef<HTMLDialogElement>(null);

  const list = [...PRODUCTS];
  // Los productos sin precio (próximamente) van al final al ordenar por precio.
  const pr = (p: Product, d: number) => p.price ?? d;
  if (o === "asc") list.sort((a, b) => pr(a, Infinity) - pr(b, Infinity));
  if (o === "desc") list.sort((a, b) => pr(b, -Infinity) - pr(a, -Infinity));
  const ask = (p: Product) => waLink(`Hola BieneqMty, me interesa ${p.name}${p.kind === "Suplemento" ? " (10 kg)" : ""}. ¿Me avisan precio y disponibilidad?`);

  const openP = (p: Product) => { setSel(p); setPh(0); dlg.current?.showModal(); };
  const closeP = () => dlg.current?.close();

  useEffect(() => {
    // Abre la ficha si la URL trae #producto (p. ej. /tienda#pinzas).
    const fromHash = () => {
      const p = PRODUCTS.find(x => x.id === location.hash.slice(1));
      if (p && !dlg.current?.open) { setSel(p); dlg.current?.showModal(); }
    };
    const raf = requestAnimationFrame(fromHash);
    addEventListener("hashchange", fromHash);
    return () => { cancelAnimationFrame(raf); removeEventListener("hashchange", fromHash); };
  }, []);

  return (
    <>
      <div className="filters rv">
        <div className="seg" role="group" aria-label="Ordenar">
          {ORDERS.map(([k, l]) => <button key={k} aria-pressed={o === k} onClick={() => setO(k)}>{l}</button>)}
        </div>
        <span className="mono">{list.length} productos</span>
      </div>
      <div className="shop">
        {list.map(p => (
          <article className="prod rv in" key={p.id} id={p.id}>
            <button className={"pic" + (p.photos ? " ph" : "")} onClick={() => openP(p)} aria-label={`Ver detalle de ${p.name}`}>
              <span className="tg">{p.tag}</span>
              {p.photos ? <Foto k={p.photos[0]} alt={p.name} fill sizes="(max-width:900px) 100vw, 50vw" /> : <Tool k={p.draw} />}
              <span className="fig">Fig. {String(PRODUCTS.indexOf(p) + 1).padStart(2, "0")}</span>
            </button>
            <div className="body">
              <h3>{p.name}</h3>
              <p>{p.short}</p>
              {p.note && <span className="pnote mono">{p.note}</span>}
              <div className="row">
                {p.price != null ? <b>${p.price.toLocaleString("es-MX")} <small>MXN</small></b> : <b className="soon">Precio<br />muy pronto</b>}
                <div style={{ display: "flex", gap: 8 }}>
                  {p.page
                    ? <Link className="btn btn-line" style={lineBtn} href={p.page}>Ver más</Link>
                    : <button className="btn btn-line" style={lineBtn} onClick={() => openP(p)}>Detalles</button>}
                  {p.price != null
                    ? <button className="btn btn-ink" onClick={() => cart.add(p.id)}>Agregar</button>
                    : <a className="btn btn-ink" href={ask(p)} target="_blank" rel="noopener noreferrer">Pedir informes</a>}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
      <dialog ref={dlg} aria-label="Detalle del producto" onClick={e => { if (e.target === dlg.current) closeP(); }}>
        {sel && (
          <div className="pd">
            {sel.photos ? (
              <div className="pic phs">
                <div className="main"><Foto k={sel.photos[ph] ?? sel.photos[0]} alt={`${sel.name}, foto ${ph + 1}`} fill sizes="(max-width:900px) 100vw, 50vw" /></div>
                <div className="thumbs">
                  {sel.photos.map((k, j) => (
                    <button key={k} aria-pressed={ph === j} aria-label={`Ver foto ${j + 1}`} onClick={() => setPh(j)}><Foto k={k} alt="" fill sizes="64px" /></button>
                  ))}
                </div>
              </div>
            ) : <div className="pic"><Tool k={sel.draw} /></div>}
            <div className="in">
              <button className="x dclose" aria-label="Cerrar" onClick={closeP}><Close /></button>
              <span className="mono" style={{ color: "var(--lime-d)" }}>{sel.tag}</span>
              <h2 className="disp">{sel.name}</h2>
              {sel.price != null
                ? <div style={{ font: "850 48px/1 var(--sans)", fontStretch: "64%" }}>${sel.price.toLocaleString("es-MX")} <small className="mono" style={{ fontSize: 12, opacity: 0.6 }}>MXN</small></div>
                : <div className="mono" style={{ fontSize: 13, opacity: 0.7 }}>Precio y fecha de lanzamiento muy pronto</div>}
              <p style={{ margin: 0, opacity: 0.78 }}>{sel.desc}</p>
              <dl className="specs">{sel.specs.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>
              <ul style={{ margin: 0, paddingLeft: 18, opacity: 0.85 }}>{sel.feats.map(x => <li key={x}>{x}</li>)}</ul>
              {sel.analysis && (
                <div className="anl">
                  <span className="mono">Análisis garantizado</span>
                  <dl>{sel.analysis.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>
                </div>
              )}
              {sel.use && <p className="use"><b>Modo de uso.</b> {sel.use}</p>}
              {sel.page && <Link href={sel.page} className="use" style={{ color: "var(--lime-d)", fontWeight: 700 }}>Calcula cuánto necesitas y precios de mayoreo →</Link>}
              {sel.price != null
                ? <button className="btn btn-lime wide" onClick={() => { closeP(); cart.add(sel.id); }}>Agregar al carrito <Arrow /></button>
                : <a className="btn btn-lime wide" href={ask(sel)} target="_blank" rel="noopener noreferrer">Avísame cuando esté disponible <Arrow /></a>}
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
