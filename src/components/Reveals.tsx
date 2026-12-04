"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

/** Activa las animaciones de entrada (.rv, .track) y los contadores [data-c] en cada página. */
export default function Reveals() {
  const path = usePathname();
  useEffect(() => {
    const rm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add("in");
      io.unobserve(e.target);
      e.target.querySelectorAll<HTMLElement>("[data-c]").forEach(b => {
        const n = +(b.dataset.c || 0), s = b.dataset.s || "", t0 = performance.now();
        if (rm) { b.textContent = n + s; return; }
        const fr = (now: number) => { const k = Math.min(1, (now - t0) / 1400); b.textContent = Math.round(n * (1 - Math.pow(1 - k, 3))) + s; if (k < 1) requestAnimationFrame(fr); };
        requestAnimationFrame(fr);
      });
    }), { threshold: 0.15 });
    const scan = () => document.querySelectorAll(".rv:not(.in),.track:not(.in)").forEach(e => io.observe(e));
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.querySelector("main") || document.body, { childList: true, subtree: true });
    return () => { io.disconnect(); mo.disconnect(); };
  }, [path]);
  return null;
}
