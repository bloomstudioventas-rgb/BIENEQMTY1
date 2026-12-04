"use client";
import { useEffect } from "react";

/**
 * Microinteracciones globales (delegadas, sirven en todas las páginas):
 * - [data-tilt="8"]  inclinación 3D siguiendo el puntero (+ reflejo con [data-glare]).
 * - [data-spot]      luz que sigue al cursor en secciones oscuras.
 * - [data-magnet]    botones que se acercan ligeramente al cursor.
 * Solo con mouse/trackpad y sin «movimiento reducido».
 */
export default function Fx() {
  useEffect(() => {
    const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const rm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || rm) return;
    let tilt: HTMLElement | null = null, mag: HTMLElement | null = null, raf = 0, ev: PointerEvent | null = null;

    const reset = (el: HTMLElement) => { el.classList.remove("tilting"); el.style.removeProperty("--rx"); el.style.removeProperty("--ry"); };
    const frame = () => {
      raf = 0;
      const e = ev; if (!e) return;
      const t = e.target as Element;
      // Inclinación
      const nt = t.closest<HTMLElement>("[data-tilt]");
      if (tilt && tilt !== nt) reset(tilt);
      tilt = nt;
      if (nt) {
        const r = nt.getBoundingClientRect(), max = parseFloat(nt.dataset.tilt || "8");
        const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        nt.classList.add("tilting");
        nt.style.setProperty("--ry", ((x - 0.5) * 2 * max).toFixed(2) + "deg");
        nt.style.setProperty("--rx", ((0.5 - y) * 2 * max).toFixed(2) + "deg");
        nt.style.setProperty("--gx", (x * 100).toFixed(1) + "%");
        nt.style.setProperty("--gy", (y * 100).toFixed(1) + "%");
      }
      // Luz
      const sp = t.closest<HTMLElement>("[data-spot]");
      if (sp) { const r = sp.getBoundingClientRect(); sp.style.setProperty("--mx", e.clientX - r.left + "px"); sp.style.setProperty("--my", e.clientY - r.top + "px"); }
      // Imán
      const nm = t.closest<HTMLElement>("[data-magnet]");
      if (mag && mag !== nm) mag.style.translate = "";
      mag = nm;
      if (nm) { const r = nm.getBoundingClientRect(); nm.style.translate = `${((e.clientX - r.left - r.width / 2) * 0.22).toFixed(1)}px ${((e.clientY - r.top - r.height / 2) * 0.3).toFixed(1)}px`; }
    };
    const move = (e: PointerEvent) => { ev = e; if (!raf) raf = requestAnimationFrame(frame); };
    const leave = () => { if (tilt) reset(tilt); if (mag) mag.style.translate = ""; tilt = mag = null; };
    addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    document.documentElement.classList.add("fx");
    return () => { removeEventListener("pointermove", move); document.documentElement.removeEventListener("pointerleave", leave); cancelAnimationFrame(raf); };
  }, []);
  return null;
}
