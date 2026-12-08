import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { COURSES } from "@/lib/data";

/**
 * Acceso al aula sin base de datos: un token firmado (HMAC) con los cursos comprados.
 * Se guarda en una cookie y también se entrega como enlace personal para entrar desde otro dispositivo.
 * Requiere la variable de entorno AULA_SECRET (texto largo y aleatorio).
 */
export const COOKIE = "bq-aula";
const YEARS2 = 60 * 60 * 24 * 365 * 2;
type Pass = { c: string[]; e?: string; i: number };

const secret = () => {
  const s = process.env.AULA_SECRET;
  if (!s || s.length < 16) throw new Error("Falta AULA_SECRET");
  return s;
};
const b64 = (b: Buffer | string) => Buffer.from(b).toString("base64url");
const mac = (data: string) => createHmac("sha256", secret()).update(data).digest("base64url");
const valid = (ids: string[]) => ids.filter(id => COURSES.some(c => c.id === id));

export const aulaReady = () => !!process.env.AULA_SECRET && process.env.AULA_SECRET.length >= 16;

export function sign(courses: string[], email?: string) {
  const body = b64(JSON.stringify({ c: [...new Set(valid(courses))], e: email, i: Date.now() } satisfies Pass));
  return `${body}.${mac(body)}`;
}

export function verify(token?: string | null): Pass | null {
  if (!token || !aulaReady()) return null;
  const [body, sig] = token.split(".");
  if (!body || !sig) return null;
  const a = Buffer.from(sig), b = Buffer.from(mac(body));
  if (a.length !== b.length || !timingSafeEqual(a, b)) return null;
  try {
    const p = JSON.parse(Buffer.from(body, "base64url").toString()) as Pass;
    return Array.isArray(p.c) ? { ...p, c: valid(p.c) } : null;
  } catch { return null; }
}

/** Cursos a los que tiene acceso el visitante actual. */
export async function myCourses(): Promise<string[]> {
  return verify((await cookies()).get(COOKIE)?.value)?.c ?? [];
}

/** Une los cursos de la cookie actual con los nuevos y devuelve el token resultante. */
export function merge(current: string | undefined, add: string[], email?: string) {
  const prev = verify(current);
  return sign([...(prev?.c ?? []), ...add], email ?? prev?.e);
}

export const cookieOpts = { httpOnly: true, secure: true, sameSite: "lax" as const, path: "/", maxAge: YEARS2 };
