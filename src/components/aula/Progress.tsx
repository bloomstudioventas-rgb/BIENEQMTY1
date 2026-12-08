"use client";
import Link from "next/link";
import { useSyncExternalStore } from "react";

/** Avance del alumno, guardado en este dispositivo. */
const KEY = "bq-progreso";
type Map = Record<string, number[]>;
const listeners = new Set<() => void>();
let cache: string | null = null, parsed: Map = {};
const read = (): Map => {
  const raw = typeof localStorage === "undefined" ? null : localStorage.getItem(KEY);
  if (raw !== cache) { cache = raw; try { parsed = raw ? JSON.parse(raw) : {}; } catch { parsed = {}; } }
  return parsed;
};
const write = (m: Map) => { localStorage.setItem(KEY, JSON.stringify(m)); listeners.forEach(l => l()); };
const sub = (l: () => void) => { listeners.add(l); addEventListener("storage", l); return () => { listeners.delete(l); removeEventListener("storage", l); }; };
const EMPTY: Map = {};
export const useProgress = () => useSyncExternalStore(sub, read, () => EMPTY);

export function toggleDone(course: string, n: number, done: boolean) {
  const m = { ...read() };
  const set = new Set(m[course] ?? []);
  if (done) set.add(n); else set.delete(n);
  m[course] = [...set].sort((a, b) => a - b);
  write(m);
}

export function ProgressBar({ course, total, dark }: { course: string; total: number; dark?: boolean }) {
  const done = (useProgress()[course] ?? []).filter(n => n >= 1 && n <= total).length;
  const pct = total ? Math.round((done / total) * 100) : 0;
  return (
    <div className={"au-prog" + (dark ? " dark" : "")}>
      <div className="au-bar" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label="Avance del curso"><i style={{ width: `${pct}%` }} /></div>
      <span className="mono">{done} de {total} lecciones · {pct}%</span>
    </div>
  );
}

/** Marca de completado junto a cada lección en el temario. */
export function Check({ course, n }: { course: string; n: number }) {
  const on = (useProgress()[course] ?? []).includes(n);
  return <span className={"au-ck" + (on ? " on" : "")} aria-label={on ? "Completada" : "Pendiente"}>{on ? "✓" : n}</span>;
}

/** Botón para continuar donde se quedó. */
export function Resume({ course, total }: { course: string; total: number }) {
  const done = useProgress()[course] ?? [];
  const next = Array.from({ length: total }, (_, i) => i + 1).find(n => !done.includes(n)) ?? 1;
  const started = done.length > 0;
  return <Link className="btn btn-lime" href={`/aula/${course}/${next}`}>{done.length >= total ? "Repasar el curso" : started ? `Continuar: lección ${next}` : "Empezar el curso"}</Link>;
}

export function DoneButton({ course, n, next }: { course: string; n: number; next?: string }) {
  const on = (useProgress()[course] ?? []).includes(n);
  return (
    <div className="au-done">
      <button type="button" className={"btn " + (on ? "btn-line" : "btn-ink")} aria-pressed={on} onClick={() => toggleDone(course, n, !on)}>
        {on ? "✓ Lección completada" : "Marcar como completada"}
      </button>
      {on && next && <Link className="btn btn-lime" href={next}>Siguiente lección →</Link>}
    </div>
  );
}

/** Aviso de curso terminado, con el siguiente paso. */
export function Finished({ course, total, title, next }: { course: string; total: number; title: string; next?: [string, string] }) {
  const done = (useProgress()[course] ?? []).filter(n => n >= 1 && n <= total).length;
  if (done < total) return null;
  return (
    <div className="au-fin" role="status">
      <span className="au-fin-i" aria-hidden="true">✓</span>
      <div><b>¡Terminaste {title}!</b><p>Repasa las lecciones cuando quieras. Tu siguiente paso:</p></div>
      <div className="row">
        {next && <Link className="btn btn-lime" href={next[0]}>{next[1]} →</Link>}
        <Link className="btn btn-line" href="/clinicas">Practicar en una clínica</Link>
      </div>
    </div>
  );
}
