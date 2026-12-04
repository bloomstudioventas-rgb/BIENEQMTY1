"use client";
import { useState } from "react";
import { Wa } from "./icons";

export default function Share({ url, title }: { url: string; title: string }) {
  const [ok, setOk] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(url); setOk(true); setTimeout(() => setOk(false), 2000); } catch {}
  };
  return (
    <div className="share">
      <span className="mono">Compartir</span>
      <a href={`https://wa.me/?text=${encodeURIComponent(title + " " + url)}`} target="_blank" rel="noopener noreferrer" aria-label="Compartir por WhatsApp"><Wa /></a>
      <a href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`} target="_blank" rel="noopener noreferrer" aria-label="Compartir en Facebook">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M14 8h3V4h-3c-2.8 0-4.5 1.9-4.5 4.6V11H7v4h2.5v9h4v-9h3l.5-4h-3.5V8.8c0-.5.3-.8.5-.8Z" /></svg>
      </a>
      <button onClick={copy} aria-label="Copiar enlace">{ok ? "¡Copiado!" : "Copiar enlace"}</button>
    </div>
  );
}
