import type { Metadata } from "next";
import Link from "next/link";
import { COURSES, waLink } from "@/lib/data";
import CopyLink from "@/components/aula/CopyLink";
import PurchaseTrack from "@/components/aula/PurchaseTrack";
import { EBOOKS, ebookReady, itemOf } from "@/lib/offers";

export const metadata: Metadata = { title: "Confirmación de pago", robots: { index: false } };

type SP = Promise<{ estado?: string; curso?: string; compra?: string; extra?: string; t?: string; pago?: string; v?: string }>;

export default async function Gracias({ searchParams }: { searchParams: SP }) {
  const { estado, curso, compra, extra, t, pago, v } = await searchParams;
  const it = itemOf(compra ?? (curso ? `c:${curso}` : ""));
  const c = COURSES.find(x => x.id === it?.courses[0]);
  const what = it ? it.title.replace(/^[^:]+: /, "") : c?.title;
  const books = it ? [...it.books, ...(extra ? [extra] : [])].map(id => EBOOKS.find(b => b.id === id)).filter(b => b && ebookReady(b)) : [];
  const into = it && it.courses.length > 1 ? "/aula" : c ? `/aula/${c.id}` : "/aula";
  const link = t ? `/api/academia/acceso?t=${encodeURIComponent(t)}` : null;
  const help = waLink(`Hola BieneqMty, pagué ${what ?? "en Bieneq Academy"}${pago ? ` (pago ${pago})` : ""} y necesito ayuda con mi acceso.`);
  const view = {
    aprobado: { k: "Pago aprobado", h: <>¡Bienvenido a <span className="lime">Bieneq Academy!</span></>, p: `Ya tienes acceso a ${what ?? "tu compra"}. Todo queda guardado en tu aula.` },
    pendiente: { k: "Pago pendiente", h: <>Tu pago está <span className="lime">en proceso.</span></>, p: "Si pagaste en OXXO o con transferencia, Mercado Pago puede tardar en acreditarlo. Cuando se acredite, vuelve a esta página con el botón de abajo para entrar." },
    rechazado: { k: "Pago no aprobado", h: <>El pago <span className="lime">no se completó.</span></>, p: "No se hizo ningún cargo. Puedes intentar de nuevo con otra forma de pago." },
    "sin-aula": { k: "Pago aprobado", h: <>¡Gracias por tu <span className="lime">compra!</span></>, p: "Tu pago está aprobado. Escríbenos por WhatsApp con tu número de pago y te damos acceso en cuanto lo veamos." },
  }[estado ?? ""] ?? { k: "Confirmación", h: <>No encontramos <span className="lime">tu pago.</span></>, p: "Si ya pagaste, escríbenos por WhatsApp con tu comprobante y te damos acceso." };
  return (
    <section className="phero grid-bg ac-thanks">
      {estado === "aprobado" && pago && it && <PurchaseTrack pago={pago} item={it.key} value={Number(v) || it.price} />}
      <div className="wrap">
        <div>
          <span className="mono lime">{view.k}</span>
          <h1 className="disp">{view.h}</h1>
          <p className="lead">{view.p}</p>
          <div className="ctas">
            {estado === "aprobado" && it && <Link className="btn btn-lime" href={it.courses.length ? into : "/aula#ebooks"}>{it.courses.length ? "Entrar a mi curso →" : "Ir a mis ebooks →"}</Link>}
            {estado === "aprobado" && books.map(b => <a key={b!.id} className="btn btn-line" href={`/api/academia/ebook/${b!.id}`}>Descargar «{b!.title}»</a>)}
            {estado === "pendiente" && pago && <a className="btn btn-lime" href={`/api/academia/retorno?payment_id=${pago}`}>Revisar mi pago de nuevo</a>}
            {estado === "rechazado" && it && <Link className="btn btn-lime" href={it.back}>Intentar de nuevo</Link>}
            <a className="btn btn-line" href={help} target="_blank" rel="noopener noreferrer">Ayuda por WhatsApp</a>
          </div>
          {estado === "aprobado" && link && (
            <div className="ac-keep">
              <b>Guarda tu enlace personal</b>
              <p>Con este enlace entras a tu aula (cursos y ebooks) desde cualquier dispositivo. Guárdalo en tus notas o mándatelo por WhatsApp. No lo compartas: es tu acceso.</p>
              <CopyLink path={link} />
            </div>
          )}
          {estado === "pendiente" && <p className="note" style={{ marginTop: 24, opacity: 0.6 }}>Guarda esta página en tus favoritos para regresar cuando tu pago se acredite.</p>}
        </div>
      </div>
    </section>
  );
}
