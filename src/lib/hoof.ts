/* Geometría paramétrica del casco (vista solar).
   t = 0 → casco herrado y contraído · t = 1 → casco barefoot funcional. */
export const CX = 200;
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const f = (n: number) => n.toFixed(1);

type Pt = [number, number];
export type Geo = ReturnType<typeof geo>;

const smooth = (pts: Pt[]) => {
  let d = `M${f(pts[0][0])},${f(pts[0][1])}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
    d += ` C${f(p1[0] + (p2[0] - p0[0]) / 6)},${f(p1[1] + (p2[1] - p0[1]) / 6)} ${f(p2[0] - (p3[0] - p1[0]) / 6)},${f(p2[1] - (p3[1] - p1[1]) / 6)} ${f(p2[0])},${f(p2[1])}`;
  }
  return d;
};

export function geo(t: number) {
  return { t, heelY: lerp(112, 100, t), toeY: lerp(402, 418, t), halfW: lerp(146, 176, t), hh: lerp(76, 122, t), fh: lerp(27, 58, t), apexY: lerp(258, 308, t), midY: lerp(256, 258, t) };
}

function outline(g: Geo, ins: number): Pt[] {
  const hw = g.halfW - ins, hh = g.hh - ins * 0.75, hy = g.heelY + ins * 0.55, ty = g.toeY - ins, t = g.t;
  const L: Pt[] = [[CX - hh, hy], [CX - lerp(hw * 0.8, hw * 0.86, t), hy + lerp(40, 46, t)], [CX - hw * 0.985, g.midY - 38], [CX - hw, g.midY + 8], [CX - hw * 0.93, g.midY + 72], [CX - hw * 0.68, ty - 34], [CX - hw * 0.34, ty - 5], [CX, ty]];
  const R = L.slice(0, -1).reverse().map(([x, y]) => [2 * CX - x, y] as Pt);
  return [...L, ...R];
}

/** Devuelve el marcado SVG interno del casco. `id` debe ser único por instancia en la página. */
export function hoofSVG(t: number, o: { real?: boolean; shoe?: boolean; id?: string; lite?: boolean } = {}) {
  const g = geo(t), id = o.id ?? "h", hy = g.heelY, hh = g.hh, fh = g.fh, ax = g.apexY;
  const outer = smooth(outline(g, 0)), inner = smooth(outline(g, 25)), wlp = smooth(outline(g, 22.5));
  const R = o.real;
  // lite: mismos colores sin filtros (ruido y desenfoque), para redibujar en cada cuadro sin trabarse.
  const FX = R && !o.lite;
  const defs = R ? `<defs>
    <linearGradient id="${id}w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9a24a"/><stop offset=".6" stop-color="#e8b65a"/><stop offset="1" stop-color="#c98632"/></linearGradient>
    <radialGradient id="${id}s" cx=".5" cy=".55" r=".6"><stop offset="0" stop-color="#a87447"/><stop offset=".7" stop-color="#8c5a32"/><stop offset="1" stop-color="#6c4223"/></radialGradient>
    <linearGradient id="${id}f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7a4d2a"/><stop offset="1" stop-color="#5a361b"/></linearGradient>
    <radialGradient id="${id}b" cx=".5" cy=".7" r=".7"><stop offset="0" stop-color="#9a663a"/><stop offset="1" stop-color="#5e391d"/></radialGradient>
    <filter id="${id}x" x="0" y="0" width="1" height="1"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="3" seed="4"/><feColorMatrix type="matrix" values="0 0 0 0 .2  0 0 0 0 .1  0 0 0 0 .03  0 0 0 1.1 -.45"/><feComposite in2="SourceGraphic" operator="in" result="n"/><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="n"/></feMerge></filter>
    <filter id="${id}bl"><feGaussianBlur stdDeviation="4"/></filter>
    <clipPath id="${id}c"><path d="${inner} Z"/></clipPath>
  </defs>` : "";
  const F = (k: string) => (R ? `fill="url(#${id}${k})"` + (FX ? ` filter="url(#${id}x)"` : "") : "");
  const bulbs = [-1, 1].map(s => `<path d="M${f(CX + s * hh)},${f(hy + 6)} C${f(CX + s * (hh + 8))},${f(hy - 38)} ${f(CX + s * hh * 0.55)},${f(hy - lerp(52, 64, t))} ${f(CX + s * hh * 0.28)},${f(hy - lerp(40, 50, t))} C${f(CX + s * 10)},${f(hy - 30)} ${f(CX + s * 4)},${f(hy - 14)} ${CX},${f(hy - 6)} L${CX},${f(hy + 14)} L${f(CX + s * (hh - 14))},${f(hy + 16)}Z"/>`).join("");
  const frog = `M${f(CX - fh)},${f(hy - 4)} C${f(CX - fh * 0.95)},${f(hy + 60)} ${f(CX - 14)},${f(ax - 50)} ${CX},${f(ax)} C${f(CX + 14)},${f(ax - 50)} ${f(CX + fh * 0.95)},${f(hy + 60)} ${f(CX + fh)},${f(hy - 4)} C${f(CX + fh * 0.5)},${f(hy - 14)} ${f(CX + 8)},${f(hy - 10)} ${CX},${f(hy + 4)} C${f(CX - 8)},${f(hy - 10)} ${f(CX - fh * 0.5)},${f(hy - 14)} ${f(CX - fh)},${f(hy - 4)}Z`;
  const sulc = `M${CX},${f(hy + 2)} L${CX},${f(hy + lerp(40, 78, t))}`;
  const bars = [-1, 1].map(s => { const e = [CX + s * (fh * 0.32 + 14), ax - lerp(30, 40, t)]; return `<path d="M${f(CX + s * (hh - 9))},${f(hy + 8)} Q${f(CX + s * (fh + lerp(20, 34, t)))},${f(hy + 60)} ${f(e[0])},${f(e[1])}"/>`; }).join("");
  const grooves = [-1, 1].map(s => `<path d="M${f(CX + s * (fh + 4))},${f(hy + 2)} C${f(CX + s * (fh * 0.95 + 3))},${f(hy + 64)} ${f(CX + s * 18)},${f(ax - 44)} ${f(CX + s * 5)},${f(ax + 6)}"/>`).join("");
  let s = defs + `<path class="wall" data-p="wall" d="${outer} Z" ${F("w")}/><path class="sole" data-p="sole" d="${inner} Z" ${F("s")}/>`;
  if (FX) s += `<g clip-path="url(#${id}c)"><path d="${inner}" fill="none" stroke="rgba(50,25,8,.55)" stroke-width="14" filter="url(#${id}bl)"/><ellipse cx="${CX}" cy="${f(g.midY + 40)}" rx="${f(g.halfW * 0.5)}" ry="${f(lerp(40, 80, t))}" fill="rgba(255,230,190,${f(lerp(0.02, 0.07, t))})" filter="url(#${id}bl)"/></g>`;
  s += `<g class="bulb" data-p="heels" ${F("b")}>${bulbs}</g><path class="wl" data-p="wl" d="${wlp}"/><g class="grv">${grooves}</g><g class="bar" data-p="bars">${bars}</g><path class="frog" data-p="frog" d="${frog}" ${F("f")}/><path class="sulc" d="${sulc}"/>`;
  if (o.shoe) s += `<g opacity="${f(Math.max(0, 1 - t * 1.7))}"><path class="shoe" data-shoe d="${smooth(outline(g, 12))}"/><path class="shoe-e" d="${smooth(outline(g, -1.5))}"/><path class="shoe-e" d="${smooth(outline(g, 23))}"/><g data-nails></g></g>`;
  return s;
}

/** Coloca los clavos de la herradura sobre su trazo (solo en el navegador). */
export function placeNails(root: Element, t: number) {
  const sp = root.querySelector<SVGPathElement>("[data-shoe]"), n = root.querySelector("[data-nails]");
  if (!sp || !n || t >= 0.6) return;
  const L = sp.getTotalLength();
  const pts = [0.2, 0.27, 0.34, 0.66, 0.73, 0.8].map(q => sp.getPointAtLength(L * q));
  // Si ya están, solo se mueven (más barato que recrearlos en cada cuadro).
  if (n.children.length === pts.length) pts.forEach((p, i) => { n.children[i].setAttribute("x", f(p.x - 3)); n.children[i].setAttribute("y", f(p.y - 5)); });
  else n.innerHTML = pts.map(p => `<rect class="nail" x="${f(p.x - 3)}" y="${f(p.y - 5)}" width="6" height="10" rx="1.5"/>`).join("");
}
