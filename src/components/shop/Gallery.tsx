"use client";
import { useState } from "react";
import type { Product } from "@/lib/data";
import { Tool } from "../art";
import { Foto } from "../Foto";

/** Galería del producto: foto principal y miniaturas (o la ilustración si aún no hay fotos). */
export default function Gallery({ p }: { p: Product }) {
  const [i, setI] = useState(0);
  if (!p.photos?.length) return <div className="pg-g draw"><span className="tg">{p.tag}</span><Tool k={p.draw} /></div>;
  return (
    <div className="pg-g">
      <span className="tg">{p.tag}</span>
      <div className="main"><Foto k={p.photos[i]} alt={`${p.name}, foto ${i + 1} de ${p.photos.length}`} fill priority sizes="(max-width:980px) 100vw, 55vw" /></div>
      <div className="thumbs" role="group" aria-label="Fotos del producto">
        {p.photos.map((k, j) => (
          <button key={k} type="button" aria-pressed={i === j} aria-label={`Ver foto ${j + 1}`} onClick={() => setI(j)}><Foto k={k} alt="" fill sizes="90px" /></button>
        ))}
      </div>
    </div>
  );
}
