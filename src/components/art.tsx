import { hoofSVG } from "@/lib/hoof";
import { TOOL, type ToolKey } from "@/lib/data";

/** Casco dibujado (estático, se genera en el servidor). */
export function Hoof({ t = 1, real, id, className = "hoof" }: { t?: number; real?: boolean; id?: string; className?: string }) {
  return <g className={className} dangerouslySetInnerHTML={{ __html: hoofSVG(t, { real, id }) }} />;
}

export function Tool({ k, className, style }: { k: ToolKey; className?: string; style?: React.CSSProperties }) {
  return <svg viewBox="0 0 300 300" className={className} style={style} aria-hidden="true" dangerouslySetInnerHTML={{ __html: TOOL[k] }} />;
}
