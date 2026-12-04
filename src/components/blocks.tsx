import Link from "next/link";
import { Arrow } from "./icons";
import { Hoof } from "./art";

export function PageHero({ crumb, title, lead, side, art }: { crumb: string; title: React.ReactNode; lead: string; side?: React.ReactNode; art?: React.ReactNode }) {
  return (
    <section className="phero grid-bg" data-spot="">
      <div className="spot" />
      {art ?? <svg className="art" viewBox="-10 -10 420 460" aria-hidden="true"><Hoof /></svg>}
      <div className="wrap">
        <div>
          <div className="crumb"><Link href="/">Inicio</Link><span>/</span><span>{crumb}</span></div>
          <h1 className="disp">{title}</h1>
          <p className="lead">{lead}</p>
        </div>
        <div className="side">{side}</div>
      </div>
    </section>
  );
}

export function Cta({ title, text, primary, secondary }: { title: React.ReactNode; text: string; primary: [string, string]; secondary?: [string, string] }) {
  const ext = primary[0].startsWith("http");
  return (
    <section className="cta grid-bg" data-spot="" style={{ background: "radial-gradient(70% 80% at 50% 100%,#1b5236,var(--g9) 70%)" }}>
      <div className="spot" />
      <div className="wrap">
        <span className="mono lime" style={{ position: "relative" }}>Siguiente paso</span>
        <h2 className="disp" style={{ marginTop: 18 }}>{title}</h2>
        <p>{text}</p>
        <div className="ctas">
          {ext
            ? <a className="btn btn-lime" href={primary[0]} target="_blank" rel="noopener noreferrer" data-magnet="">{primary[1]} <Arrow /></a>
            : <Link className="btn btn-lime" href={primary[0]} data-magnet="">{primary[1]} <Arrow /></Link>}
          {secondary && <Link className="btn btn-line" href={secondary[0]}>{secondary[1]}</Link>}
        </div>
      </div>
    </section>
  );
}

export const Pill = ({ children, dot }: { children: React.ReactNode; dot?: boolean }) => <span className="pill">{dot && <i />}{children}</span>;
