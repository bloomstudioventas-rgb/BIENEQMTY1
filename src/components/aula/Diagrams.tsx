import { hoofSVG } from "@/lib/hoof";
import type { InPart, Part } from "@/lib/lessons";

/* Diagramas didácticos de las lecciones. Coordenadas en el sistema del casco (vista solar, t = 1). */

type L = { p: Part; t: string; at: [number, number]; lx: number; ly: number };
const SOLE: L[] = [
  { p: "heels", t: "Talones y bulbos", at: [118, 72], lx: -30, ly: 70 },
  { p: "grooves", t: "Surcos colaterales", at: [140, 205], lx: -30, ly: 190 },
  { p: "frog", t: "Ranilla", at: [176, 235], lx: -30, ly: 300 },
  { p: "wall", t: "Pared", at: [31, 300], lx: -30, ly: 400 },
  { p: "bars", t: "Barras", at: [282, 174], lx: 430, ly: 110 },
  { p: "apex", t: "Ápice de la ranilla", at: [200, 306], lx: 430, ly: 215 },
  { p: "wl", t: "Línea blanca", at: [343, 330], lx: 430, ly: 310 },
  { p: "sole", t: "Suela", at: [270, 360], lx: 430, ly: 390 },
];

/** Vista solar con etiquetas. `focus` resalta partes. */
export function SoleDiagram({ focus = [], id = "sd" }: { focus?: Part[]; id?: string }) {
  const f = new Set(focus);
  const dim = f.size > 0;
  return (
    <svg className={"dg" + (dim ? " dim " + focus.map(p => "f-" + p).join(" ") : "")} viewBox="-275 30 925 410" role="img" aria-label={`Vista solar del casco${dim ? `, resaltando: ${SOLE.filter(l => f.has(l.p)).map(l => l.t).join(", ")}` : ""}`}>
      <g className="hoof real" dangerouslySetInnerHTML={{ __html: hoofSVG(1, { real: true, id }) }} />
      {SOLE.map(l => {
        const on = !dim || f.has(l.p), right = l.lx > 300;
        return (
          <g key={l.p} className={"lb" + (on ? " on" : "")}>
            <path d={`M${l.at[0]},${l.at[1]} L${right ? l.lx - 14 : l.lx + 14},${l.ly}`} />
            <circle cx={l.at[0]} cy={l.at[1]} r="5" />
            <text x={l.lx} y={l.ly + 6} textAnchor={right ? "start" : "end"}>{l.t}</text>
          </g>
        );
      })}
    </svg>
  );
}

type I = { p: InPart; t: string; at: [number, number]; lx: number; ly: number };
const SIDE: I[] = [
  { p: "p2", t: "Segunda falange", at: [205, 95], lx: 400, ly: 60 },
  { p: "cor", t: "Banda coronaria", at: [128, 150], lx: -20, ly: 120 },
  { p: "lam", t: "Láminas", at: [112, 235], lx: -20, ly: 215 },
  { p: "wall", t: "Pared", at: [82, 300], lx: -20, ly: 300 },
  { p: "p3", t: "Tercera falange", at: [175, 255], lx: -20, ly: 385 },
  { p: "sole", t: "Suela", at: [170, 336], lx: 170, ly: 410 },
  { p: "tendon", t: "Tendón flexor profundo", at: [282, 140], lx: 400, ly: 140 },
  { p: "nav", t: "Hueso navicular", at: [258, 236], lx: 400, ly: 220 },
  { p: "cush", t: "Cojinete digital", at: [300, 285], lx: 400, ly: 290 },
  { p: "frog", t: "Ranilla", at: [292, 332], lx: 400, ly: 365 },
];

