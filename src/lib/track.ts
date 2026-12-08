import { track as vercelTrack } from "@vercel/analytics";

type Props = Record<string, string | number>;
declare global {
  interface Window { gtag?: (...a: unknown[]) => void; fbq?: (...a: unknown[]) => void }
}

// Eventos estándar de Meta para los que tienen equivalente; el resto va como evento personalizado.
const META: Record<string, string> = { add_to_cart: "AddToCart", whatsapp_click: "Contact", cita_enviada: "Schedule", recordatorio: "Subscribe", ebook_gratis: "Lead", purchase: "Purchase" };

/** Registra una acción del visitante en Vercel Analytics y, si están configurados, en Google Analytics y Meta Pixel. */
export function track(name: string, props: Props = {}) {
  if (typeof window === "undefined") return;
  try { vercelTrack(name, props); } catch {}
  window.gtag?.("event", name, props);
  if (META[name]) window.fbq?.("track", META[name], props);
  else window.fbq?.("trackCustom", name, props);
}
