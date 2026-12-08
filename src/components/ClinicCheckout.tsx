"use client";
import { useEffect, useRef, useState } from "react";
import { CLINIC, COMPANION, EXTRAS, TIERS, money, waLink } from "@/lib/data";
import { clinicKey, companionPrice } from "@/lib/offers";
import { track } from "@/lib/track";
import { Arrow, Close, Wa } from "./icons";

type Mode = "presencial" | "online";
const STEPS = ["Modalidad", "Plan", "Detalles", "Tus datos", "Pago"];

/** Abre la inscripción desde cualquier botón: `openCheckout()` o `openCheckout("p-Practicante")`. */
export const openCheckout = (plan?: string) => dispatchEvent(new CustomEvent("bq-inscribir", { detail: plan }));

/**
 * Inscripción a la clínica en 5 pasos dentro de una ventana: modalidad, plan, extras y personas,
 * datos de contacto y forma de pago (Mercado Pago o transferencia por WhatsApp).
 * El precio final siempre lo calcula el servidor a partir de la selección.
 */
export default function ClinicCheckout({ mp, privacy }: { mp: boolean; privacy?: boolean }) {
  const dlg = useRef<HTMLDialogElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const [mode, setMode] = useState<Mode>("presencial");
  const [plan, setPlan] = useState("Practicante");
  const [ex, setEx] = useState<string[]>([]);
  const [n, setN] = useState(1);
  const [comp, setComp] = useState(0);
  const [compStay, setCompStay] = useState(false);
  const [who, setWho] = useState({ nombre: "", whatsapp: "", email: "", acepto: false, web: "" });
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const open = (e: Event) => {
      const v = (e as CustomEvent<string | undefined>).detail;
      const m = v && /^([po])-(\w+)$/.exec(v);
      if (m) {
        const md: Mode = m[1] === "p" ? "presencial" : "online";
        setMode(md); setPlan(m[2]); setStep(2);
      } else setStep(0);
      setErr(""); setDir(1);
      dlg.current?.showModal();
      track("inscripcion_inicio", { plan: v ?? "" });
    };
    addEventListener("bq-inscribir", open);
    try { const s = JSON.parse(localStorage.getItem("bq-inscripcion") || "{}"); if (s.nombre) queueMicrotask(() => setWho(w => ({ ...w, nombre: s.nombre, whatsapp: s.whatsapp || "", email: s.email || "" }))); } catch {}
    return () => removeEventListener("bq-inscribir", open);
  }, []);

  const tiers = TIERS[mode];
  const tier = tiers.find(t => t.n === plan) ?? tiers[0];
  const pres = mode === "presencial";
  const extras = pres ? EXTRAS.filter(e => ex.includes(e.id)) : [];
  const each = tier.p + extras.reduce((s, e) => s + e.p, 0);
  const c = pres ? comp : 0;
  const total = each * n + c * companionPrice(compStay);
  const name = (pres ? "Presencial " : "Online ") + tier.n;
  const item = clinicKey(mode, tier.n, extras.map(e => e.id), n, c, compStay);
  const oyente = TIERS.presencial.find(t => t.n === "Oyente")?.p ?? COMPANION.p;
  const stayFull = EXTRAS.find(e => e.id === "estancia")?.p ?? COMPANION.stay;
  const compTxt = c ? ` + ${c} acompañante${c > 1 ? "s" : ""}${compStay ? " con estancia" : ""}` : "";

  const go = (to: number) => { setDir(to > step ? 1 : -1); setErr(""); setStep(to); body.current?.scrollTo({ top: 0 }); };
  const close = () => dlg.current?.close();
  const pickMode = (m: Mode) => { setMode(m); if (!TIERS[m].some(t => t.n === plan)) setPlan((TIERS[m].find(t => t.hl) ?? TIERS[m][0]).n); go(1); };

  const validWho = () => {
    if (who.nombre.trim().length < 2) return "Escribe tu nombre.";
    if (who.whatsapp.replace(/\D/g, "").length < 10) return "Escribe tu WhatsApp a 10 dígitos.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(who.email.trim())) return "Revisa tu correo.";
    if (!who.acepto) return "Necesitamos tu autorización para contactarte.";
    return "";
  };
  const next = () => {
    if (step === 3) { const e = validWho(); if (e) { setErr(e); return; } try { localStorage.setItem("bq-inscripcion", JSON.stringify({ nombre: who.nombre, whatsapp: who.whatsapp, email: who.email })); } catch {} }
    go(step + 1);
  };

  const register = (metodo: string) => fetch("/api/clinica/registro", {
    method: "POST", headers: { "Content-Type": "application/json" }, signal: AbortSignal.timeout(7000),
    body: JSON.stringify({ ...who, item, metodo, origen: new URLSearchParams(location.search).get("utm_source") || (document.referrer ? new URL(document.referrer).host : "directo") }),
  }).catch(() => null);

  const payMp = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    const f = e.currentTarget;
    await register("mercadopago");
    track("inscripcion_pago", { metodo: "mercadopago", value: total });
    f.submit();
  };
  const msg = `Hola BieneqMty, quiero inscribirme a la ${CLINIC.name} (${CLINIC.dates}).\n• Plan: ${name} (${money(tier.p)})` +
    (extras.length ? `\n• Extras: ${extras.map(x => `${x.n} (${money(x.p)})`).join(", ")}` : "") +
    `\n• Personas: ${n}` + (c ? `\n• Promo acompañante: ${c} oyente${c > 1 ? "s" : ""}${compStay ? " con estancia" : " sin estancia"} (${money(companionPrice(compStay))} c/u)` : "") + `\n• Total: ${money(total)}\n• Nombre: ${who.nombre}\n\nQuiero pagar por transferencia. ¿Me pasan los datos?`;
  const payWa = () => { register("transferencia"); track("inscripcion_pago", { metodo: "transferencia", value: total }); };

  return (
    <dialog ref={dlg} className="ck" aria-label="Inscripción a la clínica" onClick={e => { if (e.target === dlg.current) close(); }}>
      <header className="ck-top">
        <div>
          <span className="mono">{CLINIC.name} · {CLINIC.short}</span>
          <b>Paso {step + 1} de {STEPS.length} · {STEPS[step]}</b>
        </div>
        <button type="button" className="x ck-x" aria-label="Cerrar" onClick={close}><Close /></button>
        <ol className="ck-bar" aria-hidden="true">{STEPS.map((s, i) => <li key={s} className={i < step ? "ck-ok-s" : i === step ? "ck-cur" : ""} />)}</ol>
      </header>

      <div className="ck-body" ref={body}>
        <div key={step} className={"ck-step " + (dir > 0 ? "fwd" : "back")}>
          {step === 0 && <>
            <h2>¿Cómo quieres <em>vivirla?</em></h2>
            <div className="ck-modes">
              <button type="button" className={mode === "presencial" ? "on" : ""} onClick={() => pickMode("presencial")}>
                <span className="ck-ic"><svg viewBox="0 0 24 24"><path d="M12 21s-7-6.1-7-11.5A7 7 0 0 1 19 9.5C19 14.9 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg></span>
                <b>Presencial</b><small>En {CLINIC.place}, con caballos reales</small><em>desde {money(Math.min(...TIERS.presencial.map(t => t.p)))}</em>
              </button>
              <button type="button" className={mode === "online" ? "on" : ""} onClick={() => pickMode("online")}>
                <span className="ck-ic"><svg viewBox="0 0 24 24"><rect x="2" y="6" width="14" height="12" rx="2" /><path d="m16 10 6-3v10l-6-3" /></svg></span>
                <b>En línea</b><small>En vivo por Zoom, desde cualquier lugar</small><em>desde {money(Math.min(...TIERS.online.map(t => t.p)))}</em>
              </button>
            </div>
          </>}

          {step === 1 && <>
            <h2>Elige tu <em>plan</em></h2>
            <div className="ck-plans" role="radiogroup" aria-label="Plan">
              {tiers.map(t => (
                <button type="button" role="radio" aria-checked={plan === t.n} key={t.n} className={plan === t.n ? "on" : ""} onClick={() => setPlan(t.n)}>
                  <span className="ck-pl-h"><b>{(pres ? "" : "Online ") + t.n}</b>{t.hl && <i>Recomendado</i>}<em>{money(t.p)}</em></span>
                  <small>{t.d}</small>
                  <ul>{t.inc.slice(0, 4).map(x => <li key={x}>{x}</li>)}</ul>
                  {t.lim && <span className="ck-lim">{t.lim}</span>}
                </button>
              ))}
            </div>
          </>}

          {step === 2 && <>
            <h2>Últimos <em>detalles</em></h2>
            {pres ? (
              <fieldset className="ck-ex">
                <legend>Extras opcionales</legend>
                {EXTRAS.map(x => (
                  <label key={x.id} className={ex.includes(x.id) ? "on" : ""}>
                    <input type="checkbox" checked={ex.includes(x.id)} onChange={e => setEx(v => e.target.checked ? [...v, x.id] : v.filter(i => i !== x.id))} />
                    <span><b>{x.n}</b><small>{x.d}</small></span><em>+{money(x.p)}</em>
                  </label>
                ))}
              </fieldset>
            ) : <p className="ck-note">Los planes en línea no incluyen traslado ni hospedaje: solo necesitas buena conexión.</p>}
            {pres && (
              <div className={"ck-promo" + (c ? " on" : "")}>
                <span className="ck-promo-tag">Promo · Trae a alguien</span>
                <b>Tu acompañante entra como Oyente por {money(COMPANION.p)}</b>
                <small>En lugar de {money(oyente)}. Teoría de ambos días, observación de prácticas, comida y constancia. Con estancia, su hospedaje cuesta {money(COMPANION.stay)} en lugar de {money(stayFull)}.</small>
                <div className="ck-promo-row">
                  <span>Acompañantes</span>
                  <div className="ck-cnt">
                    <button type="button" onClick={() => setComp(v => Math.max(0, v - 1))} disabled={comp === 0} aria-label="Un acompañante menos">−</button>
                    <output aria-live="polite">{comp}</output>
                    <button type="button" onClick={() => setComp(v => Math.min(COMPANION.max, v + 1))} disabled={comp === COMPANION.max} aria-label="Un acompañante más">+</button>
                  </div>
                </div>
                {c > 0 && (
                  <div className="ck-seg" role="radiogroup" aria-label="Estancia del acompañante">
                    <button type="button" role="radio" aria-checked={!compStay} className={!compStay ? "on" : ""} onClick={() => setCompStay(false)}>Sin estancia<em>{money(companionPrice(false))} c/u</em></button>
                    <button type="button" role="radio" aria-checked={compStay} className={compStay ? "on" : ""} onClick={() => setCompStay(true)}>Con estancia<em>{money(companionPrice(true))} c/u</em></button>
                  </div>
                )}
                {c > 0 && <p className="ck-save">Ahorras {money(c * (oyente - COMPANION.p + (compStay ? stayFull - COMPANION.stay : 0)))}</p>}
              </div>
            )}
            <div className="ck-n">
              <span><b>{pres ? "Personas con este plan" : "¿Cuántas personas?"}</b><small>El precio es por persona.</small></span>
              <div>
                <button type="button" onClick={() => setN(v => Math.max(1, v - 1))} disabled={n === 1} aria-label="Una persona menos">−</button>
                <output aria-live="polite">{n}</output>
                <button type="button" onClick={() => setN(v => Math.min(10, v + 1))} disabled={n === 10} aria-label="Una persona más">+</button>
              </div>
            </div>
          </>}

          {step === 3 && <>
            <h2>¿A quién <em>inscribimos?</em></h2>
            <p className="ck-note">Con estos datos te confirmamos tu lugar y te mandamos los detalles{n + c > 1 ? ". Los nombres de las demás personas nos los pasas por WhatsApp" : ""}.</p>
            <div className="ck-form">
              <label>Nombre completo<input value={who.nombre} onChange={e => setWho({ ...who, nombre: e.target.value })} autoComplete="name" /></label>
              <div className="ck-two">
                <label>WhatsApp<input value={who.whatsapp} onChange={e => setWho({ ...who, whatsapp: e.target.value })} inputMode="tel" autoComplete="tel" placeholder="10 dígitos" /></label>
                <label>Correo<input value={who.email} onChange={e => setWho({ ...who, email: e.target.value })} type="email" autoComplete="email" /></label>
              </div>
              <input value={who.web} onChange={e => setWho({ ...who, web: e.target.value })} tabIndex={-1} autoComplete="off" className="fg-hp" aria-hidden="true" />
              <label className="ck-ok"><input type="checkbox" checked={who.acepto} onChange={e => setWho({ ...who, acepto: e.target.checked })} /><span>Acepto que BieneqMty me contacte por WhatsApp y correo sobre mi inscripción.{privacy && <> Consulta el <a href="/privacidad" target="_blank" rel="noopener noreferrer">aviso de privacidad</a>.</>}</span></label>
            </div>
          </>}

          {step === 4 && <>
            <h2>¿Cómo quieres <em>pagar?</em></h2>
            <div className="ck-pay">
              {mp && (
                <form action="/api/academia/checkout" method="post" onSubmit={payMp} className="ck-opt main">
                  <input type="hidden" name="item" value={item} />
                  <span className="ck-ic"><svg viewBox="0 0 24 24"><rect x="2" y="5" width="20" height="14" rx="2" /><path d="M2 10h20M6 15h4" /></svg></span>
                  <span><b>Mercado Pago</b><small>Tarjeta, OXXO u otros medios. Tu lugar queda apartado al aprobarse el pago.</small></span>
                  <button className="btn btn-lime" type="submit" disabled={busy}>{busy ? "Abriendo Mercado Pago…" : <>Pagar {money(total)} <Arrow /></>}</button>
                </form>
              )}
              <div className={"ck-opt" + (mp ? "" : " main")}>
                <span className="ck-ic"><svg viewBox="0 0 24 24"><path d="M3 10 12 4l9 6M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18" /></svg></span>
                <span><b>Transferencia bancaria</b><small>Se abre WhatsApp con tu inscripción lista y te mandamos los datos para transferir.</small></span>
                <a className={"btn " + (mp ? "btn-line" : "btn-lime")} href={waLink(msg)} target="_blank" rel="noopener noreferrer" onClick={payWa}><Wa /> Pedir datos por WhatsApp</a>
              </div>
            </div>
          </>}
          {err && <p className="ck-err" role="alert">{err}</p>}
        </div>
      </div>

      <footer className="ck-foot">
        <div className="ck-sum">
          <span>{step === 0 ? "Elige una modalidad" : `${name}${extras.length ? " + " + extras.map(x => x.n.toLowerCase()).join(" + ") : ""}${n > 1 ? ` × ${n}` : ""}${compTxt}`}</span>
          {step > 0 && <b>{money(total)}</b>}
        </div>
        <div className="ck-nav">
          {step > 0 && <button type="button" className="btn btn-line" onClick={() => go(step - 1)}>Atrás</button>}
          {step > 0 && step < 4 && <button type="button" className="btn btn-lime" onClick={next}>Continuar <Arrow /></button>}
        </div>
      </footer>
    </dialog>
  );
}
