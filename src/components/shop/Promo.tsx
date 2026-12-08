"use client";
import Link from "next/link";
import { useSyncExternalStore } from "react";
import { PRODUCTS, PROMO, money, off, productUrl, promoOn, type Product } from "@/lib/data";
import Countdown from "../Countdown";

const n = (v: number) => "$" + v.toLocaleString("es-MX");
const sub = (cb: () => void) => { const id = setInterval(cb, 60_000); return () => clearInterval(id); };
/** true mientras la promoción esté vigente (en el servidor se asume vigente; el cliente lo corrige al hidratar). */
export const usePromo = () => useSyncExternalStore(sub, () => promoOn(), () => true);

export const PROMO_ITEMS = PRODUCTS.filter(p => p.was);

/** Precio anterior tachado y % de descuento. */
export function Was({ p, badge }: { p: Product; badge?: boolean }) {
  const on = usePromo();
  if (!on || !p.was) return null;
  return <>{badge ? <span className="off-b">−{off(p)}%</span> : <s className="was">{n(p.was)}</s>}</>;
}

/** Línea de ahorro para la caja de compra. */
export function Save({ p }: { p: Product }) {
  const on = usePromo();
  if (!on || !p.was || !p.price) return null;
  return <p className="bb-promo"><b>{PROMO.name}:</b> antes <s>{money(p.was)}</s>, ahora {money(p.price)}. Ahorras <b>{money(p.was - p.price)}</b> · válido hasta el {PROMO.endsText} o hasta agotar existencias.</p>;
}

/** Banner de la promoción con cuenta regresiva. */
export default function PromoBanner({ slim }: { slim?: boolean }) {
  const on = usePromo();
  const p = PROMO_ITEMS[0];
  if (!on || !p?.was || !p.price) return null;
  return (
    <aside className={"promo" + (slim ? " slim" : "")} aria-label={PROMO.name}>
      <div className="pr-t">
        <span className="mono pr-k"><i aria-hidden="true">✦</i> {PROMO.name}</span>
        <b>{p.name}: <s>{n(p.was)}</s> <em>{money(p.price)}</em></b>
        <span>Ahorras {money(p.was - p.price)} ({off(p)}%) · Válido hasta el {PROMO.endsText} o hasta agotar existencias.</span>
      </div>
      <div className="pr-r">
        <span className="mono pr-l">Termina en</span>
        <Countdown compact to={PROMO.ends} what={`el fin de la ${PROMO.name.toLowerCase()}`} />
        {!slim && <Link className="btn btn-lime" href={productUrl(p)}>Ver oferta</Link>}
      </div>
    </aside>
  );
}
