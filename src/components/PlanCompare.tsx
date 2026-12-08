"use client";
import { useEffect, useRef, useState } from "react";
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

function Tabla() {
  return (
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
  );
}

const W = 720; // ancho natural de la tabla

export default function PlanCompare() {
  const [open, setOpen] = useState(false);
  const [z, setZ] = useState(1);
  const [base, setBase] = useState(1);
  const box = useRef<HTMLButtonElement>(null);
  const fit = useRef<HTMLDivElement>(null);
  const dlg = useRef<HTMLDialogElement>(null);

  // En pantallas angostas la tabla se encoge completa, como una imagen.
  useEffect(() => {
    const b = box.current, f = fit.current;
    if (!open || !b || !f) return;
    const set = () => { const cs = getComputedStyle(b); const w = b.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight); f.style.setProperty("zoom", w < W ? String(w / W) : "1"); };
    set();
    const ro = new ResizeObserver(set); ro.observe(b);
    return () => ro.disconnect();
  }, [open]);

  const ver = () => { if (!matchMedia("(max-width:760px)").matches) return; setZ(1); setBase(Math.min(1, (window.innerWidth - 16) / W)); dlg.current?.showModal(); };
  const cerrar = () => dlg.current?.close();

  return (
    <div className="rv"><div className={"pcmp" + (open ? " open" : "")}>
      <button type="button" className="pcmp-t" aria-expanded={open} aria-controls="cmp-tabla" onClick={() => setOpen(o => !o)}>Comparar todos los planes</button>
      <div className="pcmp-sc" id="cmp-tabla" hidden={!open}>
        <button type="button" className="pcmp-pic" ref={box} onClick={ver} aria-label="Ver la tabla en grande">
          <div className="pcmp-fit" ref={fit}><Tabla /></div>
          <span className="pcmp-hint">Toca para ampliar</span>
        </button>
      </div>
      <dialog className="pcmp-z" ref={dlg} onClick={e => { if (e.target === dlg.current) cerrar(); }} aria-label="Comparar todos los planes">
        <div className="pcmp-zbar">
          <b>Comparar planes</b>
          <span>
            <button type="button" onClick={() => setZ(v => Math.max(1, +(v - .5).toFixed(2)))} aria-label="Alejar" disabled={z <= 1}>−</button>
            <button type="button" onClick={() => setZ(v => Math.min(3, +(v + .5).toFixed(2)))} aria-label="Acercar" disabled={z >= 3}>+</button>
            <button type="button" onClick={cerrar} aria-label="Cerrar">✕</button>
          </span>
        </div>
        <div className="pcmp-zsc"><div className="pcmp pcmp-zin" style={{ zoom: base * z }}><Tabla /></div></div>
        <p className="pcmp-zh">Desliza para moverte · usa + y − o pellizca para hacer zoom</p>
      </dialog>
    </div></div>
  );
}
