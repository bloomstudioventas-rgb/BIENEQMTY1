import { NextResponse, type NextRequest } from "next/server";
import { CLINIC } from "@/lib/data";
import { clinicItem } from "@/lib/offers";

/**
 * Datos de quien se inscribe a la clínica (paso «Tus datos» de la inscripción).
 * Se anotan en LEADS_WEBHOOK_URL antes de pagar, para dar seguimiento aunque no termine el pago.
 */
const clean = (v: unknown, max = 120) => (typeof v === "string" ? v.trim().replace(/\s+/g, " ").slice(0, max) : "");

export async function POST(req: NextRequest) {
  let d: Record<string, unknown> = {};
  try { d = await req.json(); } catch { return NextResponse.json({ error: "Datos inválidos" }, { status: 400 }); }
  if (clean(d.web)) return NextResponse.json({ ok: true });
  const it = clinicItem(clean(d.item, 80));
  const nombre = clean(d.nombre, 80);
  const whatsapp = clean(d.whatsapp, 30).replace(/[^\d+]/g, "");
  const email = clean(d.email, 120).toLowerCase();
  const metodo = d.metodo === "transferencia" ? "transferencia" : "Mercado Pago";
  if (!it) return NextResponse.json({ error: "Revisa tu selección." }, { status: 400 });
  if (nombre.length < 2) return NextResponse.json({ error: "Escribe tu nombre." }, { status: 400 });
  if (whatsapp.replace(/\D/g, "").length < 10) return NextResponse.json({ error: "Escribe tu WhatsApp a 10 dígitos." }, { status: 400 });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return NextResponse.json({ error: "Revisa tu correo." }, { status: 400 });
  if (d.acepto !== true) return NextResponse.json({ error: "Necesitamos tu autorización para contactarte." }, { status: 400 });

  const hook = process.env.LEADS_WEBHOOK_URL;
  if (hook) {
    const guia = `Inscripción clínica: ${it.title.replace(`${CLINIC.name} (${CLINIC.dates}): `, "")} · ${it.price} MXN · ${metodo}`;
    try {
      await fetch(hook, { method: "POST", headers: { "Content-Type": "application/json" }, signal: AbortSignal.timeout(6000), redirect: "follow",
        body: JSON.stringify({ fecha: new Date().toISOString(), guia, nombre, whatsapp, email, origen: clean(d.origen, 200) }) });
    } catch (e) { console.error("registro clínica: no se pudo anotar", e); }
  }
  return NextResponse.json({ ok: true });
}
