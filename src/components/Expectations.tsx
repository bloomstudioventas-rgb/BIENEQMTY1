import Link from "next/link";
import { Arrow } from "./icons";

const TIME: [string, string, string][] = [
  ["Día 0", "Evaluación", "Revisamos casco, aplomos, entorno y alimentación antes de tocar nada."],
  ["~3 meses", "Primeros cambios", "Empiezan a notarse poco a poco: la ranilla vuelve a trabajar y el casco responde."],
  ["9 meses a 2 años", "Resultado real", "El casco termina de remodelarse. El tiempo exacto depende de cada caballo."],
];
const YOU = ["Paciencia y constancia durante todo el proceso.", "Movimiento diario, idealmente en terrenos variados.", "Alimentación adecuada, baja en azúcares y almidones.", "Recortes periódicos y seguir el plan.", "Botas cuando el terreno lo pide."];
const US = ["Evaluación completa y plan claro.", "Recorte funcional y conservador.", "Registro fotográfico de cada visita.", "Seguimiento y respuesta a tus dudas."];

/** Expectativas honestas antes de empezar: tiempos reales y qué pone cada quien. */
export default function Expectations({ cta = true }: { cta?: boolean }) {
  return (
    <div className="exp">
      <ol className="exp-time rv">
        {TIME.map(([w, t, d]) => <li key={t}><span className="mono">{w}</span><b>{t}</b><p>{d}</p></li>)}
      </ol>
      <div className="exp-cols rv">
        <div><span className="mono">Lo que pones tú</span><ul>{YOU.map(x => <li key={x}>{x}</li>)}</ul></div>
        <div><span className="mono">Lo que ponemos nosotros</span><ul>{US.map(x => <li key={x}>{x}</li>)}</ul></div>
        <div className="exp-key">
          <b>Funciona para todos los caballos. No para todos los dueños.</b>
          <p>No prometemos resultados en semanas. Si tienes la paciencia para acompañar el proceso, tu caballo puede recuperar un casco sano y funcional.</p>
          {cta && <Link className="btn btn-lime" href="/test">¿Qué necesita mi caballo? <Arrow /></Link>}
        </div>
      </div>
    </div>
  );
}
