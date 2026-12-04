/** Libro en 3D: portada, lomo, canto de hojas y contraportada. Gira al pasar el puntero. */
export default function Book3D({ cv, children }: { cv: string; children: React.ReactNode }) {
  return (
    <div className={"b3d " + cv} data-tilt="14">
      <div className="b3d-in">
        <div className={"cover " + cv}>{children}</div>
        <i className="b3d-spine" aria-hidden="true" />
        <i className="b3d-pages" aria-hidden="true" />
        <i className="b3d-top" aria-hidden="true" />
        <i className="b3d-back" aria-hidden="true" />
      </div>
    </div>
  );
}
