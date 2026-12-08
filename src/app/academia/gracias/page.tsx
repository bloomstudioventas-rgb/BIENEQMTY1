import type { Metadata } from "next";
import Link from "next/link";
import { COURSES, waLink } from "@/lib/data";
import CopyLink from "@/components/aula/CopyLink";

export const metadata: Metadata = { title: "Confirmación de pago", robots: { index: false } };

type SP = Promise<{ estado?: string; curso?: string; t?: string; pago?: string }>;

export default async function Gracias({ searchParams }: { searchParams: SP }) {
  const { estado, curso, t, pago } = await searchParams;
  const c = COURSES.find(x => x.id === curso);
  const link = t ? `/api/academia/acceso?t=${encodeURIComponent(t)}` : null;
  const help = waLink(`Hola BieneqMty, pagué el curso ${c?.title ?? "en línea"}${pago ? ` (pago ${pago})` : ""} y necesito ayuda con mi acceso.`);
  const view = {
    aprobado: { k: "Pago aprobado", h: <>¡Bienvenido a <span className="lime">Bieneq Academy!</span></>, p: `Ya tienes acceso a ${c?.title ?? "tu curso"}.` },
    pendiente: { k: "Pago pendiente", h: <>Tu pago está <span className="lime">en proceso.</span></>, p: "Si pagaste en OXXO o con transferencia, Mercado Pago puede tardar en acreditarlo. Cuando se acredite, vuelve a esta página con el botón de abajo para entrar." },
    rechazado: { k: "Pago no aprobado", h: <>El pago <span className="lime">no se completó.</span></>, p: "No se hizo ningún cargo. Puedes intentar de nuevo con otra forma de pago." },
    "sin-aula": { k: "Pago aprobado", h: <>¡Gracias por tu <span className="lime">compra!</span></>, p: "Tu pago está aprobado. Escríbenos por WhatsApp con tu número de pago y te damos acceso en cuanto lo veamos." },
  }[estado ?? ""] ?? { k: "Confirmación", h: <>No encontramos <span className="lime">tu pago.</span></>, p: "Si ya pagaste, escríbenos por WhatsApp con tu comprobante y te damos acceso." };
  return (
    <section className="phero grid-bg ac-thanks">
      <div className="wrap">
        <div>
          <span className="mono lime">{view.k}</span>
          <h1 className="disp">{view.h}</h1>
          <p className="lead">{view.p}</p>
          <div className="ctas">
            {estado === "aprobado" && c && <Link className="btn btn-lime" href={`/aula/${c.id}`}>Entrar a mi curso →</Link>}
            {estado === "pendiente" && pago && <a className="btn btn-lime" href={`/api/academia/retorno?payment_id=${pago}`}>Revisar mi pago de nuevo</a>}
            {estado === "rechazado" && c && <Link className="btn btn-lime" href={`/academia/${c.id}#inscripcion`}>Intentar de nuevo</Link>}
            <a className="btn btn-line" href={help} target="_blank" rel="noopener noreferrer">Ayuda por WhatsApp</a>
          </div>
          {estado === "aprobado" && link && (
            <div className="ac-keep">
              <b>Guarda tu enlace personal</b>
              <p>Con este enlace entras a tu curso desde cualquier dispositivo. Guárdalo en tus notas o mándatelo por WhatsApp. No lo compartas: es tu acceso.</p>
              <CopyLink path={link} />
            </div>
          )}
          {estado === "pendiente" && <p className="note" style={{ marginTop: 24, opacity: 0.6 }}>Guarda esta página en tus favoritos para regresar cuando tu pago se acredite.</p>}
        </div>
      </div>
    </section>
  );
}
