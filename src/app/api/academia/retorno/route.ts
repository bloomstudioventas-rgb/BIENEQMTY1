import { NextResponse, type NextRequest } from "next/server";
import { itemOf } from "@/lib/offers";
import { COOKIE, aulaReady, cookieOpts, merge } from "@/lib/server/aula";
import { getPayment, readRef } from "@/lib/server/mp";

/**
 * Mercado Pago regresa aquí después del pago (?payment_id=…). Verificamos el pago con su API
 * (nunca confiamos en los parámetros de la URL) y, si está aprobado, damos acceso a lo comprado.
 */
export async function GET(req: NextRequest) {
  const q = req.nextUrl.searchParams;
  const pid = q.get("payment_id") || q.get("collection_id") || "";
  const to = (path: string) => NextResponse.redirect(new URL(path, req.url), 303);
  const p = pid ? await getPayment(pid) : null;
  const r = readRef(p?.external_reference);
  const it = r ? itemOf(r.key, p?.date_created ? Date.parse(p.date_created) : undefined) : null;
  if (!p || !r || !it) return to("/academia/gracias?estado=error");
  const compra = encodeURIComponent(it.key);
  const expected = Number.isFinite(r.total) ? r.total : it.price;
  const paid = p.status === "approved" && p.currency_id === "MXN" && p.transaction_amount >= expected;
  if (!paid) {
    const estado = ["pending", "in_process", "authorized"].includes(p.status) ? "pendiente" : "rechazado";
    return to(`/${it.kind === "clinic" ? "clinicas" : "academia"}/gracias?estado=${estado}&compra=${compra}&pago=${p.id}`);
  }
  if (it.kind === "clinic") return to(`/clinicas/gracias?estado=aprobado&compra=${compra}&pago=${p.id}&v=${p.transaction_amount}`);
  if (!aulaReady()) return to(`/academia/gracias?estado=sin-aula&compra=${compra}&pago=${p.id}`);
  const books = [...it.books, ...(r.bump ? [r.bump] : [])];
  const token = merge(req.cookies.get(COOKIE)?.value, { c: it.courses, b: books, k: r.credit }, p.payer?.email);
  const res = to(`/academia/gracias?estado=aprobado&compra=${compra}${r.bump ? `&extra=${encodeURIComponent(r.bump)}` : ""}&pago=${p.id}&v=${p.transaction_amount}&t=${encodeURIComponent(token)}`);
  res.cookies.set(COOKIE, token, cookieOpts);
  return res;
}
