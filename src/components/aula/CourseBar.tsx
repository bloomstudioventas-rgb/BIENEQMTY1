"use client";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

/** Barra fija de inscripción que aparece al bajar en la página de un curso. */
export default function CourseBar({ title, price, cta, demo }: { title: string; price: string; cta: string; demo?: boolean }) {
  const [show, setShow] = useState(false);
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    const on = () => setShow(scrollY > 800 && innerHeight + scrollY < document.body.scrollHeight - 600);
    on();
    requestAnimationFrame(() => setMounted(true));
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);
  if (!mounted) return null;
  return createPortal(
    <div className={"cbar" + (show ? " on" : "")} aria-hidden={!show} inert={!show}>
      <span className="cb-d"><b>{price}</b><span>{title}</span></span>
      {demo && <a className="cb-s" href="#muestra" style={{ display: "grid", placeItems: "center", textDecoration: "none" }}>Lección gratis</a>}
      <a className="btn btn-lime" href="#inscripcion">{cta}</a>
    </div>,
    document.body,
  );
}
