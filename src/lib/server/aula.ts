import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { COURSES } from "@/lib/data";
import { EBOOKS } from "@/lib/offers";

/**
 * Acceso al aula sin base de datos: un token firmado (HMAC) con los cursos y ebooks comprados.
 * Se guarda en una cookie y también se entrega como enlace personal para entrar desde otro dispositivo.
 * Requiere la variable de entorno AULA_SECRET (texto largo y aleatorio).
 */
export const COOKIE = "bq-aula";
const YEARS2 = 60 * 60 * 24 * 365 * 2;
/** c: cursos, b: ebooks, k: ya usó su crédito de ebook, e: correo. */
type Pass = { c: string[]; b?: string[]; k?: 1; e?: string; i: number };
export type Grant = { c?: string[]; b?: string[]; k?: boolean };

const secret = () => {
  const s = process.env.AULA_SECRET;
  if (!s || s.length < 16) throw new Error("Falta AULA_SECRET");
  return s;
};
const b64 = (b: Buffer | string) => Buffer.from(b).toString("base64url");
const mac = (data: string) => createHmac("sha256", secret()).update(data).digest("base64url");
const valid = (ids: string[]) => ids.filter(id => COURSES.some(c => c.id === id));
const validB = (ids?: string[]) => (Array.isArray(ids) ? ids : []).filter(id => EBOOKS.some(b => b.id === id));

export const aulaReady = () => !!process.env.AULA_SECRET && process.env.AULA_SECRET.length >= 16;

export function sign(courses: string[], email?: string, more: { b?: string[]; k?: boolean } = {}) {
  const b = [...new Set(validB(more.b))];
  const body = b64(JSON.stringify({ c: [...new Set(valid(courses))], ...(b.length ? { b } : {}), ...(more.k ? { k: 1 as const } : {}), e: email, i: Date.now() } satisfies Pass));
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
    return Array.isArray(p.c) ? { ...p, c: valid(p.c), b: validB(p.b) } : null;
  } catch { return null; }
}

/** Cursos a los que tiene acceso el visitante actual. */
export async function myCourses(): Promise<string[]> {
  return verify((await cookies()).get(COOKIE)?.value)?.c ?? [];
}

/** Lo que tiene el visitante actual: cursos, ebooks y si ya usó su crédito. */
export async function myPass(): Promise<{ c: string[]; b: string[]; k: boolean }> {
  const p = verify((await cookies()).get(COOKIE)?.value);
  return { c: p?.c ?? [], b: p?.b ?? [], k: !!p?.k };
}

/** Une lo de la cookie actual con lo nuevo y devuelve el token resultante. */
export function merge(current: string | undefined, add: string[] | Grant, email?: string) {
  const g: Grant = Array.isArray(add) ? { c: add } : add;
  const prev = verify(current);
  return sign([...(prev?.c ?? []), ...(g.c ?? [])], email ?? prev?.e, { b: [...(prev?.b ?? []), ...(g.b ?? [])], k: !!prev?.k || !!g.k });
}

export const cookieOpts = { httpOnly: true, secure: true, sameSite: "lax" as const, path: "/", maxAge: YEARS2 };
