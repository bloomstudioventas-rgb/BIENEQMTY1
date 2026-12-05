"use client";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { waLink } from "@/lib/data";
import { useCart } from "@/lib/cart";
import { Wa } from "./icons";

const MSG: Record<string, string> = {
  "/clinicas": "Hola BieneqMty, tengo una pregunta sobre la Clínica Barefoot Integral.",
  "/tienda": "Hola BieneqMty, tengo una pregunta sobre sus herramientas.",
  "/academia": "Hola BieneqMty, tengo una pregunta sobre los cursos en línea.",
  "/citas": "Hola BieneqMty, quiero agendar una evaluación para mi caballo.",
  "/ebooks": "Hola BieneqMty, me interesan sus guías y ebooks.",
};

/** Botón flotante de WhatsApp: aparece al bajar un poco y adapta el mensaje a cada página. */
export default function WhatsAppFab() {
  const path = usePathname();
  const { open } = useCart();
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(scrollY > 480);
    on();
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);
  if (path === "/clinicas" || path === "/tienda/barefoot-essentials") return null;
  const msg = MSG[path] ?? "Hola BieneqMty, me gustaría recibir información.";
  return (
    <a className={"fab" + (show && !open ? " on" : "")} href={waLink(msg)} target="_blank" rel="noopener noreferrer" aria-label="Escríbenos por WhatsApp" tabIndex={show ? 0 : -1}>
      <Wa /><span>¿Dudas? Escríbenos</span>
    </a>
  );
}
