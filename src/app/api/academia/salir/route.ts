import { NextResponse, type NextRequest } from "next/server";
import { COOKIE } from "@/lib/server/aula";

/** Cierra el aula en este dispositivo. */
export async function POST(req: NextRequest) {
  const res = NextResponse.redirect(new URL("/academia", req.url), 303);
  res.cookies.delete(COOKIE);
  return res;
}
