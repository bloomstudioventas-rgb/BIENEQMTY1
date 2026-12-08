"use client";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { MAYOREO_MIN, PRODUCTS, money, productUrl, waLink } from "@/lib/data";
import { cart, cartTotal, useCart } from "@/lib/cart";
import { Tool } from "./art";
import { Foto } from "./Foto";
import { Close, Wa } from "./icons";
import { Was, usePromo } from "./shop/Promo";

export default function CartDrawer() {
  const { items, open } = useCart();
  const x = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    document.body.classList.toggle("cart-open", open);
    if (open) x.current?.focus();
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") cart.close(); };
    addEventListener("keydown", esc);
    return () => removeEventListener("keydown", esc);
  }, [open]);

  const total = cartTotal(items);
  const promo = usePromo();
  const saved = promo ? items.reduce((s, i) => { const p = PRODUCTS.find(x => x.id === i.id); return s + (p?.was && p.price ? (p.was - p.price) * i.q : 0); }, 0) : 0;
  const msg = "Hola BieneqMty, quiero hacer este pedido:\n" +
    items.map(i => { const p = PRODUCTS.find(x => x.id === i.id)!; return `• ${i.q} × ${p.name} (${money(p.price ?? 0)})`; }).join("\n") +
    `\nTotal: ${money(total)}`;

  return (
    <>
      <div className="drawer-bg" onClick={() => cart.close()} />
      <aside className="drawer" aria-label="Carrito" aria-hidden={!open} inert={!open}>
        <div className="dh">
          <h2 className="disp">Tu carrito</h2>
          <button className="x" ref={x} aria-label="Cerrar carrito" onClick={() => cart.close()}><Close /></button>
        </div>
        <div className="dl">
          {!items.length ? (
            <div className="empty">
              <Tool k="pick" className="t" />
              <p>Tu carrito está vacío.</p>
              <Link className="btn btn-lime" href="/tienda" onClick={() => cart.close()}>Ir a la tienda</Link>
            </div>
          ) : items.map(i => {
            const p = PRODUCTS.find(x => x.id === i.id)!;
            return (
              <div className="ci" key={i.id}>
                {p.photos ? <span className="t tp"><Foto k={p.photos[0]} alt="" fill sizes="84px" /></span> : <Tool k={p.draw} className="t" />}
                <div>
                  <Link href={productUrl(p)} onClick={() => cart.close()} style={{ textDecoration: "none", color: "inherit" }}><b>{p.name}</b></Link><span>{money(p.price ?? 0)} <Was p={p} /></span>
                  <div className="qty">
                    <button aria-label="Quitar uno" onClick={() => cart.setQ(i.id, i.q - 1)}>−</button>
                    <output>{i.q}</output>
                    <button aria-label="Agregar uno" onClick={() => cart.setQ(i.id, i.q + 1)}>+</button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        <div className="df">
          {!!items.length && (
            <>
              {(items.find(i => i.id === "barefoot-essentials")?.q ?? 0) >= MAYOREO_MIN && (
                <a className="may-hint" href={waLink("Hola BieneqMty, quiero varios costales de Barefoot Essentials. ¿Qué precio de mayoreo manejan?")} target="_blank" rel="noopener noreferrer">
                  Llevas {MAYOREO_MIN} o más costales: <b>pide tu precio de mayoreo →</b>
                </a>
              )}
              {!items.some(i => i.id === "barefoot-essentials") && (
                <Link className="may-hint" href="/tienda/barefoot-essentials" onClick={() => cart.close()}>
                  Complementa con <b>Barefoot Essentials</b>, el mineral para cascos sanos →
                </Link>
              )}
              {saved > 0 && <div className="saved"><span>Ahorro de Navidad</span><b>−{money(saved)}</b></div>}
              <div className="tot"><span>Total</span><b>{money(total)}</b></div>
              <a className="btn btn-lime wide" href={waLink(msg)} target="_blank" rel="noopener noreferrer"><Wa /> Pedir por WhatsApp</a>
              <p className="note">Te confirmamos existencias, envío y forma de pago por WhatsApp.</p>
              <Link className="note" href="/tienda" onClick={() => cart.close()} style={{ textAlign: "center" }}>← Seguir comprando</Link>
            </>
          )}
        </div>
      </aside>
    </>
  );
}
