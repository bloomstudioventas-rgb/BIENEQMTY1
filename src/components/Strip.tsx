import Image from "next/image";
import { FOTOS, type FotoKey } from "@/lib/photos";

/** Franja de fotos en movimiento continuo (se detiene con movimiento reducido o al pasar el cursor). */
export default function Strip({ items }: { items: { k: FotoKey; alt: string }[] }) {
  return (
    <div className="strip">
      <div className="strip-in">
        {[...items, ...items].map((it, j) => (
          <figure key={j} aria-hidden={j >= items.length}>
            <Image src={FOTOS[it.k].src} alt={j >= items.length ? "" : it.alt} width={FOTOS[it.k].w} height={FOTOS[it.k].h} sizes="360px" />
          </figure>
        ))}
      </div>
    </div>
  );
}
