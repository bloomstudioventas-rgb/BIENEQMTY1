import { Arrow, Wa } from "@/components/icons";
import { type Course, money, waLink } from "@/lib/data";
import { BUMP_PRICE, EBOOK_CREDIT, LAUNCH, bumpBook, itemOf, launchOn, nowPrice } from "@/lib/offers";

const mp = () => !!process.env.MP_ACCESS_TOKEN;

/** Botón principal de inscripción: pago con Mercado Pago si está configurado, si no WhatsApp. */
export const canPay = (c: Course) => c.status === "Disponible" && !!c.price && mp();
export const waMsg = (c: Course) => c.status !== "Disponible" ? `Hola BieneqMty, quiero estar en la lista de espera de ${c.title}.` : `Hola BieneqMty, quiero inscribirme al curso en línea ${c.title}.`;

/** Precio vigente, con el precio normal tachado mientras dure el lanzamiento. */
export function PriceTag({ x, className = "ac-price", plain }: { x: { price?: number; launch?: number }; className?: string; plain?: boolean }) {
  const now = nowPrice(x);
  if (!now) return <b className={className}>Por anunciar</b>;
  const on = !plain && !!x.launch && launchOn();
  return (
    <span className="ptag">
      <b className={className}>{money(now)}</b>
      {on && <s>{money(x.price!)}</s>}
      {on && <em className="mono">Precio de lanzamiento hasta el {LAUNCH.endsText}</em>}
    </span>
  );
}

/** Botón de compra de cualquier cosa del catálogo (`c:curso`, `p:paquete`, `e:guía`). */
export function BuyItem({ k, label, wa, cls = "btn btn-lime wide", bump }: { k: string; label: string; wa: string; cls?: string; bump?: boolean }) {
  const it = itemOf(k);
  if (it?.ok && mp()) {
    const b = bump ? bumpBook() : undefined;
    return (
      <form action="/api/academia/checkout" method="post" className="buy-f">
        <input type="hidden" name="item" value={k} />
        {b && (
          <label className="bump">
            <input type="checkbox" name="bump" value="1" />
            <span><b>Agrega la guía «{b.title}» por {money(BUMP_PRICE)}</b><small>Precio normal {money(b.price)}. Solo al comprar tu curso.</small></span>
          </label>
        )}
        <button className={cls} type="submit">{label} <Arrow /></button>
      </form>
    );
  }
  return <a className={cls} href={waLink(wa)} target="_blank" rel="noopener noreferrer"><Wa /> Comprar por WhatsApp</a>;
}

export default function Buy({ c, label = "Comprar curso" }: { c: Course; label?: string }) {
  if (canPay(c)) return <BuyItem k={`c:${c.id}`} label={label} wa={waMsg(c)} bump />;
  const soon = c.status !== "Disponible";
  return <a className={"btn wide " + (soon ? "btn-line" : "btn-lime")} href={waLink(waMsg(c))} target="_blank" rel="noopener noreferrer"><Wa /> {soon ? "Unirme a la lista de espera" : "Inscribirme por WhatsApp"}</a>;
}

/** Aviso del crédito de ebook, para la caja de compra de los cursos. */
export const CreditNote = () => <p className="ac-credit">¿Ya compraste una de nuestras guías de pago? Se descuentan {money(EBOOK_CREDIT)} de tu primer curso al pagar, en automático.</p>;
