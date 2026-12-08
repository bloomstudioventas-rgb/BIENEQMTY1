import { NextResponse, type NextRequest } from "next/server";
import { timingSafeEqual } from "node:crypto";
import { aulaReady, sign } from "@/lib/server/aula";

/**
 * Genera enlaces de acceso a mano (ventas por transferencia, WhatsApp, becas, reposición de acceso).
 * Protegido con la variable ADMIN_KEY.
 */
const same = (a: string, b: string) => a.length === b.length && timingSafeEqual(Buffer.from(a), Buffer.from(b));

export async function POST(req: NextRequest) {
  const { key, courses = [], books = [], email } = await req.json().catch(() => ({})) as { key?: string; courses?: string[]; books?: string[]; email?: string };
  const admin = process.env.ADMIN_KEY;
  if (!admin || admin.length < 8 || !key || !same(key, admin)) return NextResponse.json({ error: "Clave incorrecta" }, { status: 401 });
  if (!aulaReady()) return NextResponse.json({ error: "Falta configurar AULA_SECRET en Vercel" }, { status: 500 });
  if (!courses.length && !books.length) return NextResponse.json({ error: "Elige al menos un curso o un ebook" }, { status: 400 });
  const t = sign(courses, email || undefined, { b: books });
  return NextResponse.json({ link: `${req.nextUrl.origin}/api/academia/acceso?t=${encodeURIComponent(t)}` });
}
