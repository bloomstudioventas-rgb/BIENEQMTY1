import type { Metadata } from "next";
import { PageHero, Pill } from "@/components/blocks";
import Quiz from "@/components/Quiz";
import Expectations from "@/components/Expectations";

export const metadata: Metadata = {
  alternates: { canonical: "/test" },
  title: "¿Qué necesita mi caballo?",
  description: "Responde 5 preguntas y te decimos el primer paso para tu caballo: evaluación, clínica, curso en línea o Barefoot Essentials.",
};

export default function Test() {
  return (
    <>
      <PageHero crumb="Test" title={<>¿Qué necesita <span className="lime">mi caballo?</span></>}
        lead="Cinco preguntas, menos de un minuto. Te decimos cuál es el primer paso y, si quieres, nos mandas tus respuestas por WhatsApp."
        side={<><Pill dot>5 preguntas</Pill><Pill>Gratis y sin registro</Pill></>} />
      <section className="sec grid-bg" style={{ background: "var(--g8)" }}>
        <div className="wrap"><Quiz /></div>
      </section>
      <section className="sec grid-bg" style={{ background: "var(--g9)" }}>
        <div className="wrap">
          <div className="head rv"><span className="num">Antes de empezar</span><h2 className="disp">Expectativas <span className="lime">reales.</span></h2></div>
          <Expectations cta={false} />
        </div>
      </section>
    </>
  );
}
