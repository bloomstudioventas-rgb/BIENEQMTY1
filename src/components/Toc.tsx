"use client";
import { useEffect, useState } from "react";

/** Índice del artículo: resalta la sección que se está leyendo. */
export default function Toc({ items }: { items: { id: string; t: string }[] }) {
  const [on, setOn] = useState(items[0]?.id);
  useEffect(() => {
    const els = items.map(i => document.getElementById(i.id)).filter((e): e is HTMLElement => !!e);
    const io = new IntersectionObserver(es => {
      const vis = es.filter(e => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (vis[0]) setOn(vis[0].target.id);
    }, { rootMargin: "-90px 0px -65% 0px" });
    els.forEach(e => io.observe(e));
    return () => io.disconnect();
  }, [items]);
  if (items.length < 2) return null;
  return (
    <nav className="toc" aria-label="En este artículo">
      <span className="mono">En este artículo</span>
      <ol>{items.map(i => <li key={i.id}><a href={"#" + i.id} aria-current={on === i.id ? "true" : undefined}>{i.t}</a></li>)}</ol>
    </nav>
  );
}
