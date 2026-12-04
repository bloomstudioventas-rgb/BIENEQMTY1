/** Transición suave al cambiar de página. */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="pg">{children}</div>;
}
