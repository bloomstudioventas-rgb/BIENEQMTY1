import Link from "next/link";
import { Foto } from "./Foto";
import { fmtDate, type Post } from "@/lib/posts";

export default function PostCard({ p, big }: { p: Post; big?: boolean }) {
  return (
    <Link href={`/blog/${p.slug}`} className={"post rv" + (big ? " big" : "")} data-tilt={big ? "3" : "6"} data-glare="">
      <div className="im"><Foto k={p.cover} alt="" fill sizes={big ? "(max-width:900px) 100vw, 60vw" : "(max-width:900px) 100vw, 33vw"} /><span className="tg">{p.tag}</span></div>
      <div className="tx">
        <span className="mono">{fmtDate(p.date)} · {p.read} min de lectura</span>
        <h3>{p.title}</h3>
        <p>{p.excerpt}</p>
        <span className="more">Leer artículo <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.4"><path d="M7 17 17 7M8 7h9v9" /></svg></span>
      </div>
    </Link>
  );
}
