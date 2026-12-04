"use client";
import { useEffect, useRef, useState } from "react";
import { PRODUCTS, type Product } from "@/lib/data";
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
  if (o === "asc") list.sort((a, b) => a.price - b.price);
  if (o === "desc") list.sort((a, b) => b.price - a.price);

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
          <article className="prod rv in" key={p.id} id={p.id} data-tilt="5" data-glare="">
            <button className={"pic" + (p.photos ? " ph" : "")} onClick={() => openP(p)} aria-label={`Ver detalle de ${p.name}`}>
              <span className="tg">{p.tag}</span>
              {p.photos ? <Foto k={p.photos[0]} alt={p.name} fill sizes="(max-width:900px) 100vw, 50vw" /> : <Tool k={p.draw} />}
              <span className="fig">Fig. {String(PRODUCTS.indexOf(p) + 1).padStart(2, "0")}</span>
            </button>
            <div className="body">
              <h3>{p.name}</h3>
              <p>{p.short}</p>
              <div className="row">
                <b>${p.price.toLocaleString("es-MX")} <small>MXN</small></b>
                <div style={{ display: "flex", gap: 8 }}>
                  <button className="btn btn-line" style={lineBtn} onClick={() => openP(p)}>Detalles</button>
                  <button className="btn btn-ink" onClick={() => cart.add(p.id)}>Agregar</button>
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
              <div style={{ font: "850 48px/1 var(--sans)", fontStretch: "64%" }}>${sel.price.toLocaleString("es-MX")} <small className="mono" style={{ fontSize: 12, opacity: 0.6 }}>MXN</small></div>
              <p style={{ margin: 0, opacity: 0.78 }}>{sel.desc}</p>
              <dl className="specs">{sel.specs.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>
              <ul style={{ margin: 0, paddingLeft: 18, opacity: 0.85 }}>{sel.feats.map(x => <li key={x}>{x}</li>)}</ul>
              <button className="btn btn-lime wide" onClick={() => { closeP(); cart.add(sel.id); }}>Agregar al carrito <Arrow /></button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
