"use client";
import { cart } from "@/lib/cart";
import { Arrow } from "../icons";

export default function AddBtn({ q = 1, className = "btn btn-lime", label = "Agregar al carrito" }: { q?: number; className?: string; label?: string }) {
  return <button type="button" className={className} onClick={() => cart.add("barefoot-essentials", q)}>{label} <Arrow /></button>;
}
