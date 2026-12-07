"use client";
import { useEffect, useState } from "react";
import { CX, geo, hoofSVG } from "@/lib/hoof";

const G1 = geo(1);
const PARTS = [
  { k: "frog", n: "Ranilla", d: "Amortigua el impacto y, al comprimirse en cada pisada, ayuda a bombear la sangre de regreso hacia arriba. Por eso le llaman el segundo corazón.", a: [CX + 16, G1.heelY + 95], side: 1, y: G1.heelY + 40 },
  { k: "wall", n: "Muralla", d: "La capa córnea exterior. Soporta y reparte el peso del caballo, y crece alrededor de un centímetro al mes.", a: [CX + G1.halfW - 6, G1.midY + 30], side: 1, y: G1.midY + 45 },
  { k: "wl", n: "Línea blanca", d: "La unión entre muralla y palma. Si se abre, entran bacterias y hongos: es la primera señal de que algo no anda bien.", a: [CX + 96, G1.toeY - 46], side: 1, y: G1.toeY - 20 },
  { k: "sole", n: "Palma", d: "Protege las estructuras internas del pie. Una palma gruesa y cóncava es señal de un casco sano.", a: [CX - 92, G1.midY + 60], side: -1, y: G1.midY + 95 },
  { k: "bars", n: "Barras", d: "Prolongación de la muralla hacia adentro, junto a la ranilla. Dan estabilidad y soporte a los talones.", a: [CX - 86, G1.heelY + 62], side: -1, y: G1.heelY + 90 },
  { k: "heels", n: "Talones", d: "Reciben la primera fase del impacto. Talones abiertos y glomos sanos significan un casco que funciona como debe.", a: [CX - 66, G1.heelY - 36], side: -1, y: G1.heelY - 40 },
];
const HOOF = hoofSVG(1, { real: true, id: "hp" });
const BEAT = "l8 -4 l6 4 h14 l6 -16 l8 32 l6 -22 l5 6";
const ECG = "M0 18 " + [0, 210, 420, 630].map(x => `H${x + 80} ${BEAT} H${x + 210}`).join(" ");
const pad = (i: number) => String(i + 1).padStart(2, "0");

export default function HeroPlate() {
  const [k, setK] = useState("frog");
  const [auto, setAuto] = useState(true);
  const [mobile, setMobile] = useState(false);
  const i = PARTS.findIndex(p => p.k === k), p = PARTS[i];
  const pick = (key: string) => { setAuto(false); setK(key); };

  useEffect(() => {
    const mq = matchMedia("(max-width:980px)");
    const fit = () => setMobile(mq.matches);
    fit();
    mq.addEventListener("change", fit);
    return () => mq.removeEventListener("change", fit);
  }, []);

  useEffect(() => {
    if (!auto || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setK(cur => PARTS[(PARTS.findIndex(x => x.k === cur) + 1) % PARTS.length].k), 3800);
    return () => clearInterval(id);
  }, [auto]);

  const vb = mobile ? "-8 20 416 410" : "-140 15 680 440";
  return (
    <div className="plate">
      <div className="plate-art" style={{ "--oy": mobile ? "58.5%" : "55.7%" } as React.CSSProperties}>
        {/* Capas animadas aparte: el navegador las mueve sin volver a dibujar el casco en cada cuadro. */}
        <svg className="pa-ring" viewBox={vb} aria-hidden="true">
          <ellipse cx="200" cy="255" rx="200" ry="200" fill="none" stroke="rgba(62,224,122,.5)" strokeWidth="1.5" />
        </svg>
        <div className="pa-beat">
          <svg viewBox={vb} data-a={k} aria-hidden="true"
            onClick={e => { const el = (e.target as Element).closest("[data-p]"); if (el) pick(el.getAttribute("data-p")!); }}>
            <g className="real hit" dangerouslySetInnerHTML={{ __html: HOOF }} />
          </svg>
        </div>
      <svg className="pa-lbl" viewBox={vb} role="img" aria-label="Lámina anatómica interactiva del casco visto desde abajo">
        <g>
          {PARTS.map((q, j) => {
            const lx = q.side < 0 ? -30 : 430, tx = q.side < 0 ? -40 : 440, mx = q.side < 0 ? lx + 20 : lx - 20;
            return (
              <g key={q.k} className={"lbl" + (q.k === k ? " on" : "")} tabIndex={0} role="button" aria-label={q.n}
                onMouseEnter={() => pick(q.k)} onClick={() => pick(q.k)}
                onKeyDown={e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(q.k); } }}>
                <line x1={q.a[0]} y1={q.a[1]} x2={mx} y2={q.y} /><line x1={mx} y1={q.y} x2={lx} y2={q.y} />
                <circle cx={q.a[0]} cy={q.a[1]} r="6" />
                <text x={tx} y={q.y + 5} textAnchor={q.side < 0 ? "end" : "start"}>{pad(j)} {q.n}</text>
              </g>
            );
          })}
        </g>
      </svg>
      </div>
      <div className="part-card" aria-live="polite">
        <div className="mono lime">{pad(i)} / 06</div>
        <b className="pc-n">{p.n}</b>
        <p>{p.d}</p>
      </div>
      <div className="chips">
        {PARTS.map((q, j) => <button key={q.k} className={q.k === k ? "on" : undefined} onClick={() => pick(q.k)}>{pad(j)} {q.n}</button>)}
      </div>
      <div className="ecg" aria-label="Ritmo de referencia: un caballo en reposo late entre 28 y 44 veces por minuto">
        <div className="ecg-w" aria-hidden="true"><svg className="ecg-t" viewBox="0 0 840 36" preserveAspectRatio="none"><path d={ECG} /></svg></div>
        <div><b>≈ 36</b><small>lpm en reposo</small></div>
      </div>
      <div className="plate-cap mono"><span>Lámina 01 · Vista solar, mano izquierda</span><span>Toca cada parte</span></div>
    </div>
  );
}
