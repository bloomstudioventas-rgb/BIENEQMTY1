"use client";
import { useEffect, useRef, useState } from "react";
import { CX, f, geo, hoofSVG, lerp, placeNails } from "@/lib/hoof";

const g0 = geo(0);
const STATES: [number, string, string][] = [
  [0, "Contraído", "Talones cerrados, ranilla delgada y sin contacto con el suelo. La herradura carga todo el peso en la muralla."],
  [0.12, "Despertando", "Alrededor del tercer mes empiezan a notarse los primeros cambios: la ranilla vuelve a tocar el suelo y recibe estímulo en cada pisada."],
  [0.38, "Expandiéndose", "Desde los 9 meses, aproximadamente, los talones se abren y la palma gana concavidad. El casco recupera su mecanismo natural."],
  [0.95, "Funcional", "Entre 9 meses y 2 años, según cada caballo: casco ancho, ranilla robusta y talones abiertos. El segundo corazón late de nuevo."],
];

const NS = "http://www.w3.org/2000/svg";
/** Copia atributos de b en a, recursivamente. Devuelve false si la estructura no coincide. */
function same(a: Element, b: Element): boolean {
  if (a.tagName !== b.tagName || a.children.length !== b.children.length) return false;
  for (let i = 0; i < a.children.length; i++) if (!same(a.children[i], b.children[i])) return false;
  return true;
}
function copy(a: Element, b: Element) {
  for (const { name, value } of Array.from(b.attributes)) if (a.getAttribute(name) !== value) a.setAttribute(name, value);
  for (const { name } of Array.from(a.attributes)) if (!b.hasAttribute(name)) a.removeAttribute(name);
  for (let i = 0; i < a.children.length; i++) copy(a.children[i], b.children[i]);
}
/** Actualiza el dibujo cambiando solo los atributos (sin recrear nodos) cuando la estructura es la misma. */
function patch(el: SVGGElement, html: string) {
  const next = document.createElementNS(NS, "g");
  next.innerHTML = html;
  // Los clavos los pone placeNails; se comparan sin ellos.
  next.querySelector("[data-nails]")?.replaceChildren(...Array.from(el.querySelector("[data-nails]")?.children ?? []).map(n => n.cloneNode()));
  // Se comparan y copian solo los hijos: el contenedor conserva su clase y su ref.
  const kids = el.children.length === next.children.length && Array.from(el.children).every((c, i) => same(c, next.children[i]));
  if (el.children.length && kids) Array.from(el.children).forEach((c, i) => copy(c, next.children[i]));
  else el.replaceChildren(...Array.from(next.childNodes));
}

export default function Transform() {
  const [v, setV] = useState(0);
  const hoof = useRef<SVGGElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const touched = useRef(false);
  const t = v / 100, g = geo(t);

  // Mientras se mueve, se dibuja sin filtros (rápido); al detenerse, con la textura completa.
  const idle = useRef(0);
  const first = useRef(true);
  useEffect(() => {
    const el = hoof.current;
    if (!el) return;
    const draw = (lite: boolean) => { patch(el, hoofSVG(t, { shoe: true, real: true, id: "tf", lite })); placeNails(el, t); };
    if (first.current) { first.current = false; draw(false); return; }
    draw(true);
    clearTimeout(idle.current);
    idle.current = window.setTimeout(() => draw(false), 180);
  }, [t]);
  useEffect(() => () => clearTimeout(idle.current), []);

  // Demostración automática una vez, al aparecer en pantalla.
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !svg.current) return;
    let raf = 0, to = 0;
    const io = new IntersectionObserver(es => {
      if (!es[0].isIntersecting) return;
      io.disconnect();
      let x = 0;
      const step = () => { if (touched.current) return; x += 1.2; setV(Math.min(x, 100)); if (x < 100) raf = requestAnimationFrame(step); };
      to = window.setTimeout(step, 500);
    }, { threshold: 0.5 });
    io.observe(svg.current);
    return () => { io.disconnect(); cancelAnimationFrame(raf); clearTimeout(to); };
  }, []);

  let s = STATES[0];
  for (const x of STATES) if (t >= x[0]) s = x;
  const mo = Math.round(t * 24); // la escala del control va de 0 a 24 meses
  const hy = g.heelY - lerp(56, 72, t) - 12, hh = g.hh;
  const r1 = Math.round((g.hh / g0.hh - 1) * 100), r2 = Math.round((g.fh / g0.fh - 1) * 100), r3 = Math.round(Math.min(1, t * 1.15) * 100);
  const tag = t < 0.12 ? "Herrado" : t >= 0.95 ? "Barefoot" : "En transición";

  return (
    <div className="tf">
      <div className="stage rv">
        <span className={"tag" + (t >= 0.95 ? " ok" : "")}>{tag}</span>
        <svg ref={svg} viewBox="-10 -10 420 460" role="img" aria-label="Casco que pasa de herrado a barefoot según el control deslizante">
          <g className="real" ref={hoof} />
          <g className="dim">
            <line x1={f(CX - hh)} y1={hy} x2={f(CX + hh)} y2={hy} />
            <line x1={f(CX - hh)} y1={hy - 7} x2={f(CX - hh)} y2={hy + 7} />
            <line x1={f(CX + hh)} y1={hy - 7} x2={f(CX + hh)} y2={hy + 7} />
            <text x={CX} y={hy - 10} textAnchor="middle">apertura de talones</text>
          </g>
        </svg>
        <div className="slider">
          <label htmlFor="rng" className="mono" style={{ display: "block", marginBottom: 2 }}>Tiempo en transición</label>
          <input id="rng" type="range" min="0" max="100" value={v} style={{ "--v": v + "%" } as React.CSSProperties}
            aria-valuetext={`Mes ${mo}, ${s[1]}`}
            onPointerDown={() => { touched.current = true; }}
            onKeyDown={() => { touched.current = true; }}
            onChange={e => setV(+e.target.value)} />
          <div className="ends"><span>Mes 0 · herrado</span><span>{mo === 1 ? "1 mes" : `${mo} meses`}</span><span>9 a 24 meses · barefoot</span></div>
        </div>
      </div>
      <div className="rv">
        <p className="state">{s[1]}</p>
        <p className="statep">{s[2]}</p>
        <div className="reads">
          <div><span>Apertura de talones</span><b>+{r1}%</b></div>
          <div><span>Ancho de ranilla</span><b>+{r2}%</b></div>
          <div><span>Contacto natural con el suelo</span><b>{r3}%</b></div>
        </div>
        <p className="note">Ilustración esquemática con fines educativos. Los tiempos son aproximados: el cambio real toma de 9 meses a 2 años según cada caballo. Los porcentajes describen el dibujo, no un caso clínico.</p>
      </div>
    </div>
  );
}
