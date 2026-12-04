"use client";
import { useState } from "react";
import { CLINIC, EXTRAS, TIERS, money, waLink } from "@/lib/data";
import { Wa } from "./icons";

const PLANS = [...TIERS.presencial.map(t => ({ ...t, m: "presencial" as const, k: "p-" + t.n })), ...TIERS.online.map(t => ({ ...t, m: "online" as const, k: "o-" + t.n }))];

/** Arma tu inscripción: plan + extras, con el total y el mensaje listo para WhatsApp. */
export default function Planner() {
  const [k, setK] = useState(PLANS.find(p => p.hl && p.m === "presencial")!.k);
  const [ex, setEx] = useState<string[]>([]);
  const [n, setN] = useState(1);
  const plan = PLANS.find(p => p.k === k)!;
  const pres = plan.m === "presencial";
  const extras = pres ? EXTRAS.filter(e => ex.includes(e.id)) : [];
  const each = plan.p + extras.reduce((a, e) => a + e.p, 0);
  const total = each * n;
  const name = (pres ? "" : "Online ") + plan.n;
  const msg = `Hola BieneqMty, quiero inscribirme a la ${CLINIC.name} (${CLINIC.dates}).\n• Plan: ${name} (${money(plan.p)})` +
    (extras.length ? `\n• Extras: ${extras.map(e => `${e.n} (${money(e.p)})`).join(", ")}` : "") +
    `\n• Personas: ${n}\n• Total estimado: ${money(total)}`;
  return (
    <div className="planner rv" id="inscripcion">
      <div className="pl-l">
        <span className="mono">Arma tu inscripción</span>
        <fieldset>
          <legend>1 · Plan</legend>
          <div className="pl-opts">
            {PLANS.map(p => (
              <label key={p.k} className={k === p.k ? "on" : ""}>
                <input type="radio" name="plan" checked={k === p.k} onChange={() => setK(p.k)} />
                <span><small>{p.m === "presencial" ? "Presencial" : "En línea"}</small><b>{p.n}</b></span>
                <em>{money(p.p)}</em>
              </label>
            ))}
          </div>
        </fieldset>
        <fieldset disabled={!pres}>
          <legend>2 · Extras {pres ? "(opcionales)" : "· solo en planes presenciales"}</legend>
          <div className="pl-opts two">
            {EXTRAS.map(e => (
              <label key={e.id} className={pres && ex.includes(e.id) ? "on" : ""}>
                <input type="checkbox" checked={pres && ex.includes(e.id)} onChange={ev => setEx(x => ev.target.checked ? [...x, e.id] : x.filter(i => i !== e.id))} />
                <span><b>{e.n}</b><small>{e.d}</small></span>
                <em>+{money(e.p)}</em>
              </label>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend>3 · Personas</legend>
          <div className="pl-n">
            <button type="button" onClick={() => setN(v => Math.max(1, v - 1))} aria-label="Una persona menos" disabled={n === 1}>−</button>
            <output aria-live="polite">{n}</output>
            <button type="button" onClick={() => setN(v => Math.min(10, v + 1))} aria-label="Una persona más">+</button>
          </div>
        </fieldset>
      </div>
      <aside className="pl-r" aria-live="polite">
        <span className="mono lime">Tu inscripción</span>
        <div><span>{name}</span><span>{money(plan.p)}</span></div>
        {extras.map(e => <div key={e.id}><span>{e.n}</span><span>{money(e.p)}</span></div>)}
        {n > 1 && <div><span>× {n} personas</span><span>{money(each)} c/u</span></div>}
        <div className="tot"><span>Total estimado</span><b>{money(total)}</b></div>
        <a className="btn btn-lime" href={waLink(msg)} target="_blank" rel="noopener noreferrer"><Wa /> Reservar por WhatsApp</a>
        <p>Se abre WhatsApp con tu selección lista. Confirmamos lugar y forma de pago contigo.</p>
      </aside>
    </div>
  );
}
