import Link from "next/link";
import { Arrow } from "@/components/icons";

export default function NotFound() {
  return (
    <section className="nf grid-bg">
      <div className="wrap">
        <span className="mono lime">Error 404</span>
        <h1 className="disp">Esta página <span className="lime">se desherró.</span></h1>
        <p className="lead">No encontramos lo que buscabas. Quizá cambió de lugar; estos son los caminos más comunes:</p>
        <div className="nf-links">
          <Link href="/citas"><b>Agendar una cita</b><span>Presencial o videollamada</span><Arrow /></Link>
          <Link href="/clinicas"><b>Próxima clínica</b><span>Fechas y planes</span><Arrow /></Link>
          <Link href="/tienda"><b>Tienda</b><span>Herramientas</span><Arrow /></Link>
          <Link href="/ebooks"><b>Guías gratis</b><span>Ebooks en PDF</span><Arrow /></Link>
        </div>
        <Link className="btn btn-lime" href="/">Volver al inicio <Arrow /></Link>
      </div>
    </section>
  );
}
