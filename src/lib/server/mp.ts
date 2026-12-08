import "server-only";
import type { Course } from "@/lib/data";

/**
 * Mercado Pago (Checkout Pro) por su API REST.
 * Requiere MP_ACCESS_TOKEN (credencial de producción, o de prueba para probar).
 * MP_API_URL solo se usa en pruebas locales.
 */
const API = () => process.env.MP_API_URL || "https://api.mercadopago.com";
const auth = () => ({ Authorization: `Bearer ${process.env.MP_ACCESS_TOKEN}`, "Content-Type": "application/json" });
export const mpReady = () => !!process.env.MP_ACCESS_TOKEN;

/** Referencia externa: curso + identificador aleatorio, para reconocer el pago al regresar. */
export const refFor = (c: Course) => `${c.id}:${crypto.randomUUID().slice(0, 8)}`;
export const courseOfRef = (ref?: string | null) => ref?.split(":")[0];

export async function createPreference(c: Course, origin: string) {
  const back = `${origin}/api/academia/retorno`;
  const res = await fetch(`${API()}/checkout/preferences`, {
    method: "POST", headers: auth(), cache: "no-store",
    body: JSON.stringify({
      items: [{ id: c.id, title: `Curso en línea: ${c.title}`, description: c.short, category_id: "learnings", quantity: 1, currency_id: "MXN", unit_price: c.price }],
      external_reference: refFor(c),
      back_urls: { success: back, pending: back, failure: `${origin}/academia/${c.id}?pago=rechazado` },
      auto_return: "approved",
      statement_descriptor: "BIENEQMTY",
      metadata: { curso: c.id },
    }),
  });
  if (!res.ok) throw new Error(`Mercado Pago ${res.status}: ${await res.text()}`);
  const d = await res.json() as { init_point: string; sandbox_init_point?: string };
  return process.env.MP_ACCESS_TOKEN?.startsWith("TEST-") && d.sandbox_init_point ? d.sandbox_init_point : d.init_point;
}

export type Payment = { id: number; status: string; external_reference?: string; transaction_amount: number; currency_id: string; payer?: { email?: string } };

export async function getPayment(id: string): Promise<Payment | null> {
  if (!/^\d+$/.test(id)) return null;
  const res = await fetch(`${API()}/v1/payments/${id}`, { headers: auth(), cache: "no-store" });
  return res.ok ? (await res.json() as Payment) : null;
}
