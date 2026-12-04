"use client";
import { useRef } from "react";
import { hoofSVG } from "@/lib/hoof";
import { Arrow, Play } from "../icons";
import { Foto } from "../Foto";
import type { FotoKey } from "@/lib/photos";

const REELS: [string, string, string, FotoKey?][] = [
  ["No recortar ni raspar la pared del casco", "376K", "https://www.instagram.com/reel/DT4e7whDiWD/", "reels/no-recortar"],
  ["No cortar las vibrisas", "74K", "https://www.instagram.com/reel/DTwiZgMgPqy/", "reels/vibrisas"],
  ["¿Qué es el barefoot?", "12K", "https://www.instagram.com/reel/DO-GYM9gJmP/", "reels/barefoot"],
  ["Las caballerizas y sus efectos", "10K", "https://www.instagram.com/reel/DOXoCJhDhBF/", "reels/caballerizas"],
  ["Ver todos los reels", "→", "https://www.instagram.com/bieneqmty/reels/"],
];

export default function Reels() {
  const rl = useRef<HTMLDivElement>(null);
  const by = (d: number) => {
    const el = rl.current, card = el?.querySelector<HTMLElement>(".reel");
    if (el && card) el.scrollBy({ left: d * (card.offsetWidth + 16), behavior: "smooth" });
  };
  return (
    <>
      <div className="reels-top">
        <h3 className="disp">Lo más visto en <span className="lime">Instagram</span></h3>
        <div className="arrows">
          <button aria-label="Anterior" onClick={() => by(-1)}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M15 6l-6 6 6 6" /></svg></button>
          <button aria-label="Siguiente" onClick={() => by(1)}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M9 6l6 6-6 6" /></svg></button>
        </div>
      </div>
      <div className="reels" ref={rl} tabIndex={0} aria-label="Reels más vistos"
        onKeyDown={e => { if (e.key === "ArrowRight") by(1); if (e.key === "ArrowLeft") by(-1); }}>
        {REELS.map(([t, v, l, ph], i) => (
          <a className="reel" href={l} key={l} target="_blank" rel="noopener noreferrer" data-tilt="8" data-glare="">
            {ph ? <span className="bg ph"><Foto k={ph} alt="" fill sizes="290px" /></span> : <svg className="bg" viewBox="-10 -10 420 460" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
              <g className="hoof" dangerouslySetInnerHTML={{ __html: hoofSVG(i === 4 ? 1 : 0.25 + i * 0.2) }} />
            </svg>}
            <div className="v">{v}<small>{i === 4 ? "@bieneqmty" : "reproducciones"}</small></div>
            <div><h4>{t}</h4><div className="play" style={{ marginTop: 16 }}>{i === 4 ? <Arrow size={20} /> : <Play />}</div></div>
          </a>
        ))}
      </div>
    </>
  );
}
