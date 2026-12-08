import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { Check, Finished, ProgressBar, Resume } from "@/components/aula/Progress";
import { COURSES, courseUrl } from "@/lib/data";
import { courseMinutes, lessonsOf } from "@/lib/lessons";
import { myCourses } from "@/lib/server/aula";

export default async function AulaCurso({ params }: { params: Promise<{ curso: string }> }) {
  const { curso } = await params;
  const c = COURSES.find(x => x.id === curso);
  if (!c) notFound();
  if (!(await myCourses()).includes(c.id)) redirect(courseUrl(c));
  const L = lessonsOf(c.id), mins = courseMinutes(c.id);
  const nextCourse = COURSES.find(x => x.id !== c.id && x.status === "Disponible");
  return (
    <>
      <section className="au-top grid-bg">
        <div className="wrap au-top-g">
          <div>
            <div className="crumb"><Link href="/aula">Mi aula</Link><span>/</span><span>{c.short}</span></div>
            <span className="mono lime">{c.level} · {c.mods.length} lecciones{mins ? ` · ${mins} min aprox.` : ""}</span>
            <h1 className="disp">{c.title}</h1>
            <ProgressBar course={c.id} total={c.mods.length} dark />
            <div className="ctas"><Resume course={c.id} total={c.mods.length} /></div>
          </div>
        </div>
      </section>
      <section className="sec paper au-list">
        <div className="wrap" style={{ maxWidth: 960 }}>
          <Finished course={c.id} total={c.mods.length} title={c.title} next={nextCourse ? [courseUrl(nextCourse), nextCourse.title] : undefined} />
          <div className="head"><span className="num">Temario</span><h2 className="disp">Tu <span style={{ color: "var(--lime-d)" }}>ruta.</span></h2></div>
          <ol className="au-toc">
            {c.mods.map((m, i) => (
              <li key={m}>
                <Link href={`/aula/${c.id}/${i + 1}`}>
                  <Check course={c.id} n={i + 1} />
                  <span className="t"><b>{m}</b>{L[i] && <small>{L[i].keys[0]}</small>}</span>
                  <em>{L[i]?.video ? "Video" : L[i] ? `Presentación · ${L[i].min} min` : "En preparación"}</em>
                </Link>
              </li>
            ))}
          </ol>
          <p className="au-note">Las lecciones en video se agregan a tu aula conforme se publiquen. Mientras tanto, cada lección incluye una presentación interactiva, puntos clave, un ejercicio de observación y espacio para tus notas.</p>
        </div>
      </section>
    </>
  );
}
