"use client";
import { useEffect, useRef, useState } from "react";
import { track } from "@/lib/track";
import { waLink } from "@/lib/data";
import { Arrow, Wa } from "./icons";

type Mode = "presencial" | "online";
const MODES: Record<Mode, { n: string; p: string; d: string; ic: React.ReactNode }> = {
  presencial: { n: "Clínica presencial", p: "Precio personalizado", d: "Evaluación física completa en Monterrey: aplomos, recorte correctivo y plan de rehabilitación.", ic: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12Z" /><circle cx="12" cy="9" r="2.5" /></svg> },
  online: { n: "Videollamada", p: "$1,500 MXN", d: "Asesoría remota en video HD. Revisión de radiografías y videos de movimiento desde cualquier lugar.", ic: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="6" width="13" height="12" rx="2" /><path d="m16 10 5-3v10l-5-3" /></svg> },
};
const TIMES = ["09:00", "10:00", "11:00", "12:00", "14:00", "15:00", "16:00", "17:00"];
const MES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
const DIA = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];
const STEPS = ["Modalidad", "Fecha y hora", "Tus datos", "Confirmar"];
const DRAFT = "bq-cita";
const PREP: Record<Mode, string[]> = {
  presencial: ["Caballo limpio y con los cascos secos", "Un espacio plano y firme para verlo caminar", "Historial de herrajes o tratamientos, si lo tienes"],
  online: ["Video del caballo caminando de frente, de lado y de espaldas", "Fotos de los cuatro cascos (de lado y por abajo)", "Radiografías, si las tienes", "Buena conexión y el teléfono cargado"],
};
const fmt = (d: Date) => `${DIA[d.getDay()]} ${d.getDate()} de ${MES[d.getMonth()]}`;
const lineBtn = { color: "var(--ink)", borderColor: "rgba(11,38,24,.3)" };
const Lime = ({ children }: { children: React.ReactNode }) => <span style={{ color: "var(--lime-d)" }}>{children}</span>;

type Form = { name: string; wa: string; email: string; horse: string; msg: string };
type Field = Exclude<keyof Form, "msg">;
const CHECKS: [Field, (v: string) => boolean, string][] = [
  ["name", v => v.length > 1, "Escribe tu nombre"],
  ["wa", v => v.replace(/\D/g, "").length >= 10, "Número a 10 dígitos o más"],
  ["email", v => /^\S+@\S+\.\S+$/.test(v), "Correo no válido"],
  ["horse", v => v.length > 0, "¿Cómo se llama tu caballo?"],
];

