"use client";
import { useEffect } from "react";

/**
 * Efectos de las landings /h/…: aparición suave al hacer scroll, contadores de las cifras reales,
 * barra inferior que aparece al pasar el inicio y una línea de progreso arriba.
 * Todo se desactiva con «reducir movimiento». Sin JS, la página se ve completa.
 */
const SEL = ".lp-days article,.lp-strip,.lp-tiers,.lp-sec h2,.lp-sec .lp-eye,.lp-faq details,.lp-gal,.lp-close-in>div,.lp-close-img,.lp-close-ph,.lp-sub,.lp-list li,.lp-proof li,.lp-bk,.lp-grid li,.lp-tst a,.lp-checks li,.lp-author,.lp-bonus,.lp-pack,.lp-peek,.lp-sec>.lp-cta,.lp-sec>form,.lp-free,.lp-note";

export default function LpFx() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".lp");
    if (!root) return;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const bar = root.querySelector<HTMLElement>(".lp-prog");
    const hero = root.querySelector(".lp-hero");
    root.classList.add("lp-ready");
    const cleanup: (() => void)[] = [];

    // Barra inferior: aparece cuando el botón principal del inicio ya no se ve.
    if (hero) {
      const io = new IntersectionObserver(([e]) => root.classList.toggle("lp-past", !e.isIntersecting), { rootMargin: "-55% 0px 0px 0px" });
      io.observe(hero); cleanup.push(() => io.disconnect());
    }

    const onScroll = () => {
      const h = document.documentElement;
      bar?.style.setProperty("--p", String(h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight)));
    };
    addEventListener("scroll", onScroll, { passive: true }); onScroll();
    cleanup.push(() => removeEventListener("scroll", onScroll));

    if (!calm) {
      root.classList.add("lp-fx");
      const els = [...root.querySelectorAll<HTMLElement>(SEL)];
      els.forEach(el => {
        el.classList.add("rv");
        const sib = el.parentElement ? [...el.parentElement.children].filter(c => c.matches(SEL)) : [];
        el.style.setProperty("--d", `${Math.min(sib.indexOf(el), 5) * 70}ms`);
      });
      const io = new IntersectionObserver(es => es.forEach(e => {
        if (!e.isIntersecting) return;
        e.target.classList.add("in"); io.unobserve(e.target);
        e.target.querySelectorAll<HTMLElement>("[data-n]").forEach(count);
        if ((e.target as HTMLElement).matches("[data-n]")) count(e.target as HTMLElement);
      }), { rootMargin: "0px 0px -8% 0px", threshold: .05 });
      els.forEach(el => io.observe(el));
      cleanup.push(() => io.disconnect());
    }
    return () => cleanup.forEach(f => f());
  }, []);
  return null;
}

/** Cuenta de 0 a la cifra real (la misma que ya está escrita en la página). */
function count(el: HTMLElement) {
  const to = Number(el.dataset.n), suf = el.dataset.s ?? "";
  if (!to || el.dataset.done) return;
  el.dataset.done = "1";
  const t0 = performance.now(), dur = 1100;
  const step = (t: number) => {
    const k = Math.min(1, (t - t0) / dur), v = Math.round(to * (1 - Math.pow(1 - k, 3)));
    el.textContent = `${v}${suf}`;
    if (k < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
