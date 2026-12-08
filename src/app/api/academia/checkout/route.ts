import { NextResponse, type NextRequest } from "next/server";
import { COURSES } from "@/lib/data";
import { createPreference, mpReady } from "@/lib/server/mp";

/** Recibe el formulario "Comprar" de la página del curso y manda al visitante al pago de Mercado Pago. */
export async function POST(req: NextRequest) {
  const id = String((await req.formData()).get("curso") ?? "");
  const c = COURSES.find(x => x.id === id);
  const back = (q: string) => NextResponse.redirect(new URL(`/academia/${c?.id ?? ""}?${q}`, req.url), 303);
  if (!c || !c.price || c.status !== "Disponible") return back("pago=no-disponible");
  if (!mpReady()) return back("pago=no-configurado");
  try {
    return NextResponse.redirect(await createPreference(c, req.nextUrl.origin), 303);
  } catch (e) {
    console.error(e);
    return back("pago=error");
  }
}
