import { STATS } from "@/lib/data";

/** Cifras con contador animado (lo activa Reveals con [data-c]). */
export default function Stats() {
  return (
    <div className="stats s5 rv">
      {STATS.map(([n, s, t, d]) => (
        <div className="stat" key={t}><b data-c={n} data-s={s || undefined}>0</b><span>{t}</span><small>{d}</small></div>
      ))}
    </div>
  );
}
