import type { Metadata } from "next";
import Link from "next/link";
import PrintButton from "./PrintButton";

export const metadata: Metadata = {
  title: "Ficha de seguimiento del casco",
  description: "Ficha imprimible para registrar fotos, video y observaciones de los cascos de tu caballo.",
  robots: { index: false, follow: true },
  alternates: { canonical: "/academia/ficha" },
};

const PATAS = ["MI", "MD", "PI", "PD"];
const FOTOS = ["Lat.", "Frente", "Solar", "Post."];
const PARTES = ["Pared", "Línea blanca", "Suela", "Ranilla", "Barras", "Talones"];

export default function Ficha() {
  return (
    <div className="fc-wrap">
      <div className="fc-tools no-print">
        <Link href="/academia" className="fc-back">← Academia</Link>
        <p>Imprímela en hoja carta horizontal, o elige «Guardar como PDF» para llenarla en tu tablet.</p>
        <PrintButton />
      </div>
      <article className="ficha">
        <div className="fc-h">
          <div>
            <span className="mono">Bieneq Academy · Lámina de campo</span>
            <h1>Ficha de seguimiento del casco</h1>
          </div>
          <dl className="fc-data">
            <div><dt>Caballo</dt><dd /></div>
            <div><dt>Edad</dt><dd /></div>
            <div><dt>Dueño</dt><dd /></div>
            <div><dt>Profesional</dt><dd /></div>
            <div><dt>Herrado / descalzo desde</dt><dd /></div>
            <div><dt>Terreno donde vive</dt><dd /></div>
          </dl>
        </div>
        <table className="fc-t">
          <thead>
            <tr>
              <th className="d">Fecha</th>
              <th>Pata</th>
              <th>Fotos</th>
              <th>Video</th>
              <th className="o">Lo que observé (pared, línea blanca, suela, ranilla, barras, talones)</th>
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: 8 }, (_, r) => (
              <tr key={r}>
                <td />
                <td><span className="fc-ck">{PATAS.map(p => <i key={p}>{p}</i>)}</span></td>
                <td><span className="fc-ck">{FOTOS.map(p => <i key={p}>{p}</i>)}</span></td>
                <td><span className="fc-ck"><i>Paso</i></span></td>
                <td />
              </tr>
            ))}
          </tbody>
        </table>
        <div className="fc-f">
          <p><b>Orden de revisión:</b> {PARTES.join(" → ")}. Mismo ángulo, misma distancia y casco limpio en cada foto.</p>
          <p className="al"><b>Llama al veterinario</b> si notas cojera, calor en el casco, pulso fuerte, mal olor o una herida.</p>
          <p className="mono">MI mano izq. · MD mano der. · PI pata izq. · PD pata der. · bieneqmty.com</p>
        </div>
      </article>
    </div>
  );
}
