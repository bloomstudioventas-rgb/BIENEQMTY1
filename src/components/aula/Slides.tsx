"use client";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import type { Slide } from "@/lib/lessons";
import type { FotoKey } from "@/lib/photos";
import { Foto } from "../Foto";
import { MechDiagram, SideDiagram, SoleDiagram } from "./Diagrams";
import { toggleDone } from "./Progress";

/** Foto de fondo o lateral de una diapositiva. */
function Ph({ k, alt, pos, sizes = "(max-width:760px) 100vw, 50vw", eager }: { k: FotoKey; alt: string; pos?: string; sizes?: string; eager?: boolean }) {
  return <Foto k={k} alt={alt} fill sizes={sizes} priority={eager} style={{ objectPosition: pos ?? "50% 50%" }} />;
}

/** Trazo a mano alzada alrededor de un punto (coordenadas en % de una foto cuadrada). */
function loop(x: number, y: number, r: number, seed = 1) {
  const pts: string[] = [];
  for (let k = 0; k <= 30; k++) {
    const a = -2 + (k / 30) * Math.PI * 2.25;
    const rr = r * (1 + 0.08 * Math.sin(seed * 2.3 + k * 1.3));
    pts.push(`${(x + rr * Math.cos(a)).toFixed(2)},${(y + rr * 0.86 * Math.sin(a)).toFixed(2)}`);
  }
  return "M" + pts.join(" L");
}

/** Capa de trazos dibujados sobre una foto cuadrada. */
function Ink({ marks }: { marks: { x: number; y: number; r: number; seed: number; tone?: "ok" | "no" }[] }) {
  return (
    <svg className="ink" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      {marks.map(m => <path key={`${m.x}-${m.y}-${m.seed}`} className={m.tone ?? ""} d={loop(m.x, m.y, m.r, m.seed)} pathLength={1} />)}
    </svg>
  );
}

