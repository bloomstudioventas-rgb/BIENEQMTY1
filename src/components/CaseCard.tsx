import Compare from "./Compare";
import type { Case } from "@/lib/data";

/** Caso antes / después con su ficha (solo los datos que existan). */
export default function CaseCard({ c, full }: { c: Case; full?: boolean }) {
  const rows = ([["Caballo", c.horse], ["Lugar", c.place], ["Problema", c.problem], ["Tiempo", c.time], ["Resultado", c.result]] as const).filter(([, v]) => v);
  return (
    <figure className="case rv" id={c.id}>
      <Compare before={c.before} after={c.after} label={c.title} />
      <figcaption><b>{c.title}</b><span>{c.kind}</span></figcaption>
      {full && rows.length > 0 && <dl className="case-dl">{rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>}
    </figure>
  );
}