export default function Booking() {
  const [step, setStep] = useState(1);
  const [mode, setMode] = useState<Mode | null>(null);
  const [date, setDate] = useState<Date | null>(null);
  const [time, setTime] = useState<string | null>(null);
  const [form, setForm] = useState<Form>({ name: "", wa: "", email: "", horse: "", msg: "" });
  const [err, setErr] = useState<Partial<Record<Field, string>>>({});
  const [today, setToday] = useState<Date | null>(null);
  const [view, setView] = useState<Date | null>(null);
  const panel = useRef<HTMLDivElement>(null);
  const first = useRef(true);

  // La fecha de hoy y el modo inicial (#videollamada / #presencial) se leen en el navegador.
  useEffect(() => {
    const t = new Date(); t.setHours(0, 0, 0, 0);
    setToday(t); setView(new Date(t.getFullYear(), t.getMonth(), 1));
    if (location.hash === "#videollamada") setMode("online");
    if (location.hash === "#presencial") setMode("presencial");
    try {
      const d = JSON.parse(sessionStorage.getItem(DRAFT) || "null");
      if (d?.form) setForm(f => ({ ...f, ...d.form }));
      if (d?.mode && !location.hash) setMode(d.mode);
    } catch {}
  }, []);

  // Guarda el borrador en esta pestaña para no perder lo escrito si se recarga.
  useEffect(() => {
    try { sessionStorage.setItem(DRAFT, JSON.stringify({ mode, form })); } catch {}
  }, [mode, form]);

  useEffect(() => {
    if (first.current) { first.current = false; return; }
    panel.current?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
  }, [step]);

  const m = mode && MODES[mode];
  const upd = (k: keyof Form, v: string) => setForm(f => ({ ...f, [k]: v }));

  const next = () => {
    if (step === 3) {
      const e: Partial<Record<Field, string>> = {};
      let firstBad: Field | null = null;
      for (const [k, ok, msg] of CHECKS) if (!ok(form[k].trim())) { e[k] = msg; firstBad ??= k; }
      setErr(e);
      if (firstBad) { document.getElementById("f-" + firstBad)?.focus(); return; }
    }
    setStep(s => s + 1);
  };

  const nav = ({ back, label, ok }: { back?: boolean; label: string; ok: boolean }) => (
    <div className="nav-b">
      {back ? <button className="btn btn-line" style={lineBtn} onClick={() => setStep(s => s - 1)}>Atrás</button> : <span />}
      <button className="btn btn-ink" onClick={next} disabled={!ok} style={ok ? undefined : { opacity: 0.4, cursor: "not-allowed" }}>{label} <Arrow /></button>
    </div>
  );

  let body: React.ReactNode = null;
  if (step === 1) body = (
    <>
      <h2 className="disp">¿Cómo quieres tu <Lime>evaluación?</Lime></h2>
      <div className="modes">
        {(Object.keys(MODES) as Mode[]).map(k => (
          <button key={k} className="mode" aria-pressed={mode === k} onClick={() => setMode(k)}>
            {MODES[k].ic}<b>{MODES[k].n}</b><span>{MODES[k].d}</span>
            <em>{MODES[k].p}{k === "presencial" && <> <small>se cotiza según el caso</small></>}</em>
          </button>
        ))}
      </div>
      {nav({ label: "Elegir fecha", ok: !!mode })}
    </>
  );

  if (step === 2 && today && view) {
    const y = view.getFullYear(), mo = view.getMonth(), firstDay = new Date(y, mo, 1).getDay(), days = new Date(y, mo + 1, 0).getDate();
    const max = new Date(today.getTime() + 60 * 864e5);
    const canPrev = view > new Date(today.getFullYear(), today.getMonth(), 1);
    const canNext = view < new Date(today.getFullYear(), today.getMonth() + 2, 1);
    body = (
      <>
        <h2 className="disp">Elige <Lime>fecha y hora.</Lime></h2>
        <div className="cal-h">
          <button aria-label="Mes anterior" disabled={!canPrev} onClick={() => setView(new Date(y, mo - 1, 1))}>‹</button>
          <b>{MES[mo]} {y}</b>
          <button aria-label="Mes siguiente" disabled={!canNext} onClick={() => setView(new Date(y, mo + 1, 1))}>›</button>
        </div>
        <div className="cal">
          {["D", "L", "M", "M", "J", "V", "S"].map((d, i) => <span className="w" key={i}>{d}</span>)}
          {Array.from({ length: firstDay }, (_, i) => <span key={"e" + i} />)}
          {Array.from({ length: days }, (_, i) => {
            const dt = new Date(y, mo, i + 1);
            const dis = dt <= today || dt.getDay() === 0 || dt > max;
            return <button key={i} disabled={dis} aria-pressed={!!date && +date === +dt} aria-label={fmt(dt)} onClick={() => { setDate(dt); setTime(null); }}>{i + 1}</button>;
          })}
        </div>
        {date ? (
          <>
            <p className="mono" style={{ margin: "20px 0 0" }}>Horarios para el {fmt(date)} (hora de Monterrey)</p>
            <div className="times">{TIMES.map(t => <button key={t} aria-pressed={time === t} onClick={() => setTime(t)}>{t}</button>)}</div>
          </>
        ) : <p className="note" style={{ marginTop: 18 }}>Atendemos de lunes a sábado.</p>}
        {nav({ back: true, label: "Continuar", ok: !!date && !!time })}
      </>
    );
  }

  if (step === 3) {
    const input = (k: Field, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
      <label>{label}
        <input id={"f-" + k} value={form[k]} required aria-invalid={!!err[k]} onChange={e => upd(k, e.target.value)} {...props} />
        <span className="err">{err[k]}</span>
      </label>
    );
    body = (
      <>
        <h2 className="disp">Cuéntanos <Lime>de ti.</Lime></h2>
        <form className="form" noValidate onSubmit={e => { e.preventDefault(); next(); }}>
          {input("name", "Tu nombre", { autoComplete: "name" })}
          {input("wa", "WhatsApp", { type: "tel", inputMode: "tel", autoComplete: "tel" })}
          {input("email", "Correo", { type: "email", autoComplete: "email" })}
          {input("horse", "Nombre del caballo")}
          <label className="full">¿Qué está pasando? (opcional)
            <textarea id="f-msg" rows={4} placeholder="Cojera, cambio de herraje, transición a barefoot…" value={form.msg} onChange={e => upd("msg", e.target.value)} />
          </label>
        </form>
        {nav({ back: true, label: "Revisar", ok: true })}
      </>
    );
  }

  if (step === 4 && m && date) {
    const msg = `Hola José Manuel Luna, me gustaría confirmar una cita de ${m.n} para mi caballo.\n• Fecha: ${fmt(date)}\n• Hora: ${time}\n• Propietario: ${form.name}\n• Caballo: ${form.horse}\n• WhatsApp: ${form.wa}\n• Correo: ${form.email}\n• Mensaje: ${form.msg || "Sin comentarios"}`;
    body = (
      <div className="done">
        <span className="ok"><svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6"><path d="m5 12 5 5 9-10" /></svg></span>
        <h2 className="disp">Todo <Lime>listo.</Lime></h2>
        <p style={{ maxWidth: "46ch", opacity: 0.75, margin: 0 }}>Envía tu solicitud por WhatsApp. Te confirmamos disponibilidad{mode === "presencial" ? " y cotización" : ""} lo antes posible.</p>
        <a className="btn btn-lime" href={waLink(msg)} target="_blank" rel="noopener noreferrer" onClick={() => track("cita_enviada", { modalidad: m.n })}><Wa /> Enviar por WhatsApp</a>
        <button className="btn btn-line" style={lineBtn} onClick={() => setStep(3)}>Editar datos</button>
      </div>
    );
  }

  return (
    <div className="book">
      <div>
        <div className="steps">
          {STEPS.map((t, i) => {
            const label = `${String(i + 1).padStart(2, "0")} · ${t}`;
            return i + 1 < step
              ? <button key={t} type="button" className="ok" onClick={() => setStep(i + 1)} aria-label={`Volver a ${t}`}>✓ {label}</button>
              : <span key={t} className={i + 1 === step ? "on" : ""} aria-current={i + 1 === step ? "step" : undefined}>{label}</span>;
          })}
        </div>
        <div className="panel" ref={panel}>{body}</div>
      </div>
      <aside className="sum" aria-live="polite">
        <span className="mono lime">Tu cita</span>
        <h3>Resumen</h3>
        <div><span>Modalidad</span><span>{m ? m.n : "—"}</span></div>
        <div><span>Fecha</span><span>{date ? fmt(date) : "—"}</span></div>
        <div><span>Hora</span><span>{time || "—"}</span></div>
        <div><span>Caballo</span><span>{form.horse || "—"}</span></div>
        <div><span>Inversión</span><span>{m ? m.p : "—"}</span></div>
        <p className="note">La cita se confirma por WhatsApp. Sin cargos hasta confirmar.</p>
        {mode && (
          <div className="prep">
            <span className="mono lime">Ten listo</span>
            <ul>{PREP[mode].map(x => <li key={x}>{x}</li>)}</ul>
          </div>
        )}
      </aside>
    </div>
  );
}
