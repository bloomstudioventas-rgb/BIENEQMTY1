"use client";
import Image from "next/image";
import { useState } from "react";
import { FOTOS, type FotoKey } from "@/lib/photos";

/** Comparador antes / después: arrastra para revelar. */
export default function Compare({ before, after, label }: { before: FotoKey; after: FotoKey; label: string }) {
  const [x, setX] = useState(50);
  return (
    <div className="cmp" style={{ "--x": x + "%" } as React.CSSProperties}>
      <Image src={FOTOS[before].src} alt={`${label}: antes`} fill sizes="(max-width:900px) 100vw, 50vw" style={{ objectFit: "cover" }} />
      <div className="aft"><Image src={FOTOS[after].src} alt={`${label}: después`} fill sizes="(max-width:900px) 100vw, 50vw" style={{ objectFit: "cover" }} /></div>
      <span className="lb-a mono">Antes</span><span className="lb-d mono">Después</span>
      <div className="hdl" aria-hidden="true"><i>‹ ›</i></div>
      <input type="range" min="0" max="100" value={x} onChange={e => setX(+e.target.value)} aria-label={`${label}: desliza para comparar antes y después`} />
    </div>
  );
}
