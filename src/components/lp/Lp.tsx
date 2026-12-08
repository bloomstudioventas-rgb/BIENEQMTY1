import Image from "next/image";
import Link from "next/link";
import { Foto } from "@/components/Foto";
import { STATS, money } from "@/lib/data";
import { EBOOKS, EBOOK_CREDIT, PACK, ebookReady, packFull } from "@/lib/offers";
import type { Upsell } from "@/components/FreeGet";
import LpFx from "@/components/lp/LpFx";

/**
 * Piezas comunes de las landings para historias (/h/…): una sola oferta, sin menú ni distracciones,
 * pensadas para el celular. El menú, el pie y el botón flotante del sitio se ocultan con CSS (.lp).
 */
export const cover = (id: string) => `/ebooks/portadas/${id}.jpg`;
export const samples = (id: string) => [1, 2, 3].map(i => `/ebooks/vista/${id}-${i}.jpg`);

export const upsell = (): Upsell[] => EBOOKS.map(b => ({ id: b.id, n: b.n.replace("Guía práctica · ", ""), title: b.title, price: money(b.price), cover: cover(b.id), ready: ebookReady(b) }));
export const packInfo = () => ({ price: money(PACK.price), full: money(packFull()), credit: money(EBOOK_CREDIT) });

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
export function LpBar({ children, note }: { children: React.ReactNode; note?: string }) {
  return <div className="lp-bar">{note && <span>{note}</span>}{children}</div>;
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
