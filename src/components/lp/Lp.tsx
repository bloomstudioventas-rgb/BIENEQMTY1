import Image from "next/image";
import Link from "next/link";
import { Foto } from "@/components/Foto";
import { STATS, TESTIMONIALS, money } from "@/lib/data";
import { EBOOKS, EBOOK_CREDIT, PACK_PROMO, ebookReady, packFull, packPrice, packPromoOn } from "@/lib/offers";
import type { Upsell } from "@/components/FreeGet";
import LpFx from "@/components/lp/LpFx";

/**
 * Piezas comunes de las landings para historias (/h/…): una sola oferta, sin menú ni distracciones,
 * pensadas para el celular. El menú, el pie y el botón flotante del sitio se ocultan con CSS (.lp).
 */
export const cover = (id: string) => `/ebooks/portadas/${id}.jpg`;
export const samples = (id: string) => [1, 2, 3].map(i => `/ebooks/vista/${id}-${i}.jpg`);

export const upsell = (): Upsell[] => EBOOKS.map(b => ({ id: b.id, n: b.n.replace("Guía práctica · ", ""), title: b.title, price: money(b.price), cover: cover(b.id), ready: ebookReady(b) }));
export const packInfo = () => ({ price: money(packPrice()), full: money(packFull()), credit: money(EBOOK_CREDIT), until: packPromoOn() ? PACK_PROMO.endsText : undefined });

export function LpTop({ tag }: { tag: string }) {
  return (
    <div className="lp-top">
      <Link href="/" aria-label="BieneqMty, inicio"><Image src="/logo.png" alt="BieneqMty" width={210} height={80} sizes="120px" priority /></Link>
      <span className="mono">{tag}</span>
    </div>
  );
}

/** Cifras de la comunidad (las mismas que muestra el inicio del sitio). */
export function LpProof() {
  const pick = [STATS[0], STATS[1], STATS[2]];
  return (
    <ul className="lp-proof">
      {pick.map(([n, suf, t]) => <li key={t}><b data-n={n} data-s={suf}>{n}{suf}</b><span>{t}</span></li>)}
    </ul>
  );
}

export function LpAuthor({ text }: { text: string }) {
  return (
    <div className="lp-author">
      <figure><Foto k="jose/jose-perfil" alt="José Manuel Luna" fill sizes="96px" /></figure>
      <div><span className="mono">Quién te enseña</span><b>José Manuel Luna</b><p>{text}</p></div>
    </div>
  );
}

/** Barra fija abajo (en celular) con la acción principal de la landing. */
export function LpBar({ children, note, img }: { children: React.ReactNode; note?: string; img?: string }) {
  return (
    <div className="lp-bar">
      {(note || img) && <span className="lp-bar-i">{img && <Image src={img} alt="" width={72} height={93} sizes="36px" />}{note && <span>{note}</span>}</span>}
      {children}
    </div>
  );
}

/** Fila de rostros reales (alumnos de clínicas con testimonio en video) bajo el botón principal. */
export function LpTrust() {
  return (
    <div className="lp-trust">
      <span className="lp-faces" aria-hidden="true">{TESTIMONIALS.map(([n, , , f]) => <span key={n}><Foto k={f} alt="" fill sizes="40px" style={{ objectPosition: "50% 22%" }} /></span>)}</span>
      <span>Alumnos de sus clínicas en <b>Gto., Coah., Edo. Méx. y Pue.</b></span>
    </div>
  );
}

const PERK_ICON: Record<string, React.ReactNode> = {
  bolt: <path d="M13 2 4 14h7l-1 8 9-12h-7z" />,
  print: <><path d="M6 9V3h12v6" /><rect x="3" y="9" width="18" height="8" rx="2" /><path d="M7 14h10v7H7z" /></>,
  phone: <><rect x="6" y="2" width="12" height="20" rx="3" /><path d="M11 18h2" /></>,
  lock: <><rect x="4" y="10" width="16" height="11" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></>,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  chat: <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z" />,
  cam: <><rect x="2" y="6" width="14" height="12" rx="2" /><path d="m16 10 6-3v10l-6-3" /></>,
  gift: <><rect x="3" y="8" width="18" height="4" /><path d="M5 12v9h14v-9M12 8v13M12 8S10 3 7.5 4.5 9 8 12 8zm0 0s2-5 4.5-3.5S15 8 12 8z" /></>,
};

/** Garantías concretas del producto (cada una debe ser cierta para esa oferta). */
export function LpPerks({ items }: { items: [keyof typeof PERK_ICON, string][] }) {
  return (
    <ul className="lp-perks">
      {items.map(([ic, t]) => <li key={t}><svg viewBox="0 0 24 24" aria-hidden="true">{PERK_ICON[ic]}</svg>{t}</li>)}
    </ul>
  );
}

export function LpEye({ n, children }: { n: string; children: React.ReactNode }) {
  return <span className="lp-eye"><i>{n}</i>{children}</span>;
}

export function LpFaq({ items }: { items: [string, string][] }) {
  return <div className="lp-faq">{items.map(([q, a], i) => <details key={q} open={i === 0}><summary>{q}</summary><p>{a}</p></details>)}</div>;
}

/** Cierre: un último bloque oscuro con la oferta completa y el botón. */
export function LpClose({ title, text, img, photo, children }: { title: React.ReactNode; text: string; img?: string; photo?: Parameters<typeof Foto>[0]["k"]; children: React.ReactNode }) {
  return (
    <section className="lp-close">
      <div className="lp-close-in">
        {img && <div className="lp-close-img"><Image src={img} alt="" width={320} height={414} sizes="(max-width:700px) 46vw, 260px" /></div>}
        {photo && <div className="lp-close-ph"><Foto k={photo} alt="" fill sizes="(max-width:700px) 40vw, 260px" style={{ objectPosition: "50% 25%" }} /></div>}
        <div>
          <span className="lp-eye light"><i>✦</i>Tu siguiente paso</span>
          <h2>{title}</h2>
          <p>{text}</p>
          {children}
        </div>
      </div>
    </section>
  );
}

/** Cinta de temas que corre bajo el inicio (solo temas reales del producto). */
export function LpTicker({ items }: { items: string[] }) {
  const row = <span>{items.map(t => <span key={t}>{t}<i aria-hidden="true">✦</i></span>)}</span>;
  return <div className="lp-tick" aria-label={items.join(", ")}><div aria-hidden="true">{row}{row}</div></div>;
}

export function LpFoot() {
  return (
    <>
    <div className="lp-prog" aria-hidden="true" />
    <LpFx />
    <footer className="lp-foot">
      <span>© {new Date().getFullYear()} BieneqMty · Monterrey, N.L.</span>
      <span><Link href="/">bieneqmty.com</Link> · <Link href="/privacidad">Aviso de privacidad</Link></span>
    </footer>
    </>
  );
}
