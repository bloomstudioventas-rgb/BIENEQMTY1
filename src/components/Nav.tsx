"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { cart, cartCount, useCart } from "@/lib/cart";
import { Bag } from "./icons";

export const PAGES: [string, string][] = [["/", "Inicio"], ["/clinicas", "Clínicas"], ["/academia", "Academia"], ["/tienda", "Tienda"], ["/ebooks", "Ebooks"], ["/blog", "Blog"], ["/nosotros", "Nosotros"]];

export default function Nav() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const { items } = useCart();
  const n = cartCount(items);
  const prog = useRef<HTMLDivElement>(null);
  const [hidden, setHidden] = useState(false);

  // Barra de progreso de lectura + el menú se esconde al bajar y reaparece al subir.
  useEffect(() => {
    let last = scrollY;
    const on = () => {
      const h = document.documentElement, y = h.scrollTop;
      if (prog.current) prog.current.style.transform = `scaleX(${y / Math.max(1, h.scrollHeight - h.clientHeight)})`;
      if (Math.abs(y - last) > 6) { setHidden(y > last && y > 260); last = y; }
    };
    on();
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, [path]);

  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    addEventListener("keydown", esc);
    document.body.classList.add("menu-open");
    return () => { removeEventListener("keydown", esc); document.body.classList.remove("menu-open"); };
  }, [open]);
  return (
    <>
      <div className="progress" ref={prog} />
      <div className={"mnav-bg" + (open ? " on" : "")} onClick={close} />
      <header className={"nav" + (hidden && !open ? " hide" : "")}>
        <div className="wrap">
          <div className="bar">
            <Link href="/" aria-label="BieneqMty, inicio" onClick={close}>
              <Image className="logo" src="/logo.png" alt="BieneqMty" width={210} height={80} sizes="120px" priority />
            </Link>
            <ul>
              {PAGES.map(([h, l]) => (
                <li key={h}><Link href={h} aria-current={path === h || (h !== "/" && path.startsWith(h + "/")) ? "page" : undefined}>{l}</Link></li>
              ))}
            </ul>
            <button className="cart-b" aria-label="Abrir carrito" onClick={() => cart.open()}>
              <Bag />
              <span hidden={!n}>{n}</span>
            </button>
            <Link className="btn btn-ink" href="/citas">Agendar cita</Link>
            <button className="menu-b" aria-expanded={open} aria-controls="mnav" aria-label={open ? "Cerrar menú" : "Abrir menú"} onClick={() => setOpen(o => !o)}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M4 8h16M4 16h16" /></svg>
            </button>
          </div>
          <nav className={"mnav" + (open ? " open" : "")} id="mnav" aria-label="Menú móvil">
            {PAGES.map(([h, l]) => <Link key={h} href={h} onClick={close}>{l}</Link>)}
            <Link href="/citas" onClick={close}>Citas</Link>
            <Link className="btn btn-lime" href="/citas" onClick={close}>Agendar evaluación</Link>
          </nav>
        </div>
      </header>
    </>
  );
}
