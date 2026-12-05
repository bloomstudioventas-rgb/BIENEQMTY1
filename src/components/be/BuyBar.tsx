"use client";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { BE_PRICE, money } from "@/lib/data";
import { cart, useCart } from "@/lib/cart";

/** Barra fija de compra en la página de Barefoot Essentials. */
export default function BuyBar() {
  const [show, setShow] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { open } = useCart();
  useEffect(() => {
    const on = () => setShow(scrollY > 700 && innerHeight + scrollY < document.body.scrollHeight - 500);
    on();
    requestAnimationFrame(() => setMounted(true));
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);
  if (!mounted) return null;
  const vis = show && !open;
  return createPortal(
    <div className={"cbar" + (vis ? " on" : "")} aria-hidden={!vis} inert={!vis}>
      <span className="cb-d"><b>{money(BE_PRICE)}</b><span>Barefoot Essentials · 10 kg</span></span>
      <a className="cb-s" href="#calculadora" style={{ display: "grid", placeItems: "center", textDecoration: "none" }}>Calcular</a>
      <button type="button" className="btn btn-lime" onClick={() => cart.add("barefoot-essentials")}>Agregar</button>
    </div>,
    document.body,
  );
}
