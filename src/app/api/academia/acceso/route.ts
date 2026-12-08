import { NextResponse, type NextRequest } from "next/server";
import { COOKIE, cookieOpts, merge, verify } from "@/lib/server/aula";

/** Enlace personal de acceso (?t=…): activa el aula en este dispositivo. */
export async function GET(req: NextRequest) {
  const p = verify(req.nextUrl.searchParams.get("t"));
  if (!p?.c.length) return NextResponse.redirect(new URL("/aula?acceso=invalido", req.url), 303);
  const res = NextResponse.redirect(new URL(p.c.length === 1 ? `/aula/${p.c[0]}` : "/aula", req.url), 303);
  res.cookies.set(COOKIE, merge(req.cookies.get(COOKIE)?.value, p.c, p.e), cookieOpts);
  return res;
}
