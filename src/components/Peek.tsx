"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import { Close } from "./icons";

/**
 * Páginas de muestra de un ebook: miniaturas que abren un visor encima de la página.
 * Se cierra con la X, con Esc o tocando fuera; se navega con las flechas (botones o teclado) o deslizando.
 */
export default function Peek({ title, pages, big }: { title: string; pages: string[]; big?: boolean }) {
  const dlg = useRef<HTMLDialogElement>(null);
  const [i, setI] = useState(0);
  const touch = useRef<number | null>(null);
  const n = pages.length;
  const go = (d: number) => setI(x => (x + d + n) % n);
  const open = (k: number) => { setI(k); dlg.current?.showModal(); };
  const close = () => dlg.current?.close();

  return (
    <div className={big ? "ebk-peek big" : "ebk-peek"}>
      {pages.map((src, k) => (
        <button key={src} type="button" onClick={() => open(k)} aria-label={`Ver página de muestra ${k + 1} de ${title}`}>
          <Image src={src} alt="" width={big ? 560 : 140} height={big ? 725 : 181} sizes={big ? "(max-width:700px) 64vw, 300px" : "90px"} />{big && <em className="mono">Muestra {k + 1} · Toca para ampliar</em>}
        </button>
      ))}
      {!big && <span className="mono">Mira por dentro</span>}
      <dialog ref={dlg} className="pk" aria-label={`Páginas de muestra de ${title}`}
        onClick={e => { if (e.target === dlg.current) close(); }}
        onKeyDown={e => { if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); }}
        onTouchStart={e => { touch.current = e.touches[0].clientX; }}
        onTouchEnd={e => { if (touch.current === null) return; const dx = e.changedTouches[0].clientX - touch.current; touch.current = null; if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1); }}>
        <div className="pk-top">
          <span className="mono">{title} · Muestra {i + 1} de {n}</span>
          <button type="button" className="x pk-x" aria-label="Cerrar" onClick={close}><Close /></button>
        </div>
        <div className="pk-img" onClick={e => { if (e.target === e.currentTarget) close(); }}>
          <Image key={pages[i]} src={pages[i]} alt={`Página de muestra ${i + 1} de ${title}`} width={1100} height={1424} sizes="(max-width:700px) 92vw, 640px" />
        </div>
        {n > 1 && <>
          <button type="button" className="pk-nav prev" aria-label="Página anterior" onClick={() => go(-1)}>‹</button>
          <button type="button" className="pk-nav next" aria-label="Página siguiente" onClick={() => go(1)}>›</button>
        </>}
        <div className="pk-dots" aria-hidden="true">{pages.map((p, k) => <i key={p} className={k === i ? "on" : ""} />)}</div>
      </dialog>
    </div>
  );
}
