import Link from "next/link";
import { ProgressBar, Resume } from "@/components/aula/Progress";
import { COURSES, courseUrl, waLink } from "@/lib/data";
import { myCourses } from "@/lib/server/aula";

export default async function Aula({ searchParams }: { searchParams: Promise<{ acceso?: string }> }) {
  const mine = await myCourses();
  const bad = (await searchParams).acceso === "invalido";
  const own = COURSES.filter(c => mine.includes(c.id)), rest = COURSES.filter(c => !mine.includes(c.id));
  return (
    <>
      <section className="au-top grid-bg">
        <div className="wrap">
          <div className="crumb"><Link href="/">Inicio</Link><span>/</span><Link href="/academia">Academia</Link><span>/</span><span>Mi aula</span></div>
          <h1 className="disp">Mi <span className="lime">aula.</span></h1>
          {bad && <p className="ac-alert" role="alert">Ese enlace de acceso no es válido. Revisa que lo hayas copiado completo o escríbenos por WhatsApp.</p>}
          {!own.length && <p className="lead">Aquí verás tus cursos en línea. Si ya compraste, entra con tu enlace personal o escríbenos y te ayudamos.</p>}
        </div>
      </section>
      <section className="sec paper au-list">
        <div className="wrap">
          {own.length ? (
            <div className="au-cards">
              {own.map(c => (
                <article className="au-card" key={c.id}>
                  <span className="mono">{c.level} · {c.mods.length} lecciones</span>
                  <h2>{c.title}</h2>
                  <ProgressBar course={c.id} total={c.mods.length} />
                  <div className="row"><Resume course={c.id} total={c.mods.length} /><Link className="btn btn-line" href={`/aula/${c.id}`}>Ver temario</Link></div>
                </article>
              ))}
            </div>
          ) : (
            <div className="au-empty">
              <b>Todavía no tienes cursos en este dispositivo.</b>
              <p>¿Ya pagaste? Abre el enlace personal que te dimos al comprar. ¿Lo perdiste? Escríbenos con el correo con el que pagaste.</p>
              <div className="row">
                <Link className="btn btn-ink" href="/academia">Ver cursos</Link>
                <a className="btn btn-line" href={waLink("Hola BieneqMty, ya compré un curso en línea y necesito mi enlace de acceso.")} target="_blank" rel="noopener noreferrer">Recuperar mi acceso</a>
              </div>
            </div>
          )}
          {own.length > 0 && rest.length > 0 && (
            <div className="au-more">
              <h2 className="disp">Sigue <span style={{ color: "var(--lime-d)" }}>aprendiendo.</span></h2>
              <div className="au-mini">{rest.map(c => <Link key={c.id} href={courseUrl(c)}><span className="mono">{c.status}</span><b>{c.title}</b><span>Ver curso →</span></Link>)}</div>
            </div>
          )}
          {own.length > 0 && (
            <form action="/api/academia/salir" method="post" className="au-out"><button type="submit">Cerrar sesión en este dispositivo</button></form>
          )}
        </div>
      </section>
    </>
  );
}
