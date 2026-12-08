import { NextResponse, type NextRequest } from "next/server";
import { COURSES } from "@/lib/data";
import { COOKIE, aulaReady, cookieOpts, merge } from "@/lib/server/aula";
import { courseOfRef, getPayment } from "@/lib/server/mp";

/**
 * Mercado Pago regresa aquí después del pago (?payment_id=…). Verificamos el pago con su API
 * (nunca confiamos en los parámetros de la URL) y, si está aprobado, damos acceso al curso.
 */
export async function GET(req: NextRequest) {
  const q = req.nextUrl.searchParams;
  const pid = q.get("payment_id") || q.get("collection_id") || "";
  const to = (path: string) => NextResponse.redirect(new URL(path, req.url), 303);
  const p = pid ? await getPayment(pid) : null;
  const c = COURSES.find(x => x.id === courseOfRef(p?.external_reference));
  if (!p || !c) return to("/academia/gracias?estado=error");
  const paid = p.status === "approved" && p.currency_id === "MXN" && p.transaction_amount >= (c.price ?? Infinity);
  if (!paid) {
    const estado = ["pending", "in_process", "authorized"].includes(p.status) ? "pendiente" : "rechazado";
    return to(`/academia/gracias?estado=${estado}&curso=${c.id}&pago=${p.id}`);
  }
  if (!aulaReady()) return to(`/academia/gracias?estado=sin-aula&curso=${c.id}&pago=${p.id}`);
  const token = merge(req.cookies.get(COOKIE)?.value, [c.id], p.payer?.email);
  const res = to(`/academia/gracias?estado=aprobado&curso=${c.id}&t=${encodeURIComponent(token)}`);
  res.cookies.set(COOKIE, token, cookieOpts);
  return res;
}
