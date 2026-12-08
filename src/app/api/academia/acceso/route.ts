import { NextResponse, type NextRequest } from "next/server";
import { COOKIE, cookieOpts, merge, verify } from "@/lib/server/aula";

/** Enlace personal de acceso (?t=…): activa en este dispositivo los cursos y ebooks comprados. */
export async function GET(req: NextRequest) {
  const p = verify(req.nextUrl.searchParams.get("t"));
  const books = p?.b ?? [];
  if (!p || (!p.c.length && !books.length)) return NextResponse.redirect(new URL("/aula?acceso=invalido", req.url), 303);
  const dest = p.c.length === 1 && !books.length ? `/aula/${p.c[0]}` : p.c.length ? "/aula" : "/aula#ebooks";
  const res = NextResponse.redirect(new URL(dest, req.url), 303);
  res.cookies.set(COOKIE, merge(req.cookies.get(COOKIE)?.value, { c: p.c, b: books, k: !!p.k }, p.e), cookieOpts);
  return res;
}
