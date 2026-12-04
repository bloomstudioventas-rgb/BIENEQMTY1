"use client";
import { useState } from "react";
import { CLINIC, TIERS, money, waLink } from "@/lib/data";
import { Wa } from "./icons";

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
          <article key={t.n} className={"tier" + (t.hl ? " hl" : "")} data-tilt="4" data-glare="">
            {t.hl && <span className="badge">Recomendado</span>}
            <span className="tg">{t.tg}</span>
            <h3>{pre}{t.n}</h3>
            <div className="pr">${t.p.toLocaleString("es-MX")}<small>MXN</small></div>
            <p className="d">{t.d}</p>
            <ul>{t.inc.map(i => <li key={i}>{i}</li>)}</ul>
            {t.lim && <p className="lim">{t.lim}</p>}
            <a className={"btn " + (t.hl ? "btn-lime" : "btn-ink")} target="_blank" rel="noopener noreferrer"
              href={waLink(`Hola BieneqMty, quiero inscribirme a la ${CLINIC.name} (${CLINIC.dates}) en el plan ${pre}${t.n} (${money(t.p)}).`)}>
              <Wa /> Reservar lugar
            </a>
          </article>
        ))}
      </div>
    </>
  );
}
