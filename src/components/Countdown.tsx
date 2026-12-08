"use client";
import { useEffect, useState } from "react";
import { CLINIC } from "@/lib/data";

const parts = (ms: number) => {
  const s = Math.max(0, Math.floor(ms / 1000));
  return [Math.floor(s / 86400), Math.floor((s % 86400) / 3600), Math.floor((s % 3600) / 60), s % 60];
};
const LABELS = ["días", "horas", "min", "seg"];

/** Cuenta regresiva (por defecto, a la próxima clínica). Se oculta cuando llega la fecha. */
export default function Countdown({ compact, to = CLINIC.start, what = "la clínica" }: { compact?: boolean; to?: string; what?: string }) {
  const T = new Date(to).getTime();
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    const tick = () => setNow(Date.now());
    const id = setInterval(tick, 1000);
    const first = setTimeout(tick, 0);
    return () => { clearInterval(id); clearTimeout(first); };
  }, []);
  if (now !== null && now >= T) return null;
  const v = now === null ? null : parts(T - now);
  return (
    <div className={"cd" + (compact ? " cd-c" : "")} role="timer" aria-label={v ? `Faltan ${v[0]} días y ${v[1]} horas para ${what}` : `Cuenta regresiva para ${what}`}>
      {LABELS.map((l, i) => (
        <div key={l}><b>{v ? String(v[i]).padStart(2, "0") : "--"}</b><span>{l}</span></div>
      ))}
    </div>
  );
}
