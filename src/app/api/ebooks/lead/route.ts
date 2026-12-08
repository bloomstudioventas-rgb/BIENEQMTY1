import { NextResponse, type NextRequest } from "next/server";
import { FREE } from "@/lib/offers";

/**
 * Registro para descargar una guía gratuita: nombre, WhatsApp y correo.
 * Los datos se envían a LEADS_WEBHOOK_URL (por ejemplo, una Hoja de cálculo de Google con Apps Script;
 * ver private/ebooks/LEEME.md). Si el envío falla, la descarga sigue: el visitante no se queda sin su guía.
 */
const LEAD_COOKIE = "bq-lead";

const clean = (v: unknown, max = 120) => (typeof v === "string" ? v.trim().replace(/\s+/g, " ").slice(0, max) : "");

export async function POST(req: NextRequest) {
  let d: Record<string, unknown> = {};
  try { d = await req.json(); } catch { return NextResponse.json({ error: "Datos inválidos" }, { status: 400 }); }
  // Campo trampa: las personas no lo ven; los bots lo llenan.
  if (clean(d.web)) return NextResponse.json({ ok: true, url: "/ebooks" });
  const book = FREE.find(b => b.id === d.id);
  const nombre = clean(d.nombre, 80);
  const whatsapp = clean(d.whatsapp, 30).replace(/[^\d+]/g, "");
  const email = clean(d.email, 120).toLowerCase();
  if (!book) return NextResponse.json({ error: "Guía no encontrada" }, { status: 404 });
  if (nombre.length < 2) return NextResponse.json({ error: "Escribe tu nombre." }, { status: 400 });
  if (whatsapp.replace(/\D/g, "").length < 10) return NextResponse.json({ error: "Escribe tu WhatsApp a 10 dígitos." }, { status: 400 });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return NextResponse.json({ error: "Revisa tu correo." }, { status: 400 });
  if (d.acepto !== true) return NextResponse.json({ error: "Necesitamos tu autorización para enviarte la guía." }, { status: 400 });

  const lead = { fecha: new Date().toISOString(), guia: book.title, nombre, whatsapp, email, origen: clean(d.origen, 200) };
  const hook = process.env.LEADS_WEBHOOK_URL;
  if (hook) {
    try {
      await fetch(hook, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(lead), signal: AbortSignal.timeout(6000), redirect: "follow" });
    } catch (e) { console.error("lead: no se pudo enviar al webhook", e); }
  } else {
    console.warn("lead: falta LEADS_WEBHOOK_URL; registro no guardado de", lead.guia);
  }

  const res = NextResponse.json({ ok: true, url: `/api/ebooks/gratis/${book.id}` });
  res.cookies.set(LEAD_COOKIE, "1", { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", path: "/", maxAge: 60 * 60 * 24 * 365 });
  return res;
}
