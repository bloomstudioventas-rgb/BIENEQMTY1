import type { Metadata } from "next";
import Link from "next/link";
import AddToCalendar from "@/components/AddToCalendar";
import PurchaseTrack from "@/components/aula/PurchaseTrack";
import { CLINIC, waLink } from "@/lib/data";
import { itemOf } from "@/lib/offers";

export const metadata: Metadata = { title: "Confirmación de inscripción", robots: { index: false } };

type SP = Promise<{ estado?: string; compra?: string; pago?: string; v?: string }>;

/** Después de pagar la clínica con Mercado Pago: confirmación y siguiente paso (registrar a los asistentes por WhatsApp). */
export default async function GraciasClinica({ searchParams }: { searchParams: SP }) {
  const { estado, compra, pago, v } = await searchParams;
  const it = compra?.startsWith("k:") ? itemOf(compra, 0) : null;
  const what = it ? it.title.replace(`${CLINIC.name} (${CLINIC.dates}): `, "") : "la clínica";
  const wa = waLink(`Hola BieneqMty, ya pagué mi inscripción a la ${CLINIC.name} (${CLINIC.dates}): ${what}${pago ? `. Número de pago: ${pago}` : ""}.\n\nNombre completo de quien asiste:\nCiudad:`);
  const view = {
    aprobado: { k: "Pago aprobado", h: <>¡Tu lugar está <span className="lime">apartado!</span></>, p: `Recibimos tu pago de ${what}. Último paso: mándanos por WhatsApp el nombre de quien asiste para registrarlo y enviarte los detalles de la sede o del acceso en línea.` },
    pendiente: { k: "Pago pendiente", h: <>Tu pago está <span className="lime">en proceso.</span></>, p: "Si pagaste en OXXO o en efectivo, Mercado Pago puede tardar en acreditarlo. Cuando se acredite, vuelve a revisar con el botón de abajo o mándanos tu comprobante por WhatsApp." },
    rechazado: { k: "Pago no aprobado", h: <>El pago <span className="lime">no se completó.</span></>, p: "No se hizo ningún cargo. Puedes intentar con otra forma de pago o pagar por transferencia." },
  }[estado ?? ""] ?? { k: "Confirmación", h: <>No encontramos <span className="lime">tu pago.</span></>, p: "Si ya pagaste, escríbenos por WhatsApp con tu comprobante y registramos tu lugar." };
  return (
    <section className="phero grid-bg ac-thanks">
      {estado === "aprobado" && pago && it && <PurchaseTrack pago={pago} item={it.key} value={Number(v) || it.price} />}
      <div className="wrap">
        <div>
          <span className="mono lime">{view.k}</span>
          <h1 className="disp">{view.h}</h1>
          <p className="lead">{view.p}</p>
          <div className="ctas">
            {estado === "aprobado" && <a className="btn btn-lime" href={wa} target="_blank" rel="noopener noreferrer">Registrar asistente por WhatsApp</a>}
            {estado === "pendiente" && pago && <a className="btn btn-lime" href={`/api/academia/retorno?payment_id=${pago}`}>Revisar mi pago de nuevo</a>}
            {estado === "rechazado" && <Link className="btn btn-lime" href="/clinicas#inscripcion">Intentar de nuevo</Link>}
            {estado !== "aprobado" && <a className="btn btn-line" href={wa} target="_blank" rel="noopener noreferrer">Ayuda por WhatsApp</a>}
          </div>
          {estado === "aprobado" && <div style={{ marginTop: 28 }}><AddToCalendar /></div>}
        </div>
      </div>
    </section>
  );
}
