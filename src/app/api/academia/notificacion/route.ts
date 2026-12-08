import { NextResponse, type NextRequest } from "next/server";
import { itemOf } from "@/lib/offers";
import { aulaReady, sign } from "@/lib/server/aula";
import { getPayment, readRef } from "@/lib/server/mp";

/**
 * Aviso de Mercado Pago (webhook) por cada pago. Red de seguridad: si el comprador cerró la ventana
 * o pagó en OXXO y no volvió al sitio, la venta aprobada queda anotada en la pestaña «Ventas» de la
 * Hoja de Google (LEADS_WEBHOOK_URL) con un enlace de acceso listo para enviarle.
 * El aviso solo trae el número de pago: los datos siempre se consultan a Mercado Pago.
 */
export async function POST(req: NextRequest) {
  const q = req.nextUrl.searchParams;
  const body = await req.json().catch(() => ({})) as { type?: string; topic?: string; data?: { id?: string | number } };
  const type = body.type || body.topic || q.get("type") || q.get("topic");
  const id = String(body.data?.id ?? q.get("data.id") ?? q.get("id") ?? "");
  if (type !== "payment" || !id) return NextResponse.json({ ok: true });

  const p = await getPayment(id);
  const r = readRef(p?.external_reference);
  const it = r ? itemOf(r.key, p?.date_created ? Date.parse(p.date_created) : undefined) : null;
  if (!p || !r || !it) return NextResponse.json({ ok: true });
  const expected = Number.isFinite(r.total) ? r.total : it.price;
  if (p.status !== "approved" || p.currency_id !== "MXN" || p.transaction_amount < expected) return NextResponse.json({ ok: true });

  const hook = process.env.LEADS_WEBHOOK_URL;
  if (!hook) return NextResponse.json({ ok: true });
  const books = [...it.books, ...(r.bump ? [r.bump] : [])];
  const acceso = it.kind !== "clinic" && aulaReady() ? `${req.nextUrl.origin}/api/academia/acceso?t=${encodeURIComponent(sign(it.courses, p.payer?.email, { b: books, k: r.credit }))}` : "";
  try {
    await fetch(hook, {
      method: "POST", headers: { "Content-Type": "application/json" }, signal: AbortSignal.timeout(6000), redirect: "follow",
      body: JSON.stringify({ tipo: "venta", fecha: new Date().toISOString(), pago: String(p.id), compra: it.title + (r.bump ? " + guía extra" : ""), total: p.transaction_amount, email: p.payer?.email ?? "", acceso }),
    });
  } catch (e) { console.error("notificación: no se pudo anotar la venta", e); }
  return NextResponse.json({ ok: true });
}
