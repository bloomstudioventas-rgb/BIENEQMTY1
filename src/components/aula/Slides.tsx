"use client";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import type { Slide } from "@/lib/lessons";
import type { FotoKey } from "@/lib/photos";
import { Foto } from "../Foto";
import { MechDiagram, SideDiagram, SoleDiagram } from "./Diagrams";
import { toggleDone } from "./Progress";

/** Foto de fondo o lateral de una diapositiva. */
function Ph({ k, alt, pos, sizes = "(max-width:760px) 100vw, 50vw", eager }: { k: FotoKey; alt: string; pos?: string; sizes?: string; eager?: boolean }) {
  return <Foto k={k} alt={alt} fill sizes={sizes} priority={eager} style={{ objectPosition: pos ?? "50% 50%" }} />;
}

/** Foto con puntos numerados: al tocar un punto se resalta su explicación y al revés. */
function Hotspot({ s }: { s: Extract<Slide, { k: "hotspot" }> }) {
  const [on, setOn] = useState(0);
  return (
    <div className="sl-hs">
      <div className="ph">
        <Ph k={s.img} alt={s.alt} pos={s.pos} />
        {s.pins.map(([x, y, t], j) => (
          <button key={t} type="button" className={"pin" + (on === j ? " on" : "")} style={{ left: x + "%", top: y + "%" }} onClick={() => setOn(j)} onMouseEnter={() => setOn(j)} aria-label={t} aria-pressed={on === j}>{j + 1}</button>
        ))}
      </div>
      <div className="tx">
        <h2 className="sl-h">{s.title}</h2>
        <p className="lead">{s.body}</p>
        <ol>
          {s.pins.map(([, , t, d], j) => (
            <li key={t} className={on === j ? "on" : ""}><button type="button" onClick={() => setOn(j)} onMouseEnter={() => setOn(j)}><span>{j + 1}</span><b>{t}</b></button>{on === j && <p>{d}</p>}</li>
          ))}
        </ol>
      </div>
    </div>
  );
}

/** Una diapositiva. */
function View({ s, uid }: { s: Slide; uid: string }) {
  switch (s.k) {
    case "cover":
      return <div className="sl-cover"><span className="sl-kick">{s.kicker}</span><h2>{s.title}</h2><p>{s.sub}</p><i className="sl-mark" aria-hidden="true">BIENEQ ACADEMY</i></div>;
    case "hero":
      return (
        <div className="sl-hero">
          <div className="tx">
            <Image className="sl-logo" src="/logo.png" alt="BieneqMty" width={420} height={160} />
            <span className="sl-kick">{s.kicker}</span>
            <h2>{s.title}</h2>
            <p>{s.sub}</p>
            <ul className="sl-meta">{s.meta.map(m => <li key={m}>{m}</li>)}</ul>
          </div>
          <div className="ph"><Ph k={s.img} alt={s.alt} pos={s.pos} eager /><i className="sl-mark" aria-hidden="true">BIENEQ ACADEMY</i></div>
        </div>
      );
    case "coach":
      return (
        <div className="sl-coach">
          <div className="ph"><Ph k={s.img} alt={s.alt} pos={s.pos} /></div>
          <div className="tx">
            <span className="sl-kick">{s.title}</span>
            <h2>José Manuel Luna</h2>
            <p>{s.body}</p>
            <ul>{s.facts.map(([t, d]) => <li key={t}><b>{t}</b><span>{d}</span></li>)}</ul>
          </div>
        </div>
      );
    case "agenda":
      return (
        <div className="sl-agenda">
          <div className="tx"><h2 className="sl-h">{s.title}</h2><ol>{s.items.map((x, j) => <li key={x}><span>{String(j + 1).padStart(2, "0")}</span>{x}</li>)}</ol></div>
          <div className="ph"><Ph k={s.img} alt={s.alt} pos={s.pos} /></div>
        </div>
      );
    case "hotspot":
      return <Hotspot s={s} />;
    case "gallery":
      return (
        <div className="sl-pad sl-gal-w"><h2 className="sl-h">{s.title}</h2>
          <div className={"sl-gal n" + s.items.length}>{s.items.map(([k, t, d], j) => <figure key={k}><Ph k={k} alt={t + ": " + d} sizes="(max-width:760px) 33vw, 30vw" /><figcaption><span>{String(j + 1).padStart(2, "0")}</span><b>{t}</b><p>{d}</p></figcaption></figure>)}</div>
        </div>
      );
    case "key":
      return (
        <div className={"sl-key" + (s.img ? " img" : "")}>
          {s.img && <div className="bg"><Ph k={s.img} alt={s.alt ?? ""} pos={s.pos} sizes="100vw" /></div>}
          <span className="sl-q" aria-hidden="true">“</span><h2>{s.text}</h2>{s.sub && <p>{s.sub}</p>}
        </div>
      );
    case "points": {
      const body = <div className="sl-pad"><h2 className="sl-h">{s.title}</h2><div className={"sl-cards n" + s.items.length + (s.img ? " side" : "")}>{s.items.map(([t, d], i) => <div key={t}><span>{String(i + 1).padStart(2, "0")}</span><b>{t}</b><p>{d}</p></div>)}</div></div>;
      return s.img ? <div className="sl-split">{body}<div className="ph"><Ph k={s.img} alt={s.alt ?? ""} pos={s.pos} /></div></div> : body;
    }
    case "check": {
      const body = <div className="sl-pad"><h2 className="sl-h">{s.title}</h2><ul className={"sl-check" + (s.img ? " one" : "")}>{s.items.map(x => <li key={x}>{x}</li>)}</ul>{s.note && <p className="sl-note">{s.note}</p>}</div>;
      return s.img ? <div className="sl-split">{body}<div className="ph"><Ph k={s.img} alt={s.alt ?? ""} pos={s.pos} /></div></div> : body;
    }
    case "steps":
      return <div className="sl-pad"><h2 className="sl-h">{s.title}</h2><ol className={"sl-steps n" + s.items.length}>{s.items.map(([t, d]) => <li key={t}><b>{t}</b><p>{d}</p></li>)}</ol></div>;
    case "compare":
      return <div className="sl-pad"><h2 className="sl-h">{s.title}</h2><div className="sl-cmp">{[s.a, s.b].map(([t, xs], i) => <div key={t} className={i ? "b" : "a"}><b>{t}</b><ul>{xs.map(x => <li key={x}>{x}</li>)}</ul></div>)}</div></div>;
    case "photo":
      return <div className="sl-photo"><div className="ph"><Foto k={s.img} alt={s.alt} fill sizes="(max-width:900px) 100vw, 50vw" /></div><div className="tx"><h2 className="sl-h">{s.title}</h2><p>{s.body}</p></div></div>;
    case "sole":
      return <div className="sl-dg"><div className="tx"><h2 className="sl-h">{s.title}</h2><p>{s.body}</p></div><SoleDiagram focus={s.focus} id={uid} /></div>;
    case "side":
      return <div className="sl-dg"><div className="tx"><h2 className="sl-h">{s.title}</h2><p>{s.body}</p></div><SideDiagram focus={s.focus} /></div>;
    case "mech":
      return <div className="sl-dg"><div className="tx"><h2 className="sl-h">{s.title}</h2><p>{s.body}</p></div><MechDiagram id={uid} /></div>;
    case "next":
      return <div className="sl-key sl-next"><span className="sl-kick">{s.title}</span><h2>{s.body}</h2><Link className="btn btn-lime" href={s.href}>{s.cta} →</Link></div>;
  }
}

