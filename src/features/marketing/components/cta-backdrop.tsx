/* Decorative CTA backdrop in SelfCAD's own visual language: the 3D editor's
 * floor grid in perspective and a solid shaded cube in the top-right corner.
 * Pure SVG, computed once at module load. */

type Pt = [number, number];

const f = (n: number) => Math.round(n * 10) / 10;
const line = (a: Pt, b: Pt) => `M${f(a[0])} ${f(a[1])}L${f(b[0])} ${f(b[1])}`;

/** Editor floor: lines converging to a vanishing point, rows closer near the horizon. */
function floorGrid(width: number, height: number) {
  const vx = width / 2;
  const paths: string[] = [];
  const cols = 24;
  for (let i = 0; i <= cols; i++) {
    const x = -width * 0.6 + (width * 2.2 * i) / cols;
    paths.push(line([vx, 0], [x, height]));
  }
  for (let i = 1; i <= 9; i++) {
    const y = height * Math.pow(i / 9, 1.8);
    paths.push(line([0, y], [width, y]));
  }
  return paths.join("");
}

const FLOOR = floorGrid(1200, 220);

/** Isometric cube faces as closed paths. */
function solidCube(size: number) {
  const k = size * 0.866;
  const pts = (list: Pt[]) => `M${list.map(([x, y]) => `${f(x)} ${f(y)}`).join("L")}Z`;
  const top: Pt = [0, -size];
  const ur: Pt = [k, -size / 2];
  const lr: Pt = [k, size / 2];
  const bottom: Pt = [0, size];
  const ll: Pt = [-k, size / 2];
  const ul: Pt = [-k, -size / 2];
  const c: Pt = [0, 0];
  return { top: pts([top, ur, c, ul]), left: pts([ul, c, bottom, ll]), right: pts([c, ur, lr, bottom]) };
}

const CUBE = solidCube(80);

export function CtaBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Floor grid, fading toward the horizon */}
      <svg
        viewBox="0 0 1200 220"
        preserveAspectRatio="none"
        className="absolute inset-x-0 bottom-0 h-[55%] w-full [mask-image:linear-gradient(to_top,#000_10%,transparent_95%)]"
      >
        <path d={FLOOR} fill="none" stroke="white" strokeOpacity="0.16" strokeWidth="1" vectorEffect="non-scaling-stroke" />
      </svg>

      {/* Solid shaded cube in the top-right corner, echoing the SelfCAD cube logo.
          Faces are flat brand blues lit from the top left; no outlines. */}
      <svg
        viewBox="-100 -100 200 200"
        className="absolute -top-8 -right-8 size-[120px] rotate-[14deg] opacity-70 sm:-top-10 sm:-right-10 sm:size-[160px] sm:opacity-100 md:size-[200px]"
      >
        <path d={CUBE.top} fill="rgb(143 208 236)" stroke="rgb(143 208 236)" strokeWidth="0.6" strokeLinejoin="round" />
        <path d={CUBE.left} fill="rgb(74 160 214)" stroke="rgb(74 160 214)" strokeWidth="0.6" strokeLinejoin="round" />
        <path d={CUBE.right} fill="rgb(20 101 154)" stroke="rgb(20 101 154)" strokeWidth="0.6" strokeLinejoin="round" />
      </svg>
    </div>
  );
}
