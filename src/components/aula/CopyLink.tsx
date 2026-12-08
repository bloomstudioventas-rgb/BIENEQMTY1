"use client";
import { useState } from "react";

/** Muestra el enlace personal de acceso con botones para copiarlo o enviárselo por WhatsApp. */
export default function CopyLink({ path }: { path: string }) {
  const [ok, setOk] = useState(false);
  const full = () => location.origin + path;
  return (
    <div className="ac-copy">
      <button type="button" className="btn btn-lime" onClick={() => { navigator.clipboard.writeText(full()); setOk(true); }}>{ok ? "✓ Enlace copiado" : "Copiar mi enlace"}</button>
      <button type="button" className="btn btn-line" onClick={() => open(`https://wa.me/?text=${encodeURIComponent("Mi acceso a Bieneq Academy: " + full())}`, "_blank", "noopener")}>Enviármelo por WhatsApp</button>
    </div>
  );
}
