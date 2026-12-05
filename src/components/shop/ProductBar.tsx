"use client";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { money, type Product } from "@/lib/data";
import { cart, useCart } from "@/lib/cart";

/** Barra fija de compra que aparece al bajar en la página de un producto. */
export default function ProductBar({ p, second }: { p: Product; second?: [string, string] }) {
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
      <span className="cb-d"><b>{money(p.price ?? 0)}</b><span>{p.name}</span></span>
      {second && <a className="cb-s" href={second[0]} style={{ display: "grid", placeItems: "center", textDecoration: "none" }}>{second[1]}</a>}
      <button type="button" className="btn btn-lime" onClick={() => cart.add(p.id)}>Agregar</button>
    </div>,
    document.body,
  );
}
