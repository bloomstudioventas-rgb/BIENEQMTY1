"use client";
import Link from "next/link";
import { useState } from "react";
import { CLINIC, MAYOREO_MIN, waLink } from "@/lib/data";
import { track } from "@/lib/track";
import { Arrow, Wa } from "./icons";

type Q = { id: string; q: string; opts: [string, string][] };
const QS: Q[] = [
  { id: "herrado", q: "¿Tu caballo está herrado?", opts: [["si", "Sí, herrado"], ["no", "No, ya está descalzo"], ["trans", "Lo estamos desherrando"]] },
  { id: "cojera", q: "¿Tiene cojera o molestias al caminar?", opts: [["mucha", "Sí, seguido"], ["poca", "A veces"], ["no", "No"]] },
  { id: "donde", q: "¿Dónde está tu caballo?", opts: [["mty", "En Monterrey o cerca"], ["mx", "En otra ciudad de México"], ["fuera", "Fuera de México"]] },
  { id: "busca", q: "¿Qué buscas?", opts: [["atender", "Que lo atiendan"], ["aprender", "Aprender a hacerlo yo"], ["ambos", "Las dos cosas"]] },
  { id: "cuantos", q: "¿Cuántos caballos tienes?", opts: [["1", "Uno"], ["2-5", "De 2 a 5"], ["6+", "6 o más"]] },
];
type Rec = { t: string; d: string; href: string; cta: string };

function recommend(a: Record<string, string>) {
  const out: Rec[] = [];
  const local = a.donde === "mty";
  const eval_: Rec = local
    ? { t: "Evaluación presencial", d: "Revisamos casco, aplomos y movimiento en persona, y hacemos el primer recorte con un plan claro.", href: "/citas", cta: "Agendar evaluación" }
    : { t: "Evaluación por videollamada", d: "Desde donde estés: revisamos videos, fotos y radiografías de tu caballo y te damos un plan.", href: "/citas", cta: "Agendar videollamada" };
  if (a.busca !== "aprender" || a.cojera === "mucha") out.push(eval_);
  if (a.busca !== "atender") {
    out.push({ t: `Clínica presencial · ${CLINIC.short}`, d: `Dos días de teoría y práctica con caballos reales (${CLINIC.place}). También hay planes en línea.`, href: "/clinicas", cta: "Ver la clínica" });
    out.push({ t: "Cursos en línea", d: "Aprende anatomía del casco y barefoot a tu ritmo, desde cualquier lugar.", href: "/academia", cta: "Ver cursos" });
  }
  out.push({ t: "Barefoot Essentials", d: a.cuantos === "6+" ? `Mineral para el casco. Con varios caballos te conviene el mayoreo, desde ${MAYOREO_MIN} costales.` : "Mineral para el casco que acompaña la transición y el mantenimiento.", href: "/tienda/barefoot-essentials", cta: "Ver el suplemento" });
  return out;
}

/** Test de 5 preguntas que recomienda el siguiente paso y abre WhatsApp con las respuestas. */
export default function Quiz() {
  const [i, setI] = useState(0);
  const [a, setA] = useState<Record<string, string>>({});
  const done = i >= QS.length;

  const pick = (id: string, v: string) => {
    const next = { ...a, [id]: v };
    setA(next);
    if (i === 0) track("test_inicio");
    if (i === QS.length - 1) track("test_fin", next);
    setI(i + 1);
  };

  if (done) {
    const recs = recommend(a);
    const label = (q: Q) => q.opts.find(o => o[0] === a[q.id])?.[1] ?? "";
    const msg = "Hola BieneqMty, hice el test de la página:\n" + QS.map(q => `• ${q.q} ${label(q)}`).join("\n") + `\nMe recomendó: ${recs[0].t}. ¿Me ayudan?`;
    return (
      <div className="quiz rv in">
        <span className="mono lime">Tu resultado</span>
        <h2 className="disp">Te recomendamos <span className="lime">{recs[0].t.toLowerCase()}.</span></h2>
        {a.cojera === "mucha" && <p className="qz-warn">Si la cojera es fuerte o repentina, consulta también a un veterinario. Nosotros trabajamos el casco y te diremos con claridad lo que observemos.</p>}
        <div className="qz-recs">
          {recs.map((r, j) => (
            <Link key={r.t} href={r.href} className={"qz-rec" + (j === 0 ? " main" : "")}>
              <span className="mono">{j === 0 ? "Primer paso" : "También te sirve"}</span><b>{r.t}</b><span>{r.d}</span><em>{r.cta} <Arrow /></em>
            </Link>
          ))}
        </div>
        <p className="qz-note">El cambio real del casco toma aproximadamente de 9 meses a 2 años según cada caballo; los primeros cambios se notan hacia los 3 meses.</p>
        <div className="qz-act">
          <a className="btn btn-lime" href={waLink(msg)} target="_blank" rel="noopener noreferrer"><Wa /> Enviar mis respuestas por WhatsApp</a>
          <button type="button" className="btn btn-line" onClick={() => { setA({}); setI(0); }}>Volver a empezar</button>
        </div>
      </div>
    );
  }

  const q = QS[i];
  return (
    <div className="quiz">
      <div className="qz-bar" aria-hidden="true"><i style={{ width: `${(i / QS.length) * 100}%` }} /></div>
      <span className="mono lime">Pregunta {i + 1} de {QS.length}</span>
      <h2 className="disp" key={q.id}>{q.q}</h2>
      <div className="qz-opts" role="group" aria-label={q.q}>
        {q.opts.map(([v, l]) => <button type="button" key={v} aria-pressed={a[q.id] === v} onClick={() => pick(q.id, v)}>{l}<Arrow /></button>)}
      </div>
      {i > 0 && <button type="button" className="qz-back" onClick={() => setI(i - 1)}>← Anterior</button>}
    </div>
  );
}
