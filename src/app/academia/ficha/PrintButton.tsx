"use client";
export default function PrintButton() {
  return <button type="button" className="btn btn-lime" onClick={() => window.print()}>Imprimir o guardar en PDF</button>;
}