/** Foto con puntos numerados: al tocar un punto se dibuja un trazo a su alrededor y se muestra su explicación. */
function Hotspot({ s }: { s: Extract<Slide, { k: "hotspot" }> }) {
  const [on, setOn] = useState(0);
  const p = s.pins[on];
  return (
    <div className="sl-hs">
      <div className="ph sq">
        <Ph k={s.img} alt={s.alt} pos={s.pos} />
        <Ink key={on} marks={[{ x: p[0], y: p[1], r: p[4] ?? 8, seed: on + 1 }]} />
        {s.pins.map(([x, y, t], j) => (
          <button key={t} type="button" className={"pin" + (on === j ? " on" : "")} style={{ left: x + "%", top: y + "%" }} onClick={() => setOn(j)} onMouseEnter={() => setOn(j)} aria-label={t} aria-pressed={on === j}>{j + 1}</button>
        ))}
        <span className="ph-tag mono" aria-hidden="true">Lám. · {String(on + 1).padStart(2, "0")} {p[2]}</span>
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

/** Rayos X: se desliza sobre la foto real para ver un esquema de lo que hay dentro del casco. */
function Xray({ s }: { s: Extract<Slide, { k: "xray" }> }) {
  const [v, setV] = useState(55);
  return (
    <div className="sl-hs sl-xr">
      <div className="ph sq xr sl-noswipe">
        <Foto k={s.img} alt={s.alt} fill sizes="(max-width:760px) 100vw, 45vw" />
        <div className="xr-top" style={{ clipPath: `inset(0 0 0 ${v}%)` }} aria-hidden="true">
          <Foto k={s.img} alt="" fill sizes="(max-width:760px) 100vw, 45vw" className="xr-img" />
          <svg viewBox="0 0 100 100" preserveAspectRatio="none">
            <path className="xr-cush" d="M18,36 C24,33 30,37 31,44 L31,54 C30,60 24,64 18,62 C14,56 14,42 18,36 Z" />
            <path className="xr-p3" d="M30,38 C40,31 62,29 74,35 C81,40 82,52 77,60 C70,67 52,68 38,64 C33,62 31,58 33,55 C37,52 37,45 33,43 C30,42 29,40 30,38 Z" />
            <ellipse className="xr-nav" cx="31" cy="49" rx="2.6" ry="8.5" />
          </svg>
        </div>
        <div className="xr-line" style={{ left: v + "%" }} aria-hidden="true"><span>‹ ›</span></div>
        <span className="xr-l mono" aria-hidden="true">Foto</span><span className="xr-r mono" aria-hidden="true">Por dentro</span>
        <input type="range" min={0} max={100} value={v} onChange={e => setV(Number(e.target.value))} aria-label="Desliza para ver el casco por dentro" />
      </div>
      <div className="tx">
        <span className="sl-kick">Modo rayos X</span>
        <h2 className="sl-h">{s.title}</h2>
        <p className="lead">{s.body}</p>
        <ul className="xr-key">
          <li><i className="p3" />Tercera falange: el hueso del casco</li>
          <li><i className="xn" />Hueso navicular</li>
          <li><i className="cush" />Cojinete digital, sobre la ranilla</li>
        </ul>
        <p className="xr-note mono">Esquema aproximado sobre una foto real. No es una radiografía.</p>
      </div>
    </div>
  );
}

/** Examen: el alumno toca en la foto la parte que se le pide. */
function Tap({ s }: { s: Extract<Slide, { k: "tap" }> }) {
  const [qi, setQi] = useState(0);
  const [g, setG] = useState<{ x: number; y: number; ok: boolean } | null>(null);
  const [score, setScore] = useState<boolean[]>([]);
  const end = score.length === s.q.length && !g;
  const [t, x, y, r] = s.q[Math.min(qi, s.q.length - 1)];
  const hit = (e: React.MouseEvent<HTMLDivElement>) => {
    if (g || end) return;
    const b = e.currentTarget.getBoundingClientRect();
    const px = ((e.clientX - b.left) / b.width) * 100, py = ((e.clientY - b.top) / b.height) * 100;
    const ok = Math.hypot(px - x, py - y) <= r;
    setG({ x: px, y: py, ok });
    setScore(sc => [...sc, ok]);
  };
  const reveal = () => { if (!g && !end) { setG({ x: -50, y: -50, ok: false }); setScore(sc => [...sc, false]); } };
  const nextQ = () => { setG(null); setQi(q => q + 1); };
  const again = () => { setG(null); setQi(0); setScore([]); };
  const good = score.filter(Boolean).length;
  return (
    <div className="sl-hs sl-tap">
      <div className={"ph sq tap" + (g || end ? "" : " live")} onClick={hit} role="presentation">
        <Ph k={s.img} alt={s.alt} />
        {g && <Ink key={qi} marks={[{ x, y, r: r * 0.9, seed: qi + 3, tone: "ok" }]} />}
        {g && g.x >= 0 && <i className={"tap-dot " + (g.ok ? "ok" : "no")} style={{ left: g.x + "%", top: g.y + "%" }} aria-hidden="true" />}
        {!g && !end && <span className="ph-tag mono">Toca la foto</span>}
      </div>
      <div className="tx" aria-live="polite">
        <span className="sl-kick">Examen · {end ? "resultado" : `pregunta ${qi + 1} de ${s.q.length}`}</span>
        <h2 className="sl-h">{s.title}</h2>
        {end ? (
          <div className="tap-end">
            <b className="tap-score">{good}<small>/{s.q.length}</small></b>
            <p className="lead">{good === s.q.length ? "Perfecto. Ya ubicas cada parte en un casco real." : good >= s.q.length / 2 ? "Muy bien. Repasa las que fallaste y vuelve a intentarlo." : "Vale la pena repasar. Regresa a las diapositivas anteriores y vuelve a intentarlo."}</p>
            <button type="button" className="sl-b" onClick={again}>Repetir ↺</button>
          </div>
        ) : (
          <>
            <p className="tap-q">Toca: <b>{t}</b></p>
            {g ? (
              <>
                <p className={"tap-msg " + (g.ok ? "ok" : "no")}>{g.ok ? "✓ ¡Correcto!" : g.x < 0 ? "Aquí está, marcado en la foto." : "Casi. Está donde ves el trazo."}</p>
                <button type="button" className="sl-b go" onClick={nextQ}>{qi + 1 < s.q.length ? "Siguiente pregunta →" : "Ver resultado →"}</button>
              </>
            ) : (
              <>
                <p className="lead">{s.body}</p>
                <button type="button" className="sl-b" onClick={reveal}>Mostrar la respuesta</button>
              </>
            )}
          </>
        )}
        <div className="tap-track" aria-hidden="true">{s.q.map((_, j) => <i key={j} className={score[j] === undefined ? "" : score[j] ? "ok" : "no"} />)}</div>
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
    case "xray":
      return <Xray s={s} />;
    case "tap":
      return <Tap s={s} />;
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

const titleOf = (s: Slide) => s.k === "key" ? s.text : s.title;
const imgOf = (s: Slide): FotoKey | undefined => s.k === "gallery" ? s.items[0][0] : "img" in s ? s.img : undefined;
const KIND: Partial<Record<Slide["k"], string>> = { sole: "Esquema", side: "Esquema", mech: "Mecanismo", steps: "Pasos", compare: "Comparación", points: "Claves", check: "Lista", key: "Idea clave", cover: "Portada", next: "Siguiente" };
const ACTIVE: Slide["k"][] = ["hotspot", "xray", "tap"];

/* Última diapositiva vista de cada lección, guardada en este dispositivo. */
const SKEY = "bq-diapositiva";
const sls = new Set<() => void>();
const readPos = (): Record<string, number> => { try { return JSON.parse(localStorage.getItem(SKEY) || "{}"); } catch { return {}; } };
let posRaw = "";
let posCache: Record<string, number> = {};
const posSnap = () => { const r = localStorage.getItem(SKEY) || ""; if (r !== posRaw) { posRaw = r; posCache = readPos(); } return posCache; };
const savePos = (k: string, v: number) => { localStorage.setItem(SKEY, JSON.stringify({ ...readPos(), [k]: v })); sls.forEach(l => l()); };
const subPos = (l: () => void) => { sls.add(l); return () => { sls.delete(l); }; };
const NOPOS: Record<string, number> = {};

/**
 * Presentación interactiva de una lección: flechas del teclado, deslizar en el celular, índice y pantalla completa.
 * Recuerda la última diapositiva vista y marca la lección como vista al llegar al final (fuera del modo muestra).
 */
export default function Slides({ slides, course, n, next, preview, end, sync }: { slides: Slide[]; course: string; n: number; next?: string; preview?: boolean; end?: React.ReactNode; sync?: { at: number; seek: (j: number) => void } }) {
  const [i, setI] = useState(0);
  const [dir, setDir] = useState(1);
  /* Modo video: la diapositiva sigue al video (ajuste de estado durante el render, sin efectos). */
  const [lastAt, setLastAt] = useState(sync?.at);
  if (sync && sync.at !== lastAt) {
    setLastAt(sync.at);
    setDir(sync.at >= i ? 1 : -1);
    setI(Math.min(sync.at, slides.length - 1));
  }
  const [idx, setIdx] = useState(false);
  const [hideResume, setHideResume] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const touch = useRef<number | null>(null);
  const uid = useId().replace(/:/g, "");
  const last = slides.length - 1;
  const pk = `${course}-${n}`;
  const saved = useSyncExternalStore(subPos, posSnap, () => NOPOS)[pk] ?? 0;
  const go = useCallback((to: number) => {
    const v = Math.max(0, Math.min(last, to));
    setDir(v >= i ? 1 : -1);
    setI(v);
    setIdx(false);
    sync?.seek(v);
    if (!preview) { savePos(pk, v); if (v === last) toggleDone(course, n, true); }
  }, [i, last, preview, course, n, pk, sync]);

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (t.closest("input,textarea,select,[contenteditable]")) return;
      if (!box.current?.isConnected || box.current.closest("details:not([open])")) return;
      if (e.key === "Escape") setIdx(false);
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
  const active = ACTIVE.includes(slides[i].k);
  const resume = !sync && !preview && !hideResume && i === 0 && saved > 0 && saved <= last;

  return (
    <div className={"sl c-" + course} ref={box}>
      <div className="sl-stage" onTouchStart={e => { touch.current = (e.target as HTMLElement).closest(".sl-noswipe,.sl-idx") ? null : e.touches[0].clientX; }}
        onTouchEnd={e => { const s = touch.current; touch.current = null; if (s == null) return; const d = e.changedTouches[0].clientX - s; if (Math.abs(d) > 45) go(i + (d < 0 ? 1 : -1)); }}
        aria-roledescription="presentación" aria-label={`Diapositiva ${i + 1} de ${slides.length}`}>
        <div className={"sl-slide " + (dir > 0 ? "fwd" : "back")} key={i} aria-live="polite">
          <View s={slides[i]} uid={`${uid}-${i}`} />
        </div>
        {i < last && <div className="sl-pre" aria-hidden="true" inert><View s={slides[i + 1]} uid={`${uid}-p${i + 1}`} /></div>}
        {!active && <button type="button" className="sl-hit l" aria-label="Diapositiva anterior" onClick={() => go(i - 1)} disabled={i === 0} />}
        {!active && <button type="button" className="sl-hit r" aria-label="Diapositiva siguiente" onClick={() => go(i + 1)} disabled={i === last} />}
        {resume && (
          <div className="sl-resume">
            <button type="button" onClick={() => go(saved)}>↺ Seguir donde te quedaste · diapositiva {saved + 1}</button>
            <button type="button" className="x" onClick={() => setHideResume(true)} aria-label="Empezar desde el inicio">✕</button>
          </div>
        )}
        {idx && (
          <div className="sl-idx" role="dialog" aria-label="Índice de la lección">
            <div className="sl-idx-h"><span className="mono">Índice · {slides.length} diapositivas</span><button type="button" onClick={() => setIdx(false)} aria-label="Cerrar índice">✕</button></div>
            <ol>
              {slides.map((x, j) => {
                const im = imgOf(x);
                return (
                  <li key={j}>
                    <button type="button" className={j === i ? "on" : ""} onClick={() => go(j)} aria-current={j === i ? "step" : undefined}>
                      <span className="th">{im ? <Foto k={im} alt="" fill sizes="160px" /> : <em>{String(j + 1).padStart(2, "0")}<small className="mono">{KIND[x.k] ?? ""}</small></em>}</span>
                      <span className="tt"><small className="mono">{String(j + 1).padStart(2, "0")}</small>{titleOf(x)}</span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>
        )}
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
        <button type="button" className={"sl-b fs" + (idx ? " on" : "")} onClick={() => setIdx(v => !v)} aria-label="Índice de diapositivas" aria-expanded={idx} title="Índice">☰</button>
        <button type="button" className="sl-b fs" onClick={full} aria-label="Pantalla completa" title="Pantalla completa">⤢</button>
      </div>
    </div>
  );
}
