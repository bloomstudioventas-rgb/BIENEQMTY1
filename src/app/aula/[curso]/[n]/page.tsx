import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { Exercise, Notes } from "@/components/aula/LessonExtras";
import { Check, DoneButton, ProgressBar } from "@/components/aula/Progress";
import Slides from "@/components/aula/Slides";
import VideoLesson from "@/components/aula/VideoLesson";
import { embedUrl } from "@/components/aula/video";
import { COURSES, courseUrl, waLink } from "@/lib/data";
import { lessonsOf } from "@/lib/lessons";
import { myCourses } from "@/lib/server/aula";

export default async function Leccion({ params }: { params: Promise<{ curso: string; n: string }> }) {
  const { curso, n: ns } = await params;
  const c = COURSES.find(x => x.id === curso);
  const n = Number(ns);
  if (!c || !Number.isInteger(n) || n < 1 || n > c.mods.length) notFound();
  if (!(await myCourses()).includes(c.id)) redirect(courseUrl(c));
  const L = lessonsOf(c.id)[n - 1];
  const src = embedUrl(L?.video, L?.chapters?.[0]);
  const synced = !!(src && L?.chapters?.length);
  const total = c.mods.length;
  const prev = n > 1 ? `/aula/${c.id}/${n - 1}` : null, next = n < total ? `/aula/${c.id}/${n + 1}` : null;
  const id = `${c.id}-${n}`;
  return (
    <section className="au-lesson">
      <div className="wrap au-lgrid">
        <div className="au-main">
          <div className="crumb"><Link href="/aula">Mi aula</Link><span>/</span><Link href={`/aula/${c.id}`}>{c.short}</Link><span>/</span><span>Lección {n}</span></div>
          {synced && src && L ? (
            <VideoLesson src={src} title={c.mods[n - 1]} slides={L.slides} chapters={L.chapters!} course={c.id} n={n} next={next ?? `/aula/${c.id}`} />
          ) : src ? (
            <div className="au-video"><iframe src={src} title={c.mods[n - 1]} allow="autoplay; fullscreen; picture-in-picture; encrypted-media" allowFullScreen /></div>
          ) : L ? (
            <Slides slides={L.slides} course={c.id} n={n} next={next ?? `/aula/${c.id}`} />
          ) : (
            <div className="au-video"><div className="au-soon"><span className="mono">Lección {n}</span><b>Contenido en preparación</b><span>Esta lección se publica pronto. Te avisamos cuando esté lista.</span></div></div>
          )}
          <div className="au-head">
            <div>
              <span className="mono au-n">Lección {n} de {total}{L ? ` · ${L.min} min aprox.` : ""}{src ? " · Video" : L ? " · Presentación interactiva" : ""}</span>
              <h1 className="disp au-h">{c.mods[n - 1]}</h1>
            </div>
            <DoneButton course={c.id} n={n} next={next ?? undefined} />
          </div>
          {!src && L && <p className="au-tip">Usa las flechas del teclado o desliza con el dedo para avanzar. La lección se marca como vista al llegar a la última diapositiva.</p>}
          {src && L && !synced && (
            <details className="au-deck"><summary>Presentación de apoyo ({L.slides.length} diapositivas)</summary><Slides slides={L.slides} course={c.id} n={n} next={next ?? undefined} /></details>
          )}
          {L && (
            <div className="lx">
              <section className="lx-card lx-keys"><span className="mono">Puntos clave</span><h2>Para recordar</h2><ol>{L.keys.map(k => <li key={k}>{k}</li>)}</ol></section>
              <Exercise id={id} t={L.exercise.t} steps={L.exercise.steps} />
              <Notes id={id} />
            </div>
          )}
          <nav className="au-nav" aria-label="Lecciones">
            {prev ? <Link href={prev}>← {c.mods[n - 2]}</Link> : <span />}
            {next ? <Link href={next}>{c.mods[n]} →</Link> : <Link href={`/aula/${c.id}`}>Volver al temario →</Link>}
          </nav>
          <p className="au-help">¿Dudas sobre esta lección? <a href={waLink(`Hola BieneqMty, tengo una duda de la lección ${n} (${c.mods[n - 1]}) del curso ${c.title}.`)} target="_blank" rel="noopener noreferrer">Pregúntanos por WhatsApp →</a></p>
        </div>
        <aside className="au-side">
          <Link href={`/aula/${c.id}`} className="au-side-t">{c.title}</Link>
          <ProgressBar course={c.id} total={total} />
          <ol>
            {c.mods.map((m, i) => (
              <li key={m}><Link href={`/aula/${c.id}/${i + 1}`} aria-current={i + 1 === n ? "page" : undefined}><Check course={c.id} n={i + 1} /><span>{m}<small>{lessonsOf(c.id)[i]?.min ? `${lessonsOf(c.id)[i].min} min` : "Próximamente"}</small></span></Link></li>
            ))}
          </ol>
        </aside>
      </div>
    </section>
  );
}
