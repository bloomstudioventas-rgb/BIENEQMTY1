"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { PRODUCTS, money, productUrl, type Product } from "@/lib/data";
import { cart } from "@/lib/cart";
import { Tool } from "./art";
import { Arrow, Close } from "./icons";
import { Foto } from "./Foto";
import { Was } from "./shop/Promo";

type Order = "dest" | "asc" | "desc";
type Cat = "Todo" | Product["cat"];
const ORDERS: [Order, string][] = [["dest", "Destacados"], ["asc", "Menor precio"], ["desc", "Mayor precio"]];
const CATS: Cat[] = ["Todo", "Herramientas", "Nutrición"];
const lineBtn = { color: "var(--ink)", borderColor: "rgba(11,38,24,.3)" };

export default function Shop() {
  const [o, setO] = useState<Order>("dest");
  const [c, setC] = useState<Cat>("Todo");
  const [sel, setSel] = useState<Product | null>(null);
  const [ph, setPh] = useState(0);
  const dlg = useRef<HTMLDialogElement>(null);

  const list = PRODUCTS.filter(p => c === "Todo" || p.cat === c);
  const pr = (p: Product, d: number) => p.price ?? d;
  if (o === "asc") list.sort((a, b) => pr(a, Infinity) - pr(b, Infinity));
  if (o === "desc") list.sort((a, b) => pr(b, -Infinity) - pr(a, -Infinity));
  const count = (k: Cat) => PRODUCTS.filter(p => k === "Todo" || p.cat === k).length;

  const openP = (p: Product) => { setSel(p); setPh(0); dlg.current?.showModal(); };
  const closeP = () => dlg.current?.close();
  const pickCat = (k: Cat) => {
    setC(k);
    const u = new URL(location.href);
    if (k === "Todo") u.searchParams.delete("c"); else u.searchParams.set("c", k);
    history.replaceState(null, "", u);
  };

  useEffect(() => {
    // ?c=Herramientas filtra; #producto abre la vista rápida (enlaces antiguos).
    const raf = requestAnimationFrame(() => {
      const q = new URLSearchParams(location.search).get("c");
      if (q && CATS.includes(q as Cat)) setC(q as Cat);
      const p = PRODUCTS.find(x => x.id === location.hash.slice(1));
      if (p && !dlg.current?.open) { setSel(p); dlg.current?.showModal(); }
    });
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <>
      <div className="filters rv">
        <div className="seg" role="group" aria-label="Categoría">
          {CATS.map(k => <button key={k} aria-pressed={c === k} onClick={() => pickCat(k)}>{k} <small>{count(k)}</small></button>)}
        </div>
        <label className="sort">
          <span className="mono">Ordenar</span>
          <select value={o} onChange={e => setO(e.target.value as Order)}>
            {ORDERS.map(([k, l]) => <option key={k} value={k}>{l}</option>)}
          </select>
        </label>
      </div>
      <div className="shop">
        {list.map(p => (
          <article className="prod rv in" key={p.id} id={p.id}>
            <Link className={"pic" + (p.photos ? " ph" : "")} href={productUrl(p)} aria-label={`Ver ${p.name}`}>
              <span className="tg">{p.tag}</span>
              {p.photos ? <Foto k={p.photos[0]} alt={p.name} fill sizes="(max-width:900px) 100vw, 50vw" /> : <Tool k={p.draw} />}
              {p.ml && <span className="ml-badge">También en Mercado Libre</span>}
              <Was p={p} badge />
            </Link>
            <button type="button" className="qv" onClick={() => openP(p)}>Vista rápida</button>
            <div className="body">
              <span className="mono pcat">{p.cat}</span>
              <h3><Link href={productUrl(p)}>{p.name}</Link></h3>
              <p>{p.short}</p>
              {p.note && <span className="pnote mono">{p.note}</span>}
              <div className="row">
                <b>${(p.price ?? 0).toLocaleString("es-MX")} <small>MXN</small><Was p={p} />{p.mlPrice && <s className="mlp">${p.mlPrice.toLocaleString("es-MX")} en ML</s>}</b>
                <div style={{ display: "flex", gap: 8 }}>
                  <Link className="btn btn-line" style={lineBtn} href={productUrl(p)}>Ver</Link>
                  <button className="btn btn-ink" onClick={() => cart.add(p.id)}>Agregar</button>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
      <dialog ref={dlg} aria-label="Vista rápida del producto" onClick={e => { if (e.target === dlg.current) closeP(); }}>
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
              <span className="mono" style={{ color: "var(--lime-d)" }}>{sel.tag} · {sel.cat}</span>
              <h2 className="disp">{sel.name}</h2>
              <div style={{ font: "850 48px/1 var(--sans)", fontStretch: "64%" }}>${(sel.price ?? 0).toLocaleString("es-MX")} <small className="mono" style={{ fontSize: 12, opacity: 0.6 }}>MXN</small> <Was p={sel} /></div>
              <p style={{ margin: 0, opacity: 0.78 }}>{sel.short}</p>
              <ul style={{ margin: 0, paddingLeft: 18, opacity: 0.85 }}>{sel.feats.map(x => <li key={x}>{x}</li>)}</ul>
              <button className="btn btn-lime wide" onClick={() => { closeP(); cart.add(sel.id); }}>Agregar al carrito <Arrow /></button>
              <Link className="btn btn-line wide" style={lineBtn} href={productUrl(sel)} onClick={closeP}>Ver todos los detalles</Link>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
