import { readFile } from "node:fs/promises";
import path from "node:path";
import { NextResponse, type NextRequest } from "next/server";
import { FREE } from "@/lib/offers";

/** Descarga de una guía gratuita, para quien ya dejó sus datos en el formulario. */
export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const b = FREE.find(x => x.id === id);
  if (!b) return NextResponse.json({ error: "Guía no encontrada" }, { status: 404 });
  if (!req.cookies.get("bq-lead")) return NextResponse.redirect(new URL(`/ebooks?guia=${b.id}#gratis`, req.url), 303);
  const file = await readFile(path.join(process.cwd(), "content", "ebooks", `${b.id}.pdf`));
  return new NextResponse(new Uint8Array(file), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${b.id}-bieneqmty.pdf"`,
      "Cache-Control": "private, no-store",
    },
  });
}
