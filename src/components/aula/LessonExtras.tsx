"use client";
import Link from "next/link";
import { useSyncExternalStore } from "react";

/* Ejercicio con casillas y notas personales de cada lección, guardados en este dispositivo. */
const KEY = "bq-aula-notas";
type Store = Record<string, { ex?: number[]; note?: string }>;
const ls = new Set<() => void>();
let raw: string | null = null, data: Store = {};
const read = (): Store => {
  const r = localStorage.getItem(KEY);
  if (r !== raw) { raw = r; try { data = r ? JSON.parse(r) : {}; } catch { data = {}; } }
  return data;
};
const write = (k: string, v: Store[string]) => { localStorage.setItem(KEY, JSON.stringify({ ...read(), [k]: { ...read()[k], ...v } })); ls.forEach(l => l()); };
const sub = (l: () => void) => { ls.add(l); return () => { ls.delete(l); }; };
const EMPTY: Store = {};
const useStore = () => useSyncExternalStore(sub, read, () => EMPTY);

export function Exercise({ id, t, steps }: { id: string; t: string; steps: string[] }) {
  const done = useStore()[id]?.ex ?? [];
  const all = done.length >= steps.length;
  return (
    <section className="lx-card lx-ex">
      <span className="mono">Ejercicio de observación</span>
      <h2>{t}</h2>
      <ul>
        {steps.map((s, j) => {
          const on = done.includes(j);
          return (
            <li key={s}>
              <label className={on ? "on" : ""}>
                <input type="checkbox" checked={on} onChange={e => write(id, { ex: e.target.checked ? [...done, j] : done.filter(x => x !== j) })} />
                <span>{s}</span>
              </label>
            </li>
          );
        })}
      </ul>
      {all && <p className="lx-ok">✓ Ejercicio completado. Guarda tus fotos y notas en la carpeta de tu caballo.</p>}
      <Link className="lx-ficha" href="/academia/ficha" target="_blank">↓ Ficha de seguimiento para imprimir (PDF)</Link>
    </section>
  );
}

export function Notes({ id }: { id: string }) {
  const note = useStore()[id]?.note ?? "";
  return (
    <section className="lx-card lx-notes">
      <span className="mono">Tus notas</span>
      <label htmlFor={`nt-${id}`} className="lx-h">Lo que observaste en tu caballo</label>
      <textarea id={`nt-${id}`} value={note} rows={5} placeholder="Escribe aquí tus observaciones, dudas o fechas. Se guardan en este dispositivo." onChange={e => write(id, { note: e.target.value })} />
      <small>{note ? "Guardado automáticamente" : "Se guarda solo mientras escribes"}</small>
    </section>
  );
}
