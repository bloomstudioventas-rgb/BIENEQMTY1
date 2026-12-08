import { Arrow, Wa } from "@/components/icons";
import { type Course, waLink } from "@/lib/data";

/** Botón principal de inscripción: pago con Mercado Pago si está configurado, si no WhatsApp. */
export const canPay = (c: Course) => c.status === "Disponible" && !!c.price && !!process.env.MP_ACCESS_TOKEN;
export const waMsg = (c: Course) => c.status !== "Disponible" ? `Hola BieneqMty, quiero estar en la lista de espera de ${c.title}.` : `Hola BieneqMty, quiero inscribirme al curso en línea ${c.title}.`;

export default function Buy({ c, label = "Comprar curso" }: { c: Course; label?: string }) {
  if (canPay(c)) {
    return (
      <form action="/api/academia/checkout" method="post">
        <input type="hidden" name="curso" value={c.id} />
        <button className="btn btn-lime wide" type="submit">{label} <Arrow /></button>
      </form>
    );
  }
  const soon = c.status !== "Disponible";
  return <a className={"btn wide " + (soon ? "btn-line" : "btn-lime")} href={waLink(waMsg(c))} target="_blank" rel="noopener noreferrer"><Wa /> {soon ? "Unirme a la lista de espera" : "Inscribirme por WhatsApp"}</a>;
}
