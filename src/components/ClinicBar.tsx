"use client";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { CLINIC, waLink } from "@/lib/data";
import { SITE } from "@/lib/site";
import { useCart } from "@/lib/cart";
import { Wa } from "./icons";
import { openCheckout } from "./ClinicCheckout";

/** Barra fija en Clínicas: fecha, ir a inscribirse, compartir y dudas. */
export default function ClinicBar() {
  const [show, setShow] = useState(false);
  const [ok, setOk] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { open } = useCart();
  useEffect(() => {
    const target = document.getElementById("inscripcion");
    let near = false;
    const io = target ? new IntersectionObserver(([e]) => { near = e.isIntersecting; on(); }) : null;
    const on = () => setShow(scrollY > 640 && !near && innerHeight + scrollY < document.body.scrollHeight - 400);
    if (target) io!.observe(target);
    on();
    requestAnimationFrame(() => setMounted(true));
    addEventListener("scroll", on, { passive: true });
    return () => { removeEventListener("scroll", on); io?.disconnect(); };
  }, []);
  const share = async () => {
    const url = SITE.url + "/clinicas", text = `${CLINIC.name} · ${CLINIC.dates} en Monterrey`;
    if (navigator.share) { try { await navigator.share({ title: CLINIC.name, text, url }); } catch {} return; }
    try { await navigator.clipboard.writeText(url); setOk(true); setTimeout(() => setOk(false), 2000); } catch {}
  };
  const vis = show && !open;
  if (typeof document === "undefined" || !mounted) return null;
  return createPortal(
    <div className={"cbar" + (vis ? " on" : "")} aria-hidden={!vis} inert={!vis}>
      <span className="cb-d"><b>{CLINIC.short}</b><span>{CLINIC.name}</span></span>
      <button type="button" className="cb-s" onClick={share}>{ok ? "¡Copiado!" : <>Invitar<span className="cb-x"> a alguien</span></>}</button>
      <a className="cb-w" href={waLink("Hola BieneqMty, tengo una pregunta sobre la Clínica Barefoot Integral.")} target="_blank" rel="noopener noreferrer" aria-label="Preguntar por WhatsApp"><Wa /></a>
      <a className="btn btn-lime" href="#inscripcion" onClick={e => { e.preventDefault(); openCheckout(); }}>Inscribirme</a>
    </div>,
    document.body,
  );
}
