"use client";
import { useEffect } from "react";
import { track } from "@/lib/track";

/** Registra la compra aprobada una sola vez por pago (aunque se recargue la página). */
export default function PurchaseTrack({ pago, item, value }: { pago: string; item: string; value: number }) {
  useEffect(() => {
    const k = "bq-compra-" + pago;
    try { if (localStorage.getItem(k)) return; localStorage.setItem(k, "1"); } catch {}
    track("purchase", { transaction_id: pago, value, currency: "MXN", item });
  }, [pago, item, value]);
  return null;
}
