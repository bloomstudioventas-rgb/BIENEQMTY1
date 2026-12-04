import type { Metadata } from "next";
import { Cta, PageHero, Pill } from "@/components/blocks";
import PostCard from "@/components/PostCard";
import { POSTS } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Blog",
  description: "Artículos de BieneqMty sobre el casco equino, el sistema barefoot y el bienestar del caballo.",
  alternates: { canonical: "/blog" },
};

export default function Blog() {
  const [first, ...rest] = POSTS;
  return (
    <>
      <PageHero crumb="Blog" title={<>Blog <span className="lime">Bieneq.</span></>}
        lead="Lo que compartimos en los reels, explicado con calma: el casco, el barefoot y lo que tu caballo necesita para estar bien."
        side={<><Pill dot>{POSTS.length} artículos</Pill><Pill>Lectura de 4 a 5 min</Pill></>} />
      <section className="sec paper grid-bg">
        <div className="wrap">
          <PostCard p={first} big />
          <div className="posts">{rest.map(p => <PostCard key={p.slug} p={p} />)}</div>
        </div>
      </section>
      <Cta title={<>¿Tienes un caso <span className="lime">en mente?</span></>}
        text="Si algo de lo que leíste te recuerda a tu caballo, agenda una evaluación presencial o por videollamada."
        primary={["/citas", "Agendar evaluación"]} secondary={["/ebooks", "Guías gratis"]} />
    </>
  );
}
