import Link from "next/link";
import { Arrow, Play } from "@/components/icons";
import { Hoof, Tool } from "@/components/art";
import HeroPlate from "@/components/home/HeroPlate";
import Transform from "@/components/home/Transform";
import Reels from "@/components/home/Reels";
import { CLINIC } from "@/lib/data";

const TESTIMONIALS: [string, string, string][] = [
  ["Alonso Álvarez", "Apaseo el Grande, Gto.", "ClsvEWI-3CI"],
  ["Antonio Rodríguez", "Parras, Coah.", "QUaaMzjiRB4"],
  ["Dante Torres", "Toluca, Edo. Méx.", "rM0tBunVGdc"],
  ["MVZ Iván Huerta", "Puebla, Pue.", "vI-gKEhcdL8"],
];
const TICKER = ["Sistema barefoot", "Rehabilitación", "Biomecánica natural", "Formación profesional", "Herramientas de precisión", "Monterrey · Latam"];
const ArrowSm = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M7 17 17 7M8 7h9v9" /></svg>;

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="hero grid-bg" id="inicio">
        <div className="wrap">
          <div>
            <Link className="kick" href="/clinicas"><b>{CLINIC.short}</b> {CLINIC.name} · Monterrey</Link>
            <h1 className="disp">El casco es el <span className="lime">segundo</span> <span className="o">corazón</span> del caballo.</h1>
            <p className="lead">Podología equina y sistema barefoot con José Manuel Luna. Rehabilitamos, enseñamos y equipamos a quienes cuidan caballos en serio.</p>
            <div className="ctas">
              <Link className="btn btn-lime" href="/citas">Agendar evaluación <Arrow /></Link>
              <a className="btn btn-line" href="#casco">Ver la transformación</a>
            </div>
          </div>
          <HeroPlate />
        </div>
        <div className="ticker" aria-hidden="true">
          <div>{[...TICKER, ...TICKER].map((t, i) => <span key={i}>{t}</span>)}</div>
        </div>
      </section>

      {/* TRANSFORMACIÓN */}
      <section className="sec paper grid-bg" id="casco">
        <div className="wrap">
          <div className="head rv">
            <span className="num">Lámina 02</span>
            <h2 className="disp">Desliza. Mira cómo <span style={{ color: "var(--lime-d)" }}>despierta</span> el casco.</h2>
            <p>La herradura inmoviliza el casco: los talones se cierran y la ranilla se atrofia. Sin ella, y con un recorte funcional, el casco vuelve a expandirse en cada pisada.</p>
          </div>
          <Transform />
        </div>
      </section>

      {/* CIFRAS */}
      <section className="sec grid-bg" style={{ background: "var(--g9)" }}>
        <div className="wrap">
          <div className="head rv">
            <span className="num">Lámina 03</span>
            <h2 className="disp">Resultados que se <span className="lime">miden.</span></h2>
          </div>
          <div className="stats rv">
            <div className="stat"><b data-c="60">0</b><span>Caballos rehabilitados</span><small>De cojeras crónicas a rendimiento pleno.</small></div>
            <div className="stat"><b data-c="8">0</b><span>Años de práctica</span><small>Trabajo de campo, caso por caso.</small></div>
            <div className="stat"><b data-c="10" data-s="+">0</b><span>Clínicas presenciales</span><small>En México y Latinoamérica.</small></div>
            <div className="stat"><b data-c="470" data-s="K">0</b><span>Vistas en reels</span><small>Divulgación que cambia hábitos.</small></div>
          </div>
          <div className="ruler" aria-hidden="true" />
        </div>
      </section>

      {/* MÉTODO */}
      <section className="sec paper" id="metodo">
        <div className="wrap">
          <div className="head rv">
            <span className="num">Lámina 04</span>
            <h2 className="disp">90 días. Cuatro <span style={{ color: "var(--lime-d)" }}>etapas.</span></h2>
            <p>Un proceso claro y documentado, con registro fotográfico de cada visita para que veas el avance con tus propios ojos.</p>
          </div>
          <div className="track">
            <div className="fill" />
            <div className="step"><span className="when">Día 0</span><h3>Evaluación</h3><p>Aplomos, casco, entorno, dieta y movimiento. Diagnóstico completo antes de tocar el casco.</p></div>
            <div className="step"><span className="when">Día 1</span><h3>Recorte funcional</h3><p>Recorte barefoot conservador, respetando la anatomía y el momento de cada caballo.</p></div>
            <div className="step"><span className="when">Semanas 2–12</span><h3>Transición</h3><p>Ajustes periódicos y protección con botas cuando el terreno lo pide.</p></div>
            <div className="step"><span className="when">Día 90+</span><h3>Seguimiento</h3><p>Plan de mantenimiento y educación al propietario para sostener el resultado.</p></div>
          </div>
        </div>
      </section>

      {/* SERVICIOS */}
      <section className="sec" id="servicios" style={{ background: "var(--g8)" }}>
        <div className="wrap">
          <div className="head rv">
            <span className="num">Lámina 05</span>
            <h2 className="disp">Un ecosistema para el <span className="lime">casco.</span></h2>
          </div>
          <div className="svc rv">
            <Link href="/citas">
              <svg className="ic" viewBox="0 0 64 64"><path d="M32 8c-12 0-20 9-20 22 0 9 4 17 8 22h24c4-5 8-13 8-22 0-13-8-22-20-22Z" /><path d="M32 30c-4 6-6 12-6 22M32 30c4 6 6 12 6 22M24 18h16" /></svg>
              <h3>Consultoría</h3><p>Evaluación presencial en Monterrey o asesoría técnica remota a cualquier parte del mundo.</p>
              <span className="arr"><ArrowSm /></span>
            </Link>
            <Link href="/academia">
              <svg className="ic" viewBox="0 0 64 64"><path d="M6 24 32 12l26 12-26 12L6 24Z" /><path d="M16 29v12c0 4 8 8 16 8s16-4 16-8V29M58 24v16" /></svg>
              <h3>Academia</h3><p>Cursos en línea de anatomía del casco y barefoot integral, a tu ritmo.</p>
              <span className="arr"><ArrowSm /></span>
            </Link>
            <Link href="/tienda">
              <svg className="ic" viewBox="0 0 64 64"><path d="M10 50 40 20M36 14l14 14M44 8l12 12-6 6-12-12 6-6Z" /><path d="M14 44l6 6M18 40l6 6M22 36l6 6" /></svg>
              <h3>Tienda</h3><p>Escofinas, cuchillas y herramientas profesionales seleccionadas por nuestro equipo.</p>
              <span className="arr"><ArrowSm /></span>
            </Link>
          </div>
        </div>
      </section>

      {/* EXPLORA */}
      <section className="sec paper" id="explora">
        <div className="wrap">
          <div className="head rv">
            <span className="num">Lámina 06</span>
            <h2 className="disp">Explora <span style={{ color: "var(--lime-d)" }}>Bieneq.</span></h2>
            <p>Herramientas profesionales, cursos a tu ritmo y guías gratuitas para empezar hoy.</p>
          </div>
          <div className="feat rv">
            <Link href="/tienda" style={{ background: "var(--ink)", color: "var(--bone)" }}>
              <Tool k="rasp" className="t" />
              <span className="mono" style={{ color: "var(--lime)" }}>Tienda · desde $1,249</span><b>Herramientas de precisión</b><span>Hoofpick, escofina, navaja doble y pinzas One-Touch.</span>
            </Link>
            <Link href="/academia" style={{ background: "var(--lime)", color: "var(--g9)" }}>
              <svg className="t" viewBox="-10 -10 420 460" aria-hidden="true"><Hoof /></svg>
              <span className="mono">Academia · 3 programas</span><b>Cursos en línea</b><span>De anatomía del casco a Barefoot Integral Pro con mentoría.</span>
            </Link>
            <Link href="/ebooks" style={{ background: "var(--bone2)", color: "var(--ink)" }}>
              <svg className="t" viewBox="0 0 300 200" aria-hidden="true">
                <rect x="70" y="30" width="90" height="130" rx="6" fill="#0b2618" />
                <rect x="140" y="40" width="90" height="130" rx="6" fill="#c98632" transform="rotate(8 185 105)" />
                <text x="82" y="70" fill="#efe9dc" fontWeight="900" fontSize="22" style={{ fontFamily: "var(--sans)", fontStretch: "62%" }}>5 PILARES</text>
              </svg>
              <span className="mono" style={{ color: "var(--lime-d)" }}>Ebooks · gratis</span><b>Guías para descargar</b><span>Los 5 pilares del barefoot y Etología y necesidades básicas.</span>
            </Link>
          </div>
        </div>
      </section>

      {/* CLÍNICAS */}
      <section className="sec paper grid-bg" id="clinicas">
        <div className="wrap">
          <div className="head rv">
            <span className="num">Lámina 07</span>
            <h2 className="disp">Aprende con el casco <span style={{ color: "var(--lime-d)" }}>en la mano.</span></h2>
            <p>Clínicas presenciales de dos días: teoría de anatomía por la mañana y práctica supervisada con caballos reales por la tarde. Grupos reducidos.</p>
          </div>
          <article className="ticket rv">
            <div className="main">
              <span className="mono lime">● Inscripciones abiertas</span>
              <h3 className="disp">{CLINIC.name}</h3>
              <dl>
                <div><dt>Fecha</dt><dd>{CLINIC.dates}</dd></div>
                <div><dt>Sede</dt><dd>Instalaciones Bieneq, Monterrey</dd></div>
                <div><dt>Duración</dt><dd>16 horas</dd></div>
              </dl>
              <ul>
                <li>Anatomía funcional del casco</li>
                <li>Práctica supervisada con caballos</li>
                <li>Constancia de participación</li>
              </ul>
            </div>
            <div className="stub">
              <div><div className="mono" style={{ opacity: 0.6 }}>{CLINIC.month}</div><div className="big-date">{CLINIC.days}</div></div>
              <Link className="btn btn-lime" href="/clinicas">Ver planes y reservar <Arrow /></Link>
            </div>
          </article>
          <div className="past rv">
            <div><span><b>Clínica Intensiva Barefoot</b><small>Monterrey, N.L. · 16 h</small></span><i>Agotada</i></div>
            <div><span><b>Clínica Barefoot 03</b><small>Tampico, Tamps. · 12 h</small></span><i>Agotada</i></div>
            <div><span><b>Clínica 01</b><small>Monterrey, N.L. · Oct 2023</small></span><i>Agotada</i></div>
          </div>
        </div>
      </section>

      {/* FUNDADOR + REELS */}
      <section className="sec grid-bg" style={{ background: "var(--g8)" }}>
        <div className="wrap">
          <div className="founder">
            <div className="slot rv" aria-label="Espacio para foto de José Manuel Luna">
              <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
                <g fill="none" stroke="rgba(239,233,220,.22)" strokeWidth="1.5">
                  <path d="M120 470c10-90 30-150 70-190-40-10-80-40-90-90 30 10 50 6 70-10-10-40 0-90 40-120 10 20 30 30 50 30 60 0 110 60 110 150 0 90-40 150-40 230" />
                  <path d="M232 60c20-30 50-40 70-40-10 20-10 40 0 60" />
                  <circle cx="262" cy="150" r="7" />
                  <path d="M180 120c-30 10-60 30-80 60M170 200c-20 0-40 0-60-6" />
                </g>
              </svg>
              <div className="cap mono"><span>Foto · José Manuel Luna</span><span>4:5</span></div>
            </div>
            <div className="rv">
              <span className="mono lime">Quién está detrás</span>
              <blockquote style={{ marginTop: 18 }}>“Eleva tus estándares. Trata a los caballos como <span className="lime">merecen.</span>”</blockquote>
              <p style={{ maxWidth: "52ch", margin: "26px 0 0", color: "rgba(239,233,220,.75)", fontSize: 18 }}>Impulsando la revolución del bienestar equino en México: devolverle la salud natural a cada casco con ciencia, educación y herramientas de precisión.</p>
              <div className="sig"><div><b>José Manuel Luna</b><span>Fundador · Podología equina</span></div></div>
            </div>
          </div>
          <Reels />
        </div>
      </section>

      {/* TESTIMONIOS */}
      <section className="sec paper" id="testimonios">
        <div className="wrap">
          <div className="head rv">
            <span className="num">Lámina 08</span>
            <h2 className="disp">Lo cuentan quienes ya <span style={{ color: "var(--lime-d)" }}>lo vivieron.</span></h2>
            <p>Alumnos de nuestras clínicas, en video.</p>
          </div>
          <div className="tst rv">
            {TESTIMONIALS.map(([n, p, v]) => (
              <a key={v} href={`https://www.youtube.com/watch?v=${v}`} target="_blank" rel="noopener noreferrer">
                <span className="pl"><Play /></span><span><b>{n}</b><span>{p}</span></span><span className="yt">Ver en YouTube ↗</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta grid-bg" id="agendar" style={{ background: "radial-gradient(70% 80% at 50% 100%,#1b5236,var(--g9) 70%)" }}>
        <svg className="ghost" viewBox="-10 -10 420 460" aria-hidden="true"><Hoof /></svg>
        <div className="wrap">
          <span className="mono lime" style={{ position: "relative" }}>Empecemos</span>
          <h2 className="disp" style={{ marginTop: 18 }}>¿Tu caballo cojea?<br /><span className="lime">Hablemos.</span></h2>
          <p>Agenda una evaluación presencial en Monterrey o una asesoría remota. Te decimos con claridad qué necesita tu caballo y cuánto tiempo tomará.</p>
          <div className="ctas">
            <Link className="btn btn-lime" href="/citas">Agendar evaluación <Arrow /></Link>
            <Link className="btn btn-line" href="/academia">Ver cursos en línea</Link>
          </div>
        </div>
      </section>
    </>
  );
}
