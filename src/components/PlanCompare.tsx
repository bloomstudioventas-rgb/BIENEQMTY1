"use client";
import { useState } from "react";
/** Tabla para comparar los cinco planes de la clínica de un vistazo. */
const COLS = ["Oyente", "Practicante", "Esencial", "Participativo", "VIP"];
const Y = "✓", N = "—";
const ROWS: [string, string[]][] = [
  ["Teoría del sábado en vivo", [Y, Y, Y, Y, Y]],
  ["Teoría del domingo en vivo", [Y, Y, N, Y, Y]],
  ["Observar prácticas con caballos", [Y, Y, N, N, N]],
  ["Práctica propia con caballos", [N, Y, N, N, N]],
  ["Preguntas al instructor", ["En persona", "En persona", N, "En bloques", "En bloques"]],
  ["Grabaciones", [N, N, N, "7 días", "30 días"]],
  ["Manual digital Bieneq", [Y, Y, N, Y, Y]],
  ["Comida y coffee break", [Y, Y, N, N, N]],
  ["Constancia", [Y, Y, N, N, "Digital"]],
  ["Seguimiento posterior", [N, "Grupo", N, N, "Sesión grupal"]],
  ["Revisión educativa de un caso", [N, N, N, N, Y]],
];

export default function PlanCompare() {
  const [open, setOpen] = useState(false);
  return (
    <div className="rv"><div className={"pcmp" + (open ? " open" : "")}>
      <button type="button" className="pcmp-t" aria-expanded={open} aria-controls="cmp-tabla" onClick={() => setOpen(o => !o)}>Comparar todos los planes</button>
      <div className="pcmp-sc" id="cmp-tabla" hidden={!open}>
        <table>
          <thead>
            <tr><th scope="col"><span className="sr">Incluye</span></th><th scope="colgroup" colSpan={2} className="g">Presencial</th><th scope="colgroup" colSpan={3} className="g">En línea</th></tr>
            <tr><th scope="col" /> {COLS.map(c => <th key={c} scope="col">{c}</th>)}</tr>
          </thead>
          <tbody>
            {ROWS.map(([r, v]) => (
              <tr key={r}><th scope="row">{r}</th>{v.map((x, i) => <td key={i} className={x === Y ? "y" : x === N ? "n" : ""}>{x === N ? <span aria-label="No incluido">—</span> : x === Y ? <span aria-label="Incluido">✓</span> : x}</td>)}</tr>
            ))}
          </tbody>
        </table>
      </div>
    </div></div>
  );
}
