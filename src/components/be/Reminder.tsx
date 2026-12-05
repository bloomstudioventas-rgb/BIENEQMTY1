"use client";
import { useSyncExternalStore } from "react";
import { SITE } from "@/lib/site";
import { waLink } from "@/lib/data";
import { track } from "@/lib/track";
import { Wa } from "../icons";

const ymd = (d: Date) => `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}`;
// Inicio del día actual (estable durante el día; 0 en el servidor para no desajustar la hidratación).
const today = () => new Date().setHours(0, 0, 0, 0);
const noop = () => () => {};
const URL_BE = `${SITE.url}/tienda/barefoot-essentials`;

/**
 * Recordatorio de recompra: calcula cuándo se acabará el pedido y crea un aviso que se repite
 * en el calendario del cliente (Google o .ics), o le pide a Bieneq que avise por WhatsApp.
 */
export default function Reminder({ bags, days }: { bags: number; days: number }) {
  const first = Math.max(3, days - 7);                 // primer aviso: una semana antes de que se acabe
  const every = Math.max(7, days);                     // luego, cada vez que se termina un pedido
  const now = useSyncExternalStore(noop, today, () => 0);
  const when = new Date(now); when.setDate(when.getDate() + first);
  const label = when.toLocaleDateString("es-MX", { day: "numeric", month: "long" });
  const what = `${bags} costal${bags > 1 ? "es" : ""} de Barefoot Essentials`;
  const title = "Pedir Barefoot Essentials · Bieneq";
  const details = `Te queda alrededor de una semana de Barefoot Essentials. Pide ${what}: ${URL_BE}`;
  const rule = `RRULE:FREQ=DAILY;INTERVAL=${every}`;
  const next = new Date(when); next.setDate(next.getDate() + 1);
  const start = ymd(when), end = ymd(next);
  const google = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(title)}&dates=${start}/${end}&details=${encodeURIComponent(details)}&recur=${encodeURIComponent(rule)}`;

  const ics = () => {
    track("recordatorio", { tipo: "ics", dias: every });
    const body = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//BieneqMty//Recompra//ES", "BEGIN:VEVENT", `UID:recompra-${start}-${every}@bieneqmty.com`,
      `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "")}`, `DTSTART;VALUE=DATE:${start}`, `DTEND;VALUE=DATE:${end}`, rule,
      `SUMMARY:${title}`, `DESCRIPTION:${details}`, "BEGIN:VALARM", "TRIGGER:PT9H", "ACTION:DISPLAY", `DESCRIPTION:${title}`, "END:VALARM", "END:VEVENT", "END:VCALENDAR"].join("\r\n");
    const url = URL.createObjectURL(new Blob([body], { type: "text/calendar" }));
    const a = document.createElement("a"); a.href = url; a.download = "recordatorio-barefoot-essentials.ics"; a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  const wa = `Hola BieneqMty, voy a pedir ${what}. ¿Me pueden avisar por WhatsApp alrededor del ${label} para volver a pedir? Me dura unos ${days} días.`;

  if (!now) return null;
  return (
    <div className="remind">
      <span className="mono">Que no se te acabe</span>
      <p>Tu pedido dura unos <b>{days} días</b>. Te recordamos el <b>{label}</b>, una semana antes de que se acabe, y después cada {every} días.</p>
      <div className="rm-b">
        <a href={google} target="_blank" rel="noopener noreferrer" onClick={() => track("recordatorio", { tipo: "google", dias: every })}>Google Calendar</a>
        <button type="button" onClick={ics}>Apple / Outlook</button>
        <a href={waLink(wa)} target="_blank" rel="noopener noreferrer" onClick={() => track("recordatorio", { tipo: "whatsapp", dias: every })}><Wa /> Avísenme por WhatsApp</a>
      </div>
    </div>
  );
}
