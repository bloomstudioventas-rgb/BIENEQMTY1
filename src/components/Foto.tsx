import Image from "next/image";
import { FOTOS, type FotoKey } from "@/lib/photos";

/** Foto optimizada. Con `fill` cubre su contenedor (que debe tener position relativa). */
export function Foto({ k, alt, sizes = "100vw", fill, priority, className, style, quality }: {
  k: FotoKey; alt: string; sizes?: string; fill?: boolean; priority?: boolean; className?: string; style?: React.CSSProperties; quality?: 75 | 90;
}) {
  const p = FOTOS[k];
  return fill
    ? <Image src={p.src} alt={alt} fill sizes={sizes} priority={priority} quality={quality} className={className} style={{ objectFit: "cover", ...style }} />
    : <Image src={p.src} alt={alt} width={p.w} height={p.h} sizes={sizes} priority={priority} quality={quality} className={className} style={style} />;
}
