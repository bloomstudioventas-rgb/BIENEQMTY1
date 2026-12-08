"use client";
import { useState } from "react";
import { TIERS } from "@/lib/data";
import { Arrow } from "./icons";
import { openCheckout } from "./ClinicCheckout";

export default function Tiers() {
  const [m, setM] = useState<"presencial" | "online">("presencial");
  const L = TIERS[m], pre = m === "online" ? "Online " : "";
  return (
    <>
      <div className="seg rv" role="group" aria-label="Modalidad">
        <button aria-pressed={m === "presencial"} onClick={() => setM("presencial")}>Presencial</button>
        <button aria-pressed={m === "online"} onClick={() => setM("online")}>En línea</button>
      </div>
      <div className={"tiers " + (L.length === 3 ? "n3" : "n2")}>
        {L.map(t => (
          <article key={t.n} className={"tier" + (t.hl ? " hl" : "")}>
            {t.hl && <span className="badge">Recomendado</span>}
            <span className="tg">{t.tg}</span>
            <h3>{pre}{t.n}</h3>
            <div className="pr">${t.p.toLocaleString("es-MX")}<small>MXN</small></div>
            <p className="d">{t.d}</p>
            <ul>{t.inc.map(i => <li key={i}>{i}</li>)}</ul>
            {t.lim && <p className="lim">{t.lim}</p>}
            <a className={"btn " + (t.hl ? "btn-lime" : "btn-ink")} href="#inscripcion"
              onClick={e => { e.preventDefault(); openCheckout((m === "presencial" ? "p-" : "o-") + t.n); }}>
              Reservar lugar <Arrow />
            </a>
          </article>
        ))}
      </div>
    </>
  );
}
