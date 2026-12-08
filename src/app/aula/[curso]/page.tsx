import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { Check, ProgressBar, Resume } from "@/components/aula/Progress";
import { COURSES, courseUrl } from "@/lib/data";
import { myCourses } from "@/lib/server/aula";

export default async function AulaCurso({ params }: { params: Promise<{ curso: string }> }) {
  const { curso } = await params;
  const c = COURSES.find(x => x.id === curso);
  if (!c) notFound();
  if (!(await myCourses()).includes(c.id)) redirect(courseUrl(c));
  return (
    <>
      <section className="au-top grid-bg">
        <div className="wrap">
          <div className="crumb"><Link href="/aula">Mi aula</Link><span>/</span><span>{c.short}</span></div>
          <span className="mono lime">{c.level} · {c.dur}</span>
          <h1 className="disp">{c.title}</h1>
          <ProgressBar course={c.id} total={c.mods.length} dark />
          <div className="ctas"><Resume course={c.id} total={c.mods.length} /></div>
        </div>
      </section>
      <section className="sec paper">
        <div className="wrap" style={{ maxWidth: 900 }}>
          <div className="head"><span className="num">Temario</span><h2 className="disp">{c.mods.length} <span style={{ color: "var(--lime-d)" }}>lecciones.</span></h2></div>
          <ol className="au-toc">
            {c.mods.map((m, i) => (
              <li key={m}><Link href={`/aula/${c.id}/${i + 1}`}><Check course={c.id} n={i + 1} /><span>{m}</span><small>{c.videos?.[i] ? "Video" : "En preparación"}</small></Link></li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
