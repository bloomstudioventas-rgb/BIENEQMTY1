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
  const [n, setN] = useState(1);   // adultos
  const [f, setF] = useState(0);   // potros
  const [heavy, setHeavy] = useState<0 | 1>(0); // 0 = dosis menor (más ligeros), 1 = dosis mayor (más pesados)
  const da = BE.adult[heavy], df = BE.foal[heavy];
  const gDay = n * da + f * df;                               // gramos al día para todos
  const kgMonth = (gDay * 30) / 1000;
  const bags = Math.max(1, Math.ceil(kgMonth / BE.kg));      // pedido sugerido para un mes (mínimo 1 costal)
  const monthCost = (BE_PRICE / BE.kg) * kgMonth;             // gasto real del mes según consumo
  const days = gDay ? Math.floor((BE.kg * 1000) / gDay) : 0; // días que dura un costal
  const perDay = (g: number) => (BE_PRICE / (BE.kg * 1000)) * g;
  const orderDays = gDay ? Math.floor((bags * BE.kg * 1000) / gDay) : 0; // días que dura el pedido sugerido
  const big = bags >= MAYOREO;
  // Registra una sola vez que el visitante usó la calculadora (al primer cambio).
  const used = useRef(false), init = useRef(true);
  useEffect(() => {
    if (init.current) { init.current = false; return; }
    if (used.current) return;
    used.current = true;
    track("calculadora", { adultos: n, potros: f, pesados: heavy });
  }, [n, f, heavy]);
  const who = [n ? `${n} adulto${n > 1 ? "s" : ""}` : "", f ? `${f} potro${f > 1 ? "s" : ""}` : ""].filter(Boolean).join(" y ");
  const msg = `Hola BieneqMty, quiero Barefoot Essentials.\n• Caballos: ${who}\n• Consumo estimado: ${kgMonth.toFixed(1)} kg al mes\n• Pedido: ${bags} costal${bags > 1 ? "es" : ""} de 10 kg (${money(bags * BE_PRICE)})` + (big ? "\n¿Qué precio de mayoreo manejan?" : "");
  const num = (v: string, min: number, max: number) => Math.min(max, Math.max(min, Number(v) || min));
  return (
    <div className="bcalc rv">
      <div className="bc-in">
        <label>
          <span>Caballos adultos</span>
          <div className="pl-n">
            <button type="button" aria-label="Un adulto menos" disabled={n === 0} onClick={() => setN(v => Math.max(0, v - 1))}>−</button>
            <input type="number" inputMode="numeric" min={0} max={500} value={n} aria-label="Caballos adultos" onChange={e => setN(num(e.target.value, 0, 500))} />
            <button type="button" aria-label="Un adulto más" onClick={() => setN(v => Math.min(500, v + 1))}>+</button>
          </div>
        </label>
        <label>
          <span>Potros</span>
          <div className="pl-n">
            <button type="button" aria-label="Un potro menos" disabled={f === 0} onClick={() => setF(v => Math.max(0, v - 1))}>−</button>
            <input type="number" inputMode="numeric" min={0} max={500} value={f} aria-label="Potros" onChange={e => setF(num(e.target.value, 0, 500))} />
            <button type="button" aria-label="Un potro más" onClick={() => setF(v => Math.min(500, v + 1))}>+</button>
          </div>
        </label>
        <fieldset>
          <legend>Peso de tus caballos</legend>
          <div className="seg2 two">
            <button type="button" aria-pressed={heavy === 0} onClick={() => setHeavy(0)}><b>Más ligeros</b><small>Adulto {BE.adult[0]} g · potro {BE.foal[0]} g</small></button>
            <button type="button" aria-pressed={heavy === 1} onClick={() => setHeavy(1)}><b>Más pesados</b><small>Adulto {BE.adult[1]} g · potro {BE.foal[1]} g</small></button>
          </div>
          <small className="bc-note">Dosis diaria por caballo. Si tienes dudas, te ayudamos a ajustarla por WhatsApp.</small>
        </fieldset>
      </div>
      <aside className="bc-out" aria-live="polite">
        <span className="mono lime">Tu consumo estimado</span>
        {!gDay
          ? <div className="big"><b>0</b><span>agrega al menos<br />un caballo</span></div>
          : kgMonth < BE.kg
          ? <div className="big"><b>{days}</b><span>días te dura<br />un costal de 10 kg</span></div>
          : <div className="big"><b>{bags}</b><span>costales de 10 kg<br />al mes</span></div>}
        <div><span>Consumo</span><span>{kgMonth.toFixed(1)} kg / mes</span></div>
        {n > 0 && <div><span>Costo por adulto</span><span>${perDay(da).toFixed(2)} al día</span></div>}
        {f > 0 && <div><span>Costo por potro</span><span>${perDay(df).toFixed(2)} al día</span></div>}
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
