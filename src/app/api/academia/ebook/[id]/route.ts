import { NextResponse, type NextRequest } from "next/server";
import { EBOOKS, ebookUrl } from "@/lib/offers";
import { myPass } from "@/lib/server/aula";

/**
 * Descarga de un ebook de pago: solo para quien lo compró (cookie del aula).
 * El PDF vive en Vercel Blob; aquí se entrega sin revelar su enlace.
 */
export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const b = EBOOKS.find(x => x.id === id);
  const url = b ? ebookUrl(b.id) : undefined;
  if (!b || !url) return NextResponse.json({ error: "Ebook no disponible" }, { status: 404 });
  if (!(await myPass()).b.includes(b.id)) return NextResponse.redirect(new URL("/aula?acceso=ebook", req.url), 303);
  const res = await fetch(url, { cache: "no-store" });
  if (!res.ok || !res.body) return NextResponse.json({ error: "Archivo no encontrado" }, { status: 502 });
  return new NextResponse(res.body, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${b.id}-bieneqmty.pdf"`,
      "Cache-Control": "private, no-store",
    },
  });
}
