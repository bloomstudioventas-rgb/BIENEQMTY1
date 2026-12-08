"use client";
import { useState } from "react";
import { COURSES } from "@/lib/data";
import { EBOOKS } from "@/lib/offers";

/** Formulario para generar enlaces de acceso a mano. */
export default function Admin() {
  const [key, setKey] = useState("");
  const [email, setEmail] = useState("");
  const [sel, setSel] = useState<string[]>([]);
  const [books, setBooks] = useState<string[]>([]);
  const [out, setOut] = useState<{ link?: string; error?: string }>({});
  const [copied, setCopied] = useState(false);
  const go = async (e: React.FormEvent) => {
    e.preventDefault(); setCopied(false);
    const r = await fetch("/api/academia/admin", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ key, email, courses: sel, books }) });
    setOut(await r.json());
  };
  const wa = out.link ? `Hola, este es tu enlace personal para entrar a Bieneq Academy. Guárdalo, sirve para entrar desde cualquier dispositivo:\n${out.link}` : "";
  return (
    <form className="ac-admin" onSubmit={go}>
      <label><span>Clave de administrador</span><input type="password" value={key} onChange={e => setKey(e.target.value)} required autoComplete="current-password" /></label>
      <fieldset><legend>Cursos</legend>
        {COURSES.map(c => (
          <label key={c.id} className="chk"><input type="checkbox" checked={sel.includes(c.id)} onChange={e => setSel(s => e.target.checked ? [...s, c.id] : s.filter(x => x !== c.id))} /> {c.title}</label>
        ))}
      </fieldset>
      <fieldset><legend>Ebooks</legend>
        {EBOOKS.map(b => (
          <label key={b.id} className="chk"><input type="checkbox" checked={books.includes(b.id)} onChange={e => setBooks(s => e.target.checked ? [...s, b.id] : s.filter(x => x !== b.id))} /> {b.title}</label>
        ))}
      </fieldset>
      <label><span>Correo o nombre del alumno (opcional, para tu control)</span><input value={email} onChange={e => setEmail(e.target.value)} /></label>
      <button className="btn btn-ink" type="submit">Generar enlace de acceso</button>
      {out.error && <p className="ac-alert" role="alert">{out.error}</p>}
      {out.link && (
        <div className="ac-link">
          <code>{out.link}</code>
          <div className="row">
            <button type="button" className="btn btn-line" onClick={() => { navigator.clipboard.writeText(wa); setCopied(true); }}>{copied ? "✓ Copiado" : "Copiar mensaje para WhatsApp"}</button>
          </div>
        </div>
      )}
    </form>
  );
}
