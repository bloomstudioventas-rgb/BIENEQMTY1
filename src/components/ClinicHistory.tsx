import { Foto } from "./Foto";
import { PAST_CLINICS } from "@/lib/data";

/** Historial de clínicas realizadas: tarjetas con foto (si es de esa clínica) o la fecha como portada. */
export default function ClinicHistory({ dark }: { dark?: boolean }) {
  return (
    <ol className={"chist rv" + (dark ? " dark" : "")}>
      {PAST_CLINICS.map(c => (
        <li key={c.name + c.mark}>
          <div className={"ch-im" + (c.photo ? " ph" : "")}>
            {c.photo ? <Foto k={c.photo} alt={`${c.name}, ${c.place}`} fill sizes="(max-width:860px) 80vw, 22vw" /> : <span className="ch-mark">{c.mark}</span>}
            <i>{c.status}</i>
          </div>
          <b>{c.name}</b>
          <span>{[c.when, c.place, c.hours].filter(Boolean).join(" · ")}</span>
        </li>
      ))}
    </ol>
  );
}
