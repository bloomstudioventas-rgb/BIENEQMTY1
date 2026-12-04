"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { FOTOS, type FotoKey } from "@/lib/photos";
import { Close } from "./icons";

export type GalItem = { k: FotoKey; alt: string };
export type GalGroup = { label: string; items: GalItem[] };

/** Galería con pestañas y visor a pantalla completa (flechas del teclado, Esc para cerrar). */
export default function Gallery({ groups, dark }: { groups: GalGroup[]; dark?: boolean }) {
  const [g, setG] = useState(0);
  const [i, setI] = useState(0);
  const dlg = useRef<HTMLDialogElement>(null);
  const items = groups[g].items;
  const cur = items[i];
  const go = (d: number) => setI(x => (x + d + items.length) % items.length);
  const open = (j: number) => { setI(j); dlg.current?.showModal(); };

  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (!dlg.current?.open) return;
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  });

  return (
    <div className={"galw" + (dark ? " dark" : "")}>
      {groups.length > 1 && (
        <div className="seg" role="group" aria-label="Elegir galería">
          {groups.map((x, j) => <button key={x.label} aria-pressed={g === j} onClick={() => { setG(j); setI(0); }}>{x.label} <small>{x.items.length}</small></button>)}
        </div>
      )}
      <div className="gal">
        {items.map((it, j) => (
          <button key={it.k} onClick={() => open(j)} aria-label={`Ampliar: ${it.alt}`}>
            <Image src={FOTOS[it.k].src} alt={it.alt} width={FOTOS[it.k].w} height={FOTOS[it.k].h} sizes="(max-width:700px) 50vw, 33vw" />
          </button>
        ))}
      </div>
      <dialog ref={dlg} className="lb" aria-label="Foto ampliada" onClick={e => { if (e.target === dlg.current) dlg.current?.close(); }}>
        {cur && (
          <>
            <div className="lb-top">
              <span className="mono">{String(i + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")} · {cur.alt}</span>
              <button className="x" aria-label="Cerrar" onClick={() => dlg.current?.close()}><Close /></button>
            </div>
            <div className="lb-img"
              onPointerDown={e => { (e.currentTarget as HTMLElement).dataset.x = String(e.clientX); }}
              onPointerUp={e => { const x0 = Number((e.currentTarget as HTMLElement).dataset.x); const dx = e.clientX - x0; if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1); }}>
              <Image key={cur.k} src={FOTOS[cur.k].src} alt={cur.alt} fill sizes="100vw" style={{ objectFit: "contain" }} />
            </div>
            <button className="lb-n prev" aria-label="Anterior" onClick={() => go(-1)}>‹</button>
            <button className="lb-n next" aria-label="Siguiente" onClick={() => go(1)}>›</button>
          </>
        )}
      </dialog>
    </div>
  );
}
