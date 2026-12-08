import { NextResponse, type NextRequest } from "next/server";
import { BUMP_PRICE, EBOOK_CREDIT, bumpBook, itemOf } from "@/lib/offers";
import { myPass } from "@/lib/server/aula";
import { type Line, createPreference, makeRef, mpReady } from "@/lib/server/mp";

/**
 * Recibe el botón «Comprar» (curso, paquete o ebook) y manda al visitante al pago de Mercado Pago.
 * El precio vigente, el crédito por ebook y la guía extra se calculan aquí, del lado del servidor.
 */
export async function POST(req: NextRequest) {
  const f = await req.formData();
  const legacy = f.get("curso");
  const it = itemOf(String(f.get("item") ?? (legacy ? `c:${legacy}` : "")));
  const back = (q: string) => NextResponse.redirect(new URL(`${it?.back ?? "/academia"}?${q}`, req.url), 303);
  if (!it || !it.ok || it.price <= 0) return back("pago=no-disponible");
  if (!mpReady()) return back("pago=no-configurado");
  const me = await myPass();
  const isCourse = it.kind === "course" || it.kind === "bundle";
  const credit = isCourse && me.b.length > 0 && !me.k;
  const bb = bumpBook();
  const bump = isCourse && f.get("bump") === "1" && bb && !me.b.includes(bb.id) && !it.books.includes(bb.id) ? bb : undefined;
  const main = Math.max(1, it.price - (credit ? EBOOK_CREDIT : 0));
  const lines: Line[] = [{ id: it.key, title: it.title + (credit ? ` (crédito de ebook −${EBOOK_CREDIT} MXN)` : ""), price: main }];
  if (bump) lines.push({ id: `e:${bump.id}`, title: `Ebook: ${bump.title}`, price: BUMP_PRICE });
  const total = lines.reduce((s, l) => s + l.price, 0);
  try {
    return NextResponse.redirect(await createPreference(lines, makeRef(it.key, bump?.id ?? "", credit, total), req.nextUrl.origin, it.back), 303);
  } catch (e) {
    console.error(e);
    return back("pago=error");
  }
}
