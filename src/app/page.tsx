import Link from "next/link";
import { Arrow, Play } from "@/components/icons";
import { Hoof, Tool } from "@/components/art";
import HeroPlate from "@/components/home/HeroPlate";
import Showcase from "@/components/home/Showcase";
import Transform from "@/components/home/Transform";
import Reels from "@/components/home/Reels";
import CaseCard from "@/components/CaseCard";
import Strip from "@/components/Strip";
import { Foto } from "@/components/Foto";
import type { FotoKey } from "@/lib/photos";
import Countdown from "@/components/Countdown";
import AddToCalendar from "@/components/AddToCalendar";
import PostCard from "@/components/PostCard";
import { POSTS } from "@/lib/posts";
import { CASES, CLINIC, SOCIAL, TESTIMONIALS } from "@/lib/data";
import Stats from "@/components/Stats";
import ClinicHistory from "@/components/ClinicHistory";
import Expectations from "@/components/Expectations";

const CAMPO: { k: FotoKey; alt: string }[] = [
  { k: "leccion/jose-escofina", alt: "José Manuel Luna pasando la escofina a un casco" },
  { k: "leccion/suela-cerca", alt: "Vista solar de un casco limpio" },
  { k: "leccion/jose-espalda", alt: "José Manuel Luna trabajando el casco de un caballo blanco" },
  { k: "leccion/escofina", alt: "Escofina sobre un casco recién recortado" },
  { k: "leccion/jose-rodilla", alt: "José Manuel Luna recortando un casco de rodillas" },
  { k: "campo/recorte-2", alt: "José Manuel Luna recortando un casco" },
  { k: "campo/casco-1", alt: "Casco sostenido durante la evaluación" },
  { k: "jose/jose-caballo-1", alt: "José Manuel Luna con un caballo" },
  { k: "campo/recorte-1", alt: "Recorte con el casco apoyado en la pierna" },
  { k: "campo/casco-2", alt: "Vista solar de un casco recortado" },
  { k: "campo/recorte-3", alt: "Trabajo de recorte en el jardín" },
  { k: "campo/escofina", alt: "Escofina en mano" },
  { k: "campo/recorte-4", alt: "Recorte de un caballo negro" },
  { k: "campo/casco-3", alt: "Casco recién recortado" },
  { k: "campo/recorte-5", alt: "Revisión del casco antes del recorte" },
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
              <Link className="btn btn-line" href="/test">¿Qué necesita mi caballo?</Link>
            </div>
            <a className="proof" href={SOCIAL.igUrl} target="_blank" rel="noopener noreferrer">
              <span className="avs" aria-hidden="true">{TESTIMONIALS.map(([n, , , f]) => <span key={n}><Foto k={f} alt="" fill sizes="40px" style={{ objectPosition: "50% 22%" }} /></span>)}</span>
              <span><b><em>{SOCIAL.igFollowers}</em> seguidores en Instagram</b><small>y alumnos de más de 10 clínicas en México</small></span>
            </a>
          </div>
          <HeroPlate />
        </div>
        <div className="ticker" aria-hidden="true">
          <div>{[...TICKER, ...TICKER].map((t, i) => <span key={i}>{t}</span>)}</div>
        </div>
      </section>

      <Showcase />

      {/* CIFRAS */}
      <section className="sec grid-bg" style={{ background: "var(--g9)" }}>
        <div className="wrap">
          <div className="head rv">
            <span className="num">En cifras</span>
            <h2 className="disp">Resultados que se <span className="lime">miden.</span></h2>
          </div>
          <Stats />
          <div className="ruler" aria-hidden="true" />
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
          <div className="head rv" style={{ marginTop: "clamp(70px,8vw,120px)" }}>
            <span className="num">Casos reales</span>
            <h2 className="disp">El dibujo explica. <span style={{ color: "var(--lime-d)" }}>El casco lo demuestra.</span></h2>
            <p>Fotos de cascos de caballos que acompañamos. Desliza para comparar el antes y el después.</p>
          </div>
          <div className="cases" style={{ marginTop: 0 }}>{CASES.slice(0, 2).map(c => <CaseCard key={c.id} c={c} />)}</div>
          <div className="rv" style={{ marginTop: 24 }}><Link className="btn btn-ink" href="/casos">Ver casos y testimonios <Arrow /></Link></div>
        </div>
      </section>

      {/* MÉTODO */}
      <section className="sec paper" id="metodo">
        <div className="wrap">
          <div className="head rv">
            <span className="num">Lámina 03</span>
            <h2 className="disp">9 meses a 2 años. Cuatro <span style={{ color: "var(--lime-d)" }}>etapas.</span></h2>
            <p>A los 3 meses apenas empiezan a notarse los cambios; el resultado real toma aproximadamente de 9 meses a 2 años, según cada caballo. Funciona para todos los caballos, pero requiere paciencia del dueño. Con registro fotográfico de cada visita para que veas el avance.</p>
          </div>
          <div className="track">
            <div className="fill" />
            <div className="step"><span className="when">Día 0</span><h3>Evaluación</h3><p>Aplomos, casco, entorno, dieta y movimiento. Diagnóstico completo antes de tocar el casco.</p></div>
            <div className="step"><span className="when">Día 1</span><h3>Recorte funcional</h3><p>Recorte barefoot conservador, respetando la anatomía y el momento de cada caballo.</p></div>
            <div className="step"><span className="when">Meses 1–9</span><h3>Transición</h3><p>Ajustes periódicos y botas cuando el terreno lo pide. Hacia el tercer mes se notan los primeros cambios.</p></div>
            <div className="step"><span className="when">Mes 9 a 24</span><h3>Seguimiento</h3><p>El casco termina de remodelarse según cada caballo. Plan de mantenimiento para sostener el resultado.</p></div>
          </div>
        </div>
      </section>

      {/* EXPECTATIVAS */}
      <section className="sec grid-bg" id="expectativas" style={{ background: "var(--g9)" }}>
        <div className="wrap">
          <div className="head rv">
            <span className="num">Expectativas reales</span>
            <h2 className="disp">Sin atajos. <span className="lime">Sin promesas falsas.</span></h2>
            <p>Lo que puedes esperar, en cuánto tiempo y qué necesita poner cada quien.</p>
          </div>
          <Expectations />
        </div>
      </section>

      {/* SERVICIOS */}
      <section className="sec" id="servicios" style={{ background: "var(--g8)" }}>
        <div className="wrap">
          <div className="head rv">
            <span className="num">Lámina 04</span>
            <h2 className="disp">Un ecosistema para el <span className="lime">casco.</span></h2>
          </div>
          <div className="rv" style={{ marginBottom: "clamp(40px,5vw,70px)" }}><Strip items={CAMPO} /></div>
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
              <h3>Tienda</h3><p>Herramientas profesionales y Barefoot Essentials, nuestro mineral esencial para el barefoot.</p>
              <span className="arr"><ArrowSm /></span>
            </Link>
          </div>
        </div>
      </section>

      {/* EXPLORA */}
      <section className="sec paper" id="explora">
        <div className="wrap">
          <div className="head rv">
            <span className="num">Lámina 05</span>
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
            <span className="num">Lámina 06</span>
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
              <div style={{ margin: "26px 0 8px" }}><Countdown /></div>
              <AddToCalendar />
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
          <div className="head rv" style={{ marginTop: "clamp(60px,7vw,100px)" }}><span className="num">Historial</span><h2 className="disp">Clínicas <span style={{ color: "var(--lime-d)" }}>realizadas.</span></h2></div>
          <ClinicHistory />
        </div>
      </section>

      {/* FUNDADOR + REELS */}
      <section className="sec grid-bg" style={{ background: "var(--g8)" }}>
        <div className="wrap">
          <div className="founder">
            <div className="slot ph rv">
              <Foto k="leccion/jose-pulgar" alt="José Manuel Luna sonriendo junto a un caballo palomino" fill sizes="(max-width:900px) 100vw, 40vw" quality={90} style={{ objectPosition: "50% 30%" }} />
              <div className="cap mono"><span>José Manuel Luna</span><span>Monterrey, N.L.</span></div>
            </div>
            <div className="rv">
              <span className="mono lime">Quién está detrás</span>
              <blockquote style={{ marginTop: 18 }}>“Eleva tus estándares. Trata a los caballos como <span className="lime">merecen.</span>”</blockquote>
              <p style={{ maxWidth: "52ch", margin: "26px 0 0", color: "rgba(239,233,220,.75)", fontSize: 18 }}>Impulsando la revolución del bienestar equino en México: devolverle la salud natural a cada casco con ciencia, educación y herramientas de precisión.</p>
              <div className="sig"><div><b>José Manuel Luna</b><span>Fundador · Podología equina</span></div></div>
              <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "12px 24px", marginTop: 24 }}>
                <Link className="btn btn-line" href="/nosotros">Conoce nuestra historia <Arrow /></Link>
                <a className="ig-cta" href={SOCIAL.igUrl} target="_blank" rel="noopener noreferrer" style={{ marginTop: 0 }}>Síguenos en Instagram · <b>{SOCIAL.igFollowers}</b></a>
              </div>
            </div>
          </div>
          <Reels />
        </div>
      </section>

      {/* TESTIMONIOS */}
      <section className="sec paper" id="testimonios">
        <div className="wrap">
          <div className="head rv">
            <span className="num">Lámina 07</span>
            <h2 className="disp">Lo cuentan quienes ya <span style={{ color: "var(--lime-d)" }}>lo vivieron.</span></h2>
            <p>Alumnos de nuestras clínicas, en video.</p>
          </div>
          <div className="tst rv">
            {TESTIMONIALS.map(([n, p, v, f]) => (
              <a key={v} href={`https://www.youtube.com/watch?v=${v}`} target="_blank" rel="noopener noreferrer">
                <span className="av"><Foto k={f} alt={`${n} con su constancia de la clínica`} fill sizes="96px" style={{ objectPosition: "50% 22%" }} /><span className="pl"><Play /></span></span><span><b>{n}</b><span>{p}</span></span><span className="yt">Ver en YouTube ↗</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* BLOG */}
      <section className="sec paper home-blog" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="head rv">
            <span className="num">Lámina 08</span>
            <h2 className="disp">Aprende <span style={{ color: "var(--lime-d)" }}>gratis.</span></h2>
            <p>Lo que compartimos en los reels, explicado con calma en el blog.</p>
          </div>
          <div className="posts">{POSTS.slice(0, 3).map(p => <PostCard key={p.slug} p={p} />)}</div>
          <div style={{ marginTop: 28 }}><Link className="btn btn-ink" href="/blog">Ver todos los artículos <Arrow /></Link></div>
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
            <Link className="btn btn-line" href="/test">Haz el test de 1 minuto</Link>
          </div>
        </div>
      </section>
    </>
  );
}
