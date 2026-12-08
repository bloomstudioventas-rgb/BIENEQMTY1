"use client";
import { useSyncExternalStore } from "react";

const MSG: Record<string, string> = {
  rechazado: "Mercado Pago no aprobó el pago. No se hizo ningún cargo: puedes intentar con otra tarjeta o forma de pago.",
  error: "No pudimos abrir el pago en este momento. Intenta de nuevo en unos minutos o escríbenos por WhatsApp.",
  "no-configurado": "El pago en línea todavía no está activo. Escríbenos por WhatsApp y te inscribimos.",
  "no-disponible": "Este curso todavía no está a la venta. Escríbenos por WhatsApp para apartar tu lugar.",
};
const get = () => new URLSearchParams(location.search).get("pago") ?? "";
/** Aviso cuando el visitante regresa de un pago fallido (?pago=…). */
export default function PayNotice() {
  const k = useSyncExternalStore(() => () => {}, get, () => "");
  return MSG[k] ? <p className="ac-alert" role="alert">{MSG[k]}</p> : null;
}
