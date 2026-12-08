import type { Metadata } from "next";
import Admin from "@/components/aula/Admin";

export const metadata: Metadata = { title: "Accesos de la Academia", robots: { index: false, follow: false } };

export default function AdminPage() {
  return (
    <section className="au-top grid-bg" style={{ minHeight: "100vh" }}>
      <div className="wrap" style={{ maxWidth: 720 }}>
        <span className="mono lime">Solo para el equipo Bieneq</span>
        <h1 className="disp">Dar <span className="lime">acceso.</span></h1>
        <p className="lead">Genera el enlace personal de un alumno que pagó por transferencia o WhatsApp, o que perdió su acceso. Sirve para cursos y ebooks.</p>
        <Admin />
      </div>
    </section>
  );
}
