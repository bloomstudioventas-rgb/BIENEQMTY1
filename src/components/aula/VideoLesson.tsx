"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Slide } from "@/lib/lessons";
import Slides from "./Slides";

type Kind = "yt" | "vm" | "pj";
const kindOf = (src: string): Kind => (src.includes("youtube") ? "yt" : src.includes("vimeo") ? "vm" : "pj");

/**
 * Video de la lección sincronizado con la presentación: mientras José habla, la diapositiva cambia sola;
 * al elegir una diapositiva, el video salta a ese momento.
 * Funciona con YouTube, Vimeo y Bunny Stream (protocolo player.js), sin librerías externas.
 */
export default function VideoLesson({ src, title, slides, chapters, course, n, next }: { src: string; title: string; slides: Slide[]; chapters: number[]; course: string; n: number; next?: string }) {
  const ref = useRef<HTMLIFrameElement>(null);
  const [t, setT] = useState(-1);
  const kind = kindOf(src);

  const post = useCallback((m: object) => ref.current?.contentWindow?.postMessage(JSON.stringify(m), "*"), []);

  useEffect(() => {
    let alive = false;
    const hello = () => {
      if (kind === "yt") post({ event: "listening", id: 1, channel: "widget" });
      else if (kind === "vm") post({ method: "addEventListener", value: "timeupdate" });
      else post({ context: "player.js", version: "0.0.11", method: "addEventListener", value: "timeupdate", listener: "bq" });
    };
    const on = (e: MessageEvent) => {
      if (e.source !== ref.current?.contentWindow) return;
      let d = e.data;
      if (typeof d === "string") { try { d = JSON.parse(d); } catch { return; } }
      let s: number | undefined;
      if (kind === "yt" && d?.event === "infoDelivery") s = d.info?.currentTime;
      if (kind === "vm") { if (d?.event === "ready") hello(); if (d?.event === "timeupdate") s = d.data?.seconds; }
      if (kind === "pj" && d?.context === "player.js") { if (d.event === "ready") hello(); if (d.event === "timeupdate") s = d.value?.seconds; }
      if (typeof s === "number") { alive = true; setT(s); }
    };
    addEventListener("message", on);
    const f = ref.current;
    f?.addEventListener("load", hello);
    let tries = 0;
    const iv = setInterval(() => { if (alive || ++tries > 20) clearInterval(iv); else hello(); }, 1000);
    return () => { removeEventListener("message", on); f?.removeEventListener("load", hello); clearInterval(iv); };
  }, [kind, post]);

  const seek = useCallback((j: number) => {
    const s = chapters[Math.max(0, Math.min(j, chapters.length - 1))];
    if (s == null) return;
    if (kind === "yt") post({ event: "command", func: "seekTo", args: [s, true], id: 1, channel: "widget" });
    else if (kind === "vm") post({ method: "setCurrentTime", value: s });
    else post({ context: "player.js", version: "0.0.11", method: "setCurrentTime", value: s });
  }, [chapters, kind, post]);

  let at = 0;
  chapters.forEach((c, j) => { if (t >= c) at = j; });

  return (
    <div className="vl">
      <div className="au-video"><iframe ref={ref} src={src} title={title} allow="autoplay; fullscreen; picture-in-picture; encrypted-media" allowFullScreen /></div>
      <div className="vl-h"><span className="vl-dot" aria-hidden="true" /><span className="mono">La presentación sigue al video · toca una diapositiva para saltar a ese momento</span></div>
      <Slides slides={slides} course={course} n={n} next={next} sync={{ at, seek }} />
    </div>
  );
}
