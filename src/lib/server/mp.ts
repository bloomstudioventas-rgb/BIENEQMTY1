import "server-only";

/**
 * Mercado Pago (Checkout Pro) por su API REST.
 * Requiere MP_ACCESS_TOKEN (credencial de producción, o de prueba para probar).
 * MP_API_URL solo se usa en pruebas locales.
 */
const API = () => process.env.MP_API_URL || "https://api.mercadopago.com";
const auth = () => ({ Authorization: `Bearer ${process.env.MP_ACCESS_TOKEN}`, "Content-Type": "application/json" });
export const mpReady = () => !!process.env.MP_ACCESS_TOKEN;

export type Line = { id: string; title: string; price: number };

/**
 * Referencia externa: lo que se compró y el total esperado, para reconocer el pago al regresar.
 * Formato: clave|guía extra|crédito usado (1/0)|total|aleatorio. La crea el servidor; el comprador no la puede cambiar.
 */
export const makeRef = (key: string, bump: string, credit: boolean, total: number) => [key, bump, credit ? 1 : 0, total, crypto.randomUUID().slice(0, 8)].join("|");
export function readRef(ref?: string | null) {
  if (!ref) return null;
  if (!ref.includes("|")) return { key: "c:" + ref.split(":")[0], bump: "", credit: false, total: NaN };
  const [key, bump, credit, total] = ref.split("|");
  return { key, bump, credit: credit === "1", total: Number(total) };
}

export async function createPreference(lines: Line[], ref: string, origin: string, failBack: string) {
  const back = origin + "/api/academia/retorno";
  const res = await fetch(API() + "/checkout/preferences", {
    method: "POST", headers: auth(), cache: "no-store",
    body: JSON.stringify({
      items: lines.map(l => ({ id: l.id, title: l.title, category_id: "learnings", quantity: 1, currency_id: "MXN", unit_price: l.price })),
      external_reference: ref,
      back_urls: { success: back, pending: back, failure: origin + failBack + "?pago=rechazado" },
      auto_return: "approved",
      statement_descriptor: "BIENEQMTY",
      // Aviso de Mercado Pago servidor a servidor: anota la venta aunque el comprador no regrese al sitio.
      ...(origin.startsWith("https://") ? { notification_url: origin + "/api/academia/notificacion?source_news=webhooks" } : {}),
    }),
  });
  if (!res.ok) throw new Error("Mercado Pago " + res.status + ": " + (await res.text()));
  const d = await res.json() as { init_point: string; sandbox_init_point?: string };
  return process.env.MP_ACCESS_TOKEN?.startsWith("TEST-") && d.sandbox_init_point ? d.sandbox_init_point : d.init_point;
}

export type Payment = { id: number; status: string; external_reference?: string; transaction_amount: number; currency_id: string; date_created?: string; payer?: { email?: string } };

export async function getPayment(id: string): Promise<Payment | null> {
  if (!/^\d+$/.test(id)) return null;
  const res = await fetch(`${API()}/v1/payments/${id}`, { headers: auth(), cache: "no-store" });
  return res.ok ? (await res.json() as Payment) : null;
}
