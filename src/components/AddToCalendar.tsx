"use client";
import { CLINIC } from "@/lib/data";
import { SITE } from "@/lib/site";

const utc = (iso: string) => new Date(iso).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
const DETAILS = `Dos días de teoría y práctica con José Manuel Luna. Detalles y planes: ${SITE.url}/clinicas`;

/** Botones para guardar la próxima clínica en el calendario del visitante (Google o archivo .ics). */
export default function AddToCalendar({ dark = true }: { dark?: boolean }) {
  const s = utc(CLINIC.start), e = utc(CLINIC.end);
  const google = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(CLINIC.name + " · Bieneq")}&dates=${s}/${e}&details=${encodeURIComponent(DETAILS)}&location=${encodeURIComponent(CLINIC.place)}`;
  const ics = () => {
    const body = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//BieneqMty//Clinica//ES", "BEGIN:VEVENT", `UID:clinica-${s}@bieneqmty.com`, `DTSTAMP:${utc(new Date().toISOString())}`,
      `DTSTART:${s}`, `DTEND:${e}`, `SUMMARY:${CLINIC.name} · Bieneq`, `DESCRIPTION:${DETAILS}`, `LOCATION:${CLINIC.place}`,
      "BEGIN:VALARM", "TRIGGER:-P1D", "ACTION:DISPLAY", "DESCRIPTION:Mañana empieza la clínica", "END:VALARM", "END:VEVENT", "END:VCALENDAR"].join("\r\n");
    const url = URL.createObjectURL(new Blob([body], { type: "text/calendar" }));
    const a = document.createElement("a"); a.href = url; a.download = "clinica-bieneq.ics"; a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  return (
    <div className={"addcal" + (dark ? "" : " light")}>
      <span className="mono">Guardar la fecha</span>
      <a href={google} target="_blank" rel="noopener noreferrer">Google Calendar</a>
      <button type="button" onClick={ics}>Apple / Outlook</button>
    </div>
  );
}
