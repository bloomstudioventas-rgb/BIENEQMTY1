"use client";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { Foto } from "@/components/Foto";
import type { FotoKey } from "@/lib/photos";

type Item = { k: FotoKey; m: FotoKey; pos?: string; mpos?: string; tag: string; t: string; em: string; p: string; href: string; cta: string; alt: string };

const ITEMS: Item[] = [
  { k: "galeria/jose-recorte", m: "leccion/jose-escofina", pos: "50% 55%", mpos: "40% 50%", tag: "Recorte funcional", t: "Cada casco,", em: "a su ritmo.", p: "Evaluación completa y recorte barefoot conservador, en Monterrey.", href: "/citas", cta: "Agendar evaluación", alt: "José Manuel Luna recortando el casco de un caballo palomino" },
  { k: "galeria/clinica-carpa", m: "galeria/clinica-carpa", pos: "50% 50%", mpos: "62% 50%", tag: "Clínicas presenciales", t: "Aprende con el casco", em: "en la mano.", p: "Teoría por la mañana y práctica supervisada con caballos reales por la tarde.", href: "/clinicas", cta: "Ver clínicas", alt: "Alumnos de una clínica alrededor de un caballo palomino" },
  { k: "galeria/escofina-cerca", m: "leccion/escofina", pos: "50% 50%", mpos: "50% 55%", tag: "Herramientas", t: "Precisión en", em: "cada pasada.", p: "Escofinas, navajas, pinzas y limpiacascos para trabajar el casco como se debe.", href: "/tienda", cta: "Ver tienda", alt: "Escofina sobre un casco" },
  { k: "leccion/jose-caballo", m: "leccion/jose-sonrie", pos: "60% 40%", mpos: "40% 30%", tag: "Academia en línea", t: "Aprende el método", em: "a tu ritmo.", p: "Cursos en línea de anatomía del casco y barefoot, con lección gratis para empezar hoy.", href: "/academia", cta: "Ver cursos", alt: "José Manuel Luna junto a un caballo" },
  { k: "galeria/cascos-pie", m: "leccion/casco-apoyo", pos: "50% 65%", mpos: "50% 55%", tag: "Casos reales", t: "Cascos que vuelven", em: "a funcionar.", p: "Antes y después de caballos que hoy trabajan sin herradura.", href: "/casos", cta: "Ver casos", alt: "Cascos sin herradura apoyados en el piso" },
];
const MS = 6500;

/** Galería grande que cambia de foto sola: cada foto lleva a una parte del sitio. */
export default function Showcase() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [tick, setTick] = useState(0);
  const touch = useRef<number | null>(null);
  const n = ITEMS.length;
  const go = useCallback((to: number) => setI(((to % n) + n) % n), [n]);

  useEffect(() => {
    if (paused || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setTimeout(() => go(i + 1), MS);
    return () => clearTimeout(id);
  }, [i, paused, go]);

  const it = ITEMS[i];
  return (
    <section className={"show" + (paused ? " paused" : "")} aria-roledescription="carrusel" aria-label="Lo que hacemos"
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => { setPaused(false); setTick(t => t + 1); }}
      onFocus={() => setPaused(true)} onBlur={() => { setPaused(false); setTick(t => t + 1); }}
      onTouchStart={e => { touch.current = e.touches[0].clientX; }}
      onTouchEnd={e => { const s = touch.current; touch.current = null; if (s == null) return; const d = e.changedTouches[0].clientX - s; if (Math.abs(d) > 45) go(i + (d < 0 ? 1 : -1)); }}>
      <div className="show-ph">
        {ITEMS.map((x, j) => (
          <div key={x.k} className={"show-f" + (j === i ? " on" : "")} aria-hidden={j !== i}>
            <div className="d"><Foto k={x.k} alt={x.alt} fill sizes="100vw" quality={90} priority={j === 0} style={{ objectPosition: x.pos }} /></div>
            <div className="m"><Foto k={x.m} alt={x.alt} fill sizes="100vw" quality={90} style={{ objectPosition: x.mpos }} /></div>
          </div>
        ))}
      </div>
      <div className="wrap show-in">
        <div className="show-tx" key={i} aria-live="polite">
          <span className="mono lime">{String(i + 1).padStart(2, "0")} — {it.tag}</span>
          <h2 className="disp">{it.t} <span className="lime">{it.em}</span></h2>
          <p>{it.p}</p>
          <Link className="btn btn-lime" href={it.href}>{it.cta} →</Link>
        </div>
        <div className="show-nav">
          <div className="show-tabs" role="tablist" aria-label="Fotos">
            {ITEMS.map((x, j) => (
              <button key={x.k} type="button" role="tab" aria-selected={j === i} className={j === i ? "on" : j < i ? "done" : ""} onClick={() => go(j)}>
                <span className="mono">{String(j + 1).padStart(2, "0")}</span><b>{x.tag}</b><i key={j === i ? tick : -1} style={{ animationDuration: MS + "ms" }} />
              </button>
            ))}
          </div>
          <div className="show-arr">
            <button type="button" onClick={() => go(i - 1)} aria-label="Foto anterior">←</button>
            <button type="button" onClick={() => go(i + 1)} aria-label="Foto siguiente">→</button>
          </div>
        </div>
      </div>
    </section>
  );
}
