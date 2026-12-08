"use client";
import { useEffect, useState } from "react";
import ClinicCheckout, { openCheckout } from "./ClinicCheckout";
import { COMPANION, TIERS, money } from "@/lib/data";
import { Arrow } from "./icons";

const STEPS = ["Modalidad", "Plan", "Extras y personas", "Tus datos", "Pago"];

/**
 * Bloque «Inscríbete»: abre la inscripción por pasos (ClinicCheckout) y muestra el aviso
 * cuando Mercado Pago regresa con un pago no completado (?pago=…).
 */
export default function Planner({ mp = false, privacy }: { mp?: boolean; privacy?: boolean }) {
  const [note, setNote] = useState("");
  useEffect(() => {
    const pago = new URLSearchParams(location.search).get("pago");
    const msgs: Record<string, string> = { rechazado: "El pago no se completó y no se hizo ningún cargo. Puedes intentar de nuevo o pagar por transferencia.", error: "No pudimos abrir Mercado Pago. Intenta de nuevo o paga por transferencia.", "no-disponible": "Las inscripciones en línea para esta clínica ya cerraron. Escríbenos por WhatsApp.", "no-configurado": "El pago en línea no está disponible por ahora. Puedes pagar por transferencia." };
    if (pago && msgs[pago]) queueMicrotask(() => setNote(msgs[pago]));
  }, []);
  return (
    <>
    <div className="ins rv" id="inscripcion">
      <div>
        <span className="mono">Inscripción en línea</span>
        <h3>Aparta tu lugar en <em>5 pasos.</em></h3>
        <ol>{STEPS.map((s, i) => <li key={s}><i>{i + 1}</i>{s}</li>)}</ol>
        <p className="ins-promo"><b>Promo · Trae a alguien:</b> con un plan presencial, tu acompañante entra como Oyente por {money(COMPANION.p)} en lugar de {money(TIERS.presencial.find(t => t.n === "Oyente")?.p ?? 0)}, con o sin estancia.</p>
        {note && <p className="ins-note" role="status">{note}</p>}
      </div>
      <div className="ins-r">
        <button type="button" className="btn btn-lime" onClick={() => openCheckout()}>Inscribirme ahora <Arrow /></button>
        <small>{mp ? "Paga con Mercado Pago o por transferencia." : "Te mandamos los datos para transferir por WhatsApp."}</small>
      </div>
    </div>
    <ClinicCheckout mp={mp} privacy={privacy} />
    </>
  );
}
