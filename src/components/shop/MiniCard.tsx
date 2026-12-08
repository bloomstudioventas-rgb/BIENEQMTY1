import Link from "next/link";
import { money, productUrl, type Product } from "@/lib/data";
import { Tool } from "../art";
import { Foto } from "../Foto";
import { Was } from "./Promo";

/** Tarjeta compacta de producto (relacionados, sugerencias). */
export default function MiniCard({ p }: { p: Product }) {
  return (
    <Link className="mcard" href={productUrl(p)}>
      <span className={"im" + (p.photos ? " ph" : "")}>
        {p.photos ? <Foto k={p.photos[0]} alt="" fill sizes="(max-width:860px) 50vw, 25vw" /> : <Tool k={p.draw} />}
        <Was p={p} badge />
      </span>
      <span className="mono">{p.cat}</span>
      <b>{p.name}</b>
      <span className="pr">{money(p.price ?? 0)} <Was p={p} /></span>
    </Link>
  );
}
