/* Decorative CTA backdrop in SelfCAD's own visual language: the 3D editor's
 * floor grid in perspective.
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

export function CtaBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Floor grid, fading toward the horizon */}
      <svg
        viewBox="0 0 1200 220"
        preserveAspectRatio="none"
        className="absolute inset-x-0 bottom-0 h-[55%] w-full [mask-image:linear-gradient(to_top,#000_10%,transparent_95%)]"
      >
        <path
          d={FLOOR}
          fill="none"
          stroke="white"
          strokeOpacity="0.16"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  );
}
