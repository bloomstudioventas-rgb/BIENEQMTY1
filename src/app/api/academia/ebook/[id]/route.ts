import { readFile } from "node:fs/promises";
import path from "node:path";
import { NextResponse, type NextRequest } from "next/server";
import { EBOOKS } from "@/lib/offers";
import { myPass } from "@/lib/server/aula";

/** Descarga de un ebook de pago: solo para quien lo compró (cookie del aula). */
export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const b = EBOOKS.find(x => x.id === id);
  if (!b?.file) return NextResponse.json({ error: "Ebook no disponible" }, { status: 404 });
  if (!(await myPass()).b.includes(b.id)) return NextResponse.redirect(new URL("/aula?acceso=ebook", req.url), 303);
  try {
    const data = await readFile(path.join(process.cwd(), "private", "ebooks", path.basename(b.file)));
    return new NextResponse(new Uint8Array(data), {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${b.id}-bieneqmty.pdf"`,
        "Cache-Control": "private, no-store",
      },
    });
  } catch {
    return NextResponse.json({ error: "Archivo no encontrado" }, { status: 404 });
  }
}
