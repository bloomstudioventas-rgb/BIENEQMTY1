import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { Check, DoneButton, ProgressBar } from "@/components/aula/Progress";
import { embedUrl } from "@/components/aula/video";
import { COURSES, courseUrl, waLink } from "@/lib/data";
import { myCourses } from "@/lib/server/aula";

export default async function Leccion({ params }: { params: Promise<{ curso: string; n: string }> }) {
  const { curso, n: ns } = await params;
  const c = COURSES.find(x => x.id === curso);
  const n = Number(ns);
  if (!c || !Number.isInteger(n) || n < 1 || n > c.mods.length) notFound();
  if (!(await myCourses()).includes(c.id)) redirect(courseUrl(c));
  const src = embedUrl(c.videos?.[n - 1]);
  const prev = n > 1 ? `/aula/${c.id}/${n - 1}` : null, next = n < c.mods.length ? `/aula/${c.id}/${n + 1}` : null;
  return (
    <section className="au-lesson">
      <div className="wrap au-lgrid">
        <div>
          <div className="crumb"><Link href="/aula">Mi aula</Link><span>/</span><Link href={`/aula/${c.id}`}>{c.short}</Link><span>/</span><span>Lección {n}</span></div>
          <div className="au-video">
            {src
              ? <iframe src={src} title={c.mods[n - 1]} allow="autoplay; fullscreen; picture-in-picture; encrypted-media" allowFullScreen />
              : <div className="au-soon"><span className="mono">Lección {n}</span><b>Video en preparación</b><span>Esta lección se publica pronto. Te avisamos cuando esté lista.</span></div>}
          </div>
          <span className="mono au-n">Lección {n} de {c.mods.length}</span>
          <h1 className="disp au-h">{c.mods[n - 1]}</h1>
          <DoneButton course={c.id} n={n} next={next ?? undefined} />
          <nav className="au-nav" aria-label="Lecciones">
            {prev ? <Link href={prev}>← Anterior</Link> : <span />}
            {next ? <Link href={next}>Siguiente →</Link> : <Link href={`/aula/${c.id}`}>Volver al temario</Link>}
          </nav>
          <p className="au-help">¿Dudas sobre esta lección? <a href={waLink(`Hola BieneqMty, tengo una duda de la lección ${n} (${c.mods[n - 1]}) del curso ${c.title}.`)} target="_blank" rel="noopener noreferrer">Pregúntanos por WhatsApp →</a></p>
        </div>
        <aside className="au-side">
          <b>{c.title}</b>
          <ProgressBar course={c.id} total={c.mods.length} />
          <ol>
            {c.mods.map((m, i) => (
              <li key={m}><Link href={`/aula/${c.id}/${i + 1}`} aria-current={i + 1 === n ? "page" : undefined}><Check course={c.id} n={i + 1} /><span>{m}</span></Link></li>
            ))}
          </ol>
        </aside>
      </div>
    </section>
  );
}
