"use client";
import { useEffect, useRef, useState } from "react";
import { Arrow, Close } from "./icons";
import { track } from "@/lib/track";

export type Upsell = { id: string; n: string; title: string; price: string; cover: string; ready: boolean };
type Props = { id: string; title: string; next: string; paid: Upsell[]; pack: { price: string; full: string; credit: string; until?: string }; privacy?: boolean; cls?: string; label?: string; more?: string };

const KEY = "bq-lead";

/** De dónde llegó el visitante: campaña (utm_*), página que lo envió o «directo». */
const origen = () => {
  const q = new URLSearchParams(location.search);
  const utm = ["utm_source", "utm_medium", "utm_campaign"].map(k => q.get(k)).filter(Boolean).join(" / ");
  if (utm) return utm.slice(0, 200);
  try { if (document.referrer) { const h = new URL(document.referrer).hostname; if (h !== location.hostname) return h; } } catch {}
  return "directo";
};

/**
 * Descarga de una guía gratuita: pide nombre, WhatsApp y correo una sola vez.
 * Al terminar, la guía se descarga y el panel invita a seguir con las guías prácticas.
 */
export default function FreeGet({ id, title, next, paid, pack, privacy, cls = "btn btn-ink", label = "Descargar gratis", more = "#guias" }: Props) {
  const dlg = useRef<HTMLDialogElement>(null);
  const [step, setStep] = useState<"form" | "done">("form");
  const [name, setName] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const url = `/api/ebooks/gratis/${id}`;

  // Si llegó desde un enlace de descarga sin registro (?guia=id), abre el formulario de esa guía.
  useEffect(() => {
    if (new URLSearchParams(location.search).get("guia") === id && !document.querySelector("dialog[open]")) dlg.current?.showModal();
  }, [id]);

  const download = () => {
    const a = document.createElement("a");
    a.href = url; a.download = ""; document.body.appendChild(a); a.click(); a.remove();
  };

  const open = () => {
    const known = localStorage.getItem(KEY);
    if (known) { setName(known); setStep("done"); download(); track("ebook_descarga", { guia: id }); }
    else setStep("form");
    dlg.current?.showModal();
  };

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setBusy(true); setErr("");
    try {
      const r = await fetch("/api/ebooks/lead", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({
        id, nombre: f.get("nombre"), whatsapp: f.get("whatsapp"), email: f.get("email"), acepto: f.get("acepto") === "on", web: f.get("web"), origen: origen(),
      }) });
      const d = await r.json().catch(() => ({}));
      if (!r.ok) { setErr(d.error || "No pudimos registrar tus datos. Intenta de nuevo."); return; }
      const first = String(f.get("nombre") || "").trim().split(" ")[0];
      localStorage.setItem(KEY, first);
      setName(first);
      track("ebook_gratis", { guia: id });
      download();
      setStep("done");
    } catch { setErr("Sin conexión. Intenta de nuevo."); } finally { setBusy(false); }
  }

  const main = paid.find(p => p.id === next) ?? paid[0];
  const rest = paid.filter(p => p !== main);
  const close = () => dlg.current?.close();

  return (
    <>
      <button className={cls} onClick={open}>{label} <Arrow /></button>
      <dialog ref={dlg} className="fg" aria-label={`Descargar ${title}`} onClick={e => { if (e.target === dlg.current) close(); }}>
        <div className="fg-in">
          <button className="x fg-x" aria-label="Cerrar" onClick={close}><Close /></button>
          {step === "form" ? (
            <form onSubmit={submit} className="fg-form">
              <span className="mono" style={{ color: "var(--lime-d)" }}>Descarga gratuita · PDF</span>
              <h2 className="disp">{title}</h2>
              <p className="fg-lead">Déjanos tus datos y la guía se descarga al instante. Solo te lo pedimos una vez.</p>
              <label>Nombre<input name="nombre" required autoComplete="given-name" maxLength={80} placeholder="Tu nombre" /></label>
              <div className="fg-two">
                <label>WhatsApp<input name="whatsapp" required type="tel" inputMode="tel" autoComplete="tel" maxLength={20} placeholder="81 1234 5678" /></label>
                <label>Correo<input name="email" required type="email" autoComplete="email" maxLength={120} placeholder="tu@correo.com" /></label>
              </div>
              <input name="web" tabIndex={-1} autoComplete="off" className="fg-hp" aria-hidden="true" />
              <label className="fg-ok"><input type="checkbox" name="acepto" required /> <span>Acepto recibir esta guía y novedades de BieneqMty por WhatsApp y correo. Puedo pedir que borren mis datos cuando quiera.{privacy && <> Consulta el <a href="/privacidad" target="_blank" rel="noopener noreferrer">aviso de privacidad</a>.</>}</span></label>
              {err && <p className="fg-err" role="alert">{err}</p>}
              <button className="btn btn-lime" disabled={busy}>{busy ? "Preparando tu guía…" : <>Descargar mi guía <Arrow /></>}</button>
            </form>
          ) : (
            <div className="fg-done">
              <span className="mono" style={{ color: "var(--lime-d)" }}>Descarga en curso</span>
              <h2 className="disp">¡Listo{name ? `, ${name}` : ""}! Tu guía va en camino.</h2>
              <p className="fg-lead">Revisa tus descargas. ¿No empezó? <a href={url} download>Descárgala aquí</a>.</p>
              <div className="fg-up">
                <span className="mono">El siguiente paso que te recomendamos</span>
                <div className="fg-main">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={main.cover} alt="" width={120} height={155} />
                  <div>
                    <small>{main.n}</small>
                    <b>{main.title}</b>
                    <p>La guía gratuita te da el porqué. Esta te da el cómo: pasos concretos, hojas para imprimir y alertas claras.</p>
                    <div className="fg-cta"><strong>{main.price}</strong><a className="btn btn-lime" href={more} onClick={close}>{main.ready ? "Ver la guía" : "Conocer la guía"} <Arrow /></a></div>
                  </div>
                </div>
                <div className="fg-rest">
                  {rest.map(p => (
                    <a key={p.id} href={more} onClick={close}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={p.cover} alt="" width={48} height={62} /><span><small>{p.n}</small>{p.title}</span><em>{p.price}</em>
                    </a>
                  ))}
                </div>
                <p className="fg-pack"><b>Las 3 guías por {pack.price}</b>{pack.until ? <> en lugar de {pack.full}, solo hasta el {pack.until}</> : null}. Y lo que pagues se descuenta de tu primer curso en línea, hasta {pack.credit}.</p>
              </div>
            </div>
          )}
        </div>
      </dialog>
    </>
  );
}
