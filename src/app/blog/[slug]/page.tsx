import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Cta } from "@/components/blocks";
import { Foto } from "@/components/Foto";
import JsonLd from "@/components/JsonLd";
import PostCard from "@/components/PostCard";
import Share from "@/components/Share";
import Toc from "@/components/Toc";
import { FOTOS } from "@/lib/photos";
import { POSTS, fmtDate, getPost } from "@/lib/posts";
import { SITE, abs } from "@/lib/site";

const slug = (t: string) => t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export const dynamicParams = false;
export function generateStaticParams() {
  return POSTS.map(p => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getPost((await params).slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.excerpt,
    alternates: { canonical: `/blog/${p.slug}` },
    openGraph: { type: "article", title: p.title, description: p.excerpt, url: `/blog/${p.slug}`, publishedTime: p.date, siteName: SITE.name, locale: "es_MX", images: [{ url: FOTOS[p.cover].src, alt: p.title }] },
  };
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = getPost((await params).slug);
  if (!p) notFound();
  const url = abs(`/blog/${p.slug}`);
  const related = POSTS.filter(x => x.slug !== p.slug).slice(0, 3);
  const idx = POSTS.findIndex(x => x.slug === p.slug), newer = POSTS[idx - 1], older = POSTS[idx + 1];
  const toc = p.body.flatMap(b => ("h" in b ? [{ id: slug(b.h), t: b.h }] : []));
  return (
    <>
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "BlogPosting", headline: p.title, description: p.excerpt,
        datePublished: p.date, image: abs(FOTOS[p.cover].src), url, inLanguage: "es-MX",
        author: { "@type": "Organization", name: SITE.name, url: SITE.url },
        publisher: { "@type": "Organization", name: SITE.name, logo: { "@type": "ImageObject", url: abs("/logo.png") } },
      }} />
      <article className="art-p">
        <header className="art-h grid-bg">
          <div className="wrap">
            <div className="crumb"><Link href="/">Inicio</Link><span>/</span><Link href="/blog">Blog</Link><span>/</span><span>{p.tag}</span></div>
            <h1 className="disp">{p.title}</h1>
            <p className="lead">{p.excerpt}</p>
            <div className="meta mono"><span>{fmtDate(p.date)}</span><span>{p.read} min de lectura</span><span>Por {SITE.name}</span></div>
          </div>
        </header>
        <div className="wrap">
          <figure className="art-cover"><Foto k={p.cover} alt={p.title} fill priority sizes="(max-width:1300px) 100vw, 1240px" /></figure>
          <div className="art-b">
            <aside className="art-side">
              <Toc items={toc} />
              <Share url={url} title={p.title} />
              {p.reel && <a className="btn btn-ink" href={p.reel} target="_blank" rel="noopener noreferrer">Ver el reel ↗</a>}
            </aside>
            <div className="prose">
              {p.body.map((b, i) =>
                "h" in b ? <h2 key={i} id={slug(b.h)}>{b.h}</h2>
                : "p" in b ? <p key={i}>{b.p}</p>
                : "ul" in b ? <ul key={i}>{b.ul.map(x => <li key={x}>{x}</li>)}</ul>
                : <p key={i} className="nt">{b.note}</p>)}
              <nav className="pn" aria-label="Más artículos">
                {older ? <Link href={`/blog/${older.slug}`}><span className="mono">← Anterior</span><b>{older.title}</b></Link> : <span />}
                {newer ? <Link className="nx" href={`/blog/${newer.slug}`}><span className="mono">Siguiente →</span><b>{newer.title}</b></Link> : <span />}
              </nav>
            </div>
          </div>
        </div>
      </article>
      <section className="sec paper" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="head rv"><span className="num">Sigue leyendo</span><h2 className="disp">Más del <span style={{ color: "var(--lime-d)" }}>blog.</span></h2></div>
          <div className="posts">{related.map(x => <PostCard key={x.slug} p={x} />)}</div>
        </div>
      </section>
      <Cta title={<>¿Tu caballo <span className="lime">lo necesita?</span></>}
        text="Agenda una evaluación presencial en Monterrey o por videollamada y te decimos con claridad qué necesita."
        primary={["/citas", "Agendar evaluación"]} secondary={["/clinicas", "Ver clínicas"]} />
    </>
  );
}
