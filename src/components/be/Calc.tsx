"use client";
import { useEffect, useRef, useState } from "react";
import { track } from "@/lib/track";
import Reminder from "./Reminder";
import { MAYOREO_MIN, BE, BE_PRICE, money, waLink } from "@/lib/data";
import { cart } from "@/lib/cart";
import { Wa } from "../icons";

const MAYOREO = MAYOREO_MIN;

/** Calculadora: cuánto Barefoot Essentials necesitas al mes según tus caballos. */
export default function Calc() {
  const [n, setN] = useState(1);
  const [w, setW] = useState(450);
  const [dose, setDose] = useState(BE.doseMin);
  const gDay = (dose * w) / BE.refWeight * n;               // gramos al día para todos
  const kgMonth = (gDay * 30) / 1000;
  const bags = Math.max(1, Math.ceil(kgMonth / BE.kg));      // pedido sugerido para un mes (mínimo 1 costal)
  const monthCost = (BE_PRICE / BE.kg) * kgMonth;             // gasto real del mes según consumo
  const days = Math.floor((BE.kg * 1000) / gDay);           // días que dura un costal
  const perHorseDay = (BE_PRICE / (BE.kg * 1000)) * (dose * w) / BE.refWeight;
  const orderDays = Math.floor((bags * BE.kg * 1000) / gDay); // días que dura el pedido sugerido
  const big = bags >= MAYOREO;
  // Registra una sola vez que el visitante usó la calculadora (al primer cambio).
  const used = useRef(false), init = useRef(true);
  useEffect(() => {
    if (init.current) { init.current = false; return; }
    if (used.current) return;
    used.current = true;
    track("calculadora", { caballos: n, peso: w, dosis: dose });
  }, [n, w, dose]);
  const msg = `Hola BieneqMty, quiero Barefoot Essentials.\n• Caballos: ${n} (≈${w} kg)\n• Consumo estimado: ${kgMonth.toFixed(1)} kg al mes\n• Pedido: ${bags} costal${bags > 1 ? "es" : ""} de 10 kg (${money(bags * BE_PRICE)})` + (big ? "\n¿Qué precio de mayoreo manejan?" : "");
  const num = (v: string, min: number, max: number) => Math.min(max, Math.max(min, Number(v) || min));
  return (
    <div className="bcalc rv">
      <div className="bc-in">
        <label>
          <span>Número de caballos</span>
          <div className="pl-n">
            <button type="button" aria-label="Un caballo menos" disabled={n === 1} onClick={() => setN(v => Math.max(1, v - 1))}>−</button>
            <input type="number" inputMode="numeric" min={1} max={500} value={n} aria-label="Número de caballos" onChange={e => setN(num(e.target.value, 1, 500))} />
            <button type="button" aria-label="Un caballo más" onClick={() => setN(v => Math.min(500, v + 1))}>+</button>
          </div>
        </label>
        <label>
          <span>Peso promedio <b>{w} kg</b></span>
          <input type="range" min={250} max={700} step={25} value={w} onChange={e => setW(+e.target.value)} />
          <small><span>Pony</span><span>Cuarto de milla</span><span>Pesado</span></small>
        </label>
        <fieldset>
          <legend>Dosis por cada 500 kg</legend>
          <div className="seg2">
            <button type="button" aria-pressed={dose === BE.doseMin} onClick={() => setDose(BE.doseMin)}><b>100 g</b><small>Mantenimiento</small></button>
            <button type="button" aria-pressed={dose === 150} onClick={() => setDose(150)}><b>150 g</b><small>Trabajo regular</small></button>
            <button type="button" aria-pressed={dose === BE.doseMax} onClick={() => setDose(BE.doseMax)}><b>200 g</b><small>Alta exigencia</small></button>
          </div>
        </fieldset>
      </div>
      <aside className="bc-out" aria-live="polite">
        <span className="mono lime">Tu consumo estimado</span>
        {kgMonth < BE.kg
          ? <div className="big"><b>{days}</b><span>días te dura<br />un costal de 10 kg</span></div>
          : <div className="big"><b>{bags}</b><span>costales de 10 kg<br />al mes</span></div>}
        <div><span>Consumo</span><span>{kgMonth.toFixed(1)} kg / mes</span></div>
        <div><span>Costo por caballo</span><span>${perHorseDay.toFixed(2)} al día</span></div>
        <div><span>Gasto al mes</span><span>{money(Math.round(monthCost))}</span></div>
        <div className="tot"><span>Pedido sugerido</span><b>{bags} × 10 kg</b></div>
        {big && <p className="may">Con {bags} costales al mes, <b>pregunta por nuestro precio de mayoreo</b>.</p>}
        <a className="btn btn-lime" href={waLink(msg)} target="_blank" rel="noopener noreferrer"><Wa /> {big ? "Pedir precio de mayoreo" : "Pedir por WhatsApp"}</a>
        {!big && <button type="button" className="btn btn-line" onClick={() => cart.add("barefoot-essentials", bags)}>Agregar {bags} al carrito</button>}
        <Reminder bags={bags} days={orderDays} />
      </aside>
    </div>
  );
}
