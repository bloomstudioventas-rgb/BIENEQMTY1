"use client";
import { useState } from "react";
import { money, waLink, type Product } from "@/lib/data";
import { cart } from "@/lib/cart";
import { Arrow, Wa } from "../icons";
import { Save } from "./Promo";

/** Caja de compra: cantidad, agregar al carrito, comprar directo por WhatsApp y Mercado Libre. */
export default function BuyBox({ p }: { p: Product }) {
  const [q, setQ] = useState(1);
  const [added, setAdded] = useState(false);
  const price = p.price ?? 0;
  const msg = `Hola BieneqMty, quiero comprar:\n• ${q} × ${p.name} (${money(price)})\nTotal: ${money(price * q)}`;
  const add = () => { cart.add(p.id, q); setAdded(true); };
  return (
    <div className="bbox">
      <Save p={p} />
      {p.mlPrice && p.price && <p className="bb-save">Directo con nosotros ahorras <b>{money(p.mlPrice - p.price)}</b> vs. Mercado Libre ({money(p.mlPrice)})</p>}
      <div className="bb-row">
        <div className="pl-n" aria-label="Cantidad">
          <button type="button" aria-label="Uno menos" disabled={q === 1} onClick={() => setQ(v => Math.max(1, v - 1))}>−</button>
          <output aria-live="polite">{q}</output>
          <button type="button" aria-label="Uno más" onClick={() => setQ(v => Math.min(99, v + 1))}>+</button>
        </div>
        <button type="button" className="btn btn-ink bb-add" onClick={add}>Agregar al carrito · {money(price * q)}</button>
      </div>
      {added && <p className="bb-ok" role="status">✓ Agregado. <button type="button" onClick={() => cart.open()}>Ver carrito</button></p>}
      <a className="btn btn-lime bb-wa" href={waLink(msg)} target="_blank" rel="noopener noreferrer"><Wa /> Comprar ahora por WhatsApp</a>
      {p.ml && (
        <a className="btn bb-ml" href={p.ml} target="_blank" rel="noopener noreferrer">
          <span className="ml-dot" aria-hidden="true" />Comprar en Mercado Libre <Arrow />
        </a>
      )}
    </div>
  );
}