/** Corte lateral simplificado del casco. */
export function SideDiagram({ focus = [] }: { focus?: InPart[] }) {
  const f = new Set(focus);
  const dim = f.size > 0;
  const on = (p: InPart) => (!dim || f.has(p) ? " on" : "");
  return (
    <svg className={"dg side" + (dim ? " dim" : "")} viewBox="-250 20 950 450" role="img" aria-label={`Corte lateral simplificado del casco${dim ? `, resaltando: ${SIDE.filter(l => f.has(l.p)).map(l => l.t).join(", ")}` : ""}`}>
      {/* cápsula */}
      <path className={"s-wall" + on("wall")} d="M140,140 L56,338 L318,338 Q340,300 326,262 L300,150 Z" />
      <path className={"s-lam" + on("lam")} d="M146,156 L80,322 L96,322 L160,162 Z" />
      <path className={"s-cor" + on("cor")} d="M128,132 Q215,112 304,140 L300,156 Q215,130 142,150 Z" />
      <path className={"s-sole" + on("sole")} d="M70,322 L300,322 L304,338 L58,338 Z" />
      <path className={"s-frog" + on("frog")} d="M250,322 Q290,300 318,322 L316,338 L246,338 Z" />
      <path className={"s-cush" + on("cush")} d="M240,250 Q300,236 320,270 Q326,312 292,314 Q250,316 240,300 Z" />
      {/* huesos */}
      <path className={"s-bone" + on("p2")} d="M168,40 L250,40 L262,150 Q215,166 160,152 Z" />
      <path className={"s-bone" + on("p3")} d="M160,162 Q215,176 262,160 L272,246 Q260,300 236,312 L92,316 Z" />
      <ellipse className={"s-bone" + on("nav")} cx="262" cy="232" rx="22" ry="13" transform="rotate(-25 262 232)" />
      <path className={"s-ten" + on("tendon")} d="M282,40 Q292,150 284,232 Q276,268 250,298" />
      {SIDE.map(l => {
        const r = l.lx > 300, c = l.lx > 100 && l.lx < 300;
        return (
          <g key={l.p} className={"lb" + (!dim || f.has(l.p) ? " on" : "")}>
            <path d={`M${l.at[0]},${l.at[1]} L${c ? l.lx : r ? l.lx - 14 : l.lx + 14},${c ? l.ly - 18 : l.ly}`} />
            <circle cx={l.at[0]} cy={l.at[1]} r="5" />
            <text x={l.lx} y={l.ly + 6} textAnchor={c ? "middle" : r ? "start" : "end"}>{l.t}</text>
          </g>
        );
      })}
      <text className="dg-note" x="200" y="445" textAnchor="middle">Esquema simplificado, no a escala</text>
    </svg>
  );
}

/** Mecanismo del casco: expansión de talones al apoyar. */
export function MechDiagram({ id = "md" }: { id?: string }) {
  return (
    <svg className="dg mech" viewBox="-200 -10 840 475" role="img" aria-label="Al apoyar, los talones se expanden hacia afuera y vuelven al levantar la pata">
      <g className="hoof real" dangerouslySetInnerHTML={{ __html: hoofSVG(1, { real: true, id }) }} />
      {[-1, 1].map(s => (
        <g key={s} className="arr">
          <path d={`M${200 + s * 150},120 L${200 + s * 230},120`} />
          <path d={`M${200 + s * 214},106 L${200 + s * 232},120 L${200 + s * 214},134`} />
        </g>
      ))}
      <g className="arr dn"><path d="M200,0 L200,60" /><path d="M186,44 L200,62 L214,44" /></g>
      <text className="dg-cap" x="-150" y="70">Al apoyar:</text>
      <text className="dg-cap2" x="-150" y="98">los talones se abren</text>
      <text className="dg-cap" x="430" y="70">Al levantar:</text>
      <text className="dg-cap2" x="430" y="98">vuelven a su lugar</text>
      <text className="dg-cap2" x="200" y="445" textAnchor="middle">La ranilla y el cojinete digital amortiguan el impacto</text>
    </svg>
  );
}