/**
 * Presentación interactiva de una lección: flechas del teclado, deslizar en el celular y pantalla completa.
 * Al llegar a la última diapositiva marca la lección como vista (fuera del modo muestra).
 */
export default function Slides({ slides, course, n, next, preview, end }: { slides: Slide[]; course: string; n: number; next?: string; preview?: boolean; end?: React.ReactNode }) {
  const [i, setI] = useState(0);
  const [dir, setDir] = useState(1);
  const box = useRef<HTMLDivElement>(null);
  const touch = useRef<number | null>(null);
  const uid = useId().replace(/:/g, "");
  const last = slides.length - 1;
  const go = useCallback((to: number) => {
    const v = Math.max(0, Math.min(last, to));
    setDir(v >= i ? 1 : -1);
    setI(v);
    if (v === last && !preview) toggleDone(course, n, true);
  }, [i, last, preview, course, n]);

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (t.closest("input,textarea,select,[contenteditable]")) return;
      if (e.key === "ArrowRight" || e.key === "PageDown") { e.preventDefault(); go(i + 1); }
      if (e.key === "ArrowLeft" || e.key === "PageUp") { e.preventDefault(); go(i - 1); }
    };
    addEventListener("keydown", key);
    return () => removeEventListener("keydown", key);
  }, [go, i]);

  const full = () => {
    const el = box.current;
    if (!el) return;
    if (document.fullscreenElement) document.exitFullscreen();
    else el.requestFullscreen?.().catch(() => {});
  };

  return (
    <div className="sl" ref={box}>
      <div className="sl-stage" onTouchStart={e => { touch.current = e.touches[0].clientX; }}
        onTouchEnd={e => { const s = touch.current; touch.current = null; if (s == null) return; const d = e.changedTouches[0].clientX - s; if (Math.abs(d) > 45) go(i + (d < 0 ? 1 : -1)); }}
        aria-roledescription="presentación" aria-label={`Diapositiva ${i + 1} de ${slides.length}`}>
        <div className={"sl-slide " + (dir > 0 ? "fwd" : "back")} key={i} aria-live="polite">
          <View s={slides[i]} uid={`${uid}-${i}`} />
        </div>
        <button type="button" className="sl-hit l" aria-label="Diapositiva anterior" onClick={() => go(i - 1)} disabled={i === 0} />
        <button type="button" className="sl-hit r" aria-label="Diapositiva siguiente" onClick={() => go(i + 1)} disabled={i === last} />
        <div className="sl-bar" aria-hidden="true"><i style={{ width: `${((i + 1) / slides.length) * 100}%` }} /></div>
      </div>
      <div className="sl-ctl">
        <button type="button" className="sl-b" onClick={() => go(i - 1)} disabled={i === 0} aria-label="Anterior">←</button>
        <div className="sl-dots" role="tablist" aria-label="Diapositivas">
          {slides.map((_, j) => <button key={j} type="button" role="tab" aria-selected={i === j} aria-label={`Ir a la diapositiva ${j + 1}`} onClick={() => go(j)} />)}
        </div>
        <span className="sl-n mono">{i + 1} / {slides.length}</span>
        {i < last
          ? <button type="button" className="sl-b go" onClick={() => go(i + 1)}>Siguiente →</button>
          : end ?? (next ? <Link className="sl-b go" href={next}>Siguiente lección →</Link> : <span className="sl-b ok">✓ Lección vista</span>)}
        <button type="button" className="sl-b fs" onClick={full} aria-label="Pantalla completa" title="Pantalla completa">⤢</button>
      </div>
    </div>
  );
}
