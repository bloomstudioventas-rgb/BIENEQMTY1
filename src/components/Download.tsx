"use client";
import { useRef } from "react";
import { waLink } from "@/lib/data";
import { Arrow, Close, Wa } from "./icons";

/** Botón de descarga. Si el PDF aún no está en /public/ebooks, ofrece pedirlo por WhatsApp. */
export default function Download({ title, file }: { title: string; file?: string }) {
  const dlg = useRef<HTMLDialogElement>(null);
  if (file) return <a className="btn btn-ink" href={`/ebooks/${file}`} download>Descargar <Arrow /></a>;
  return (
    <>
      <button className="btn btn-ink" onClick={() => dlg.current?.showModal()}>Descargar <Arrow /></button>
      <dialog ref={dlg} aria-label="Descarga" onClick={e => { if (e.target === dlg.current) dlg.current?.close(); }}>
        <div style={{ padding: "clamp(26px,4vw,44px)", display: "grid", gap: 14, maxWidth: 560 }}>
          <button className="x" style={{ justifySelf: "end" }} aria-label="Cerrar" onClick={() => dlg.current?.close()}><Close /></button>
          <span className="mono" style={{ color: "var(--lime-d)" }}>Descarga gratuita</span>
          <h2 className="disp" style={{ fontSize: 44 }}>{title}</h2>
          <p style={{ margin: 0, opacity: 0.75 }}>Escríbenos por WhatsApp y te enviamos la guía en PDF al momento.</p>
          <a className="btn btn-lime" href={waLink(`Hola BieneqMty, me gustaría recibir la guía gratuita "${title}".`)} target="_blank" rel="noopener noreferrer"><Wa /> Pedir por WhatsApp</a>
        </div>
      </dialog>
    </>
  );
}
