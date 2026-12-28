/**
 * Static isometric workspace grid. Placeholder for the real 3D canvas
 * (the SelfCAD engine mounts in its place when the UI is ported).
 */

const DIVISIONS = 16;
const CORNERS = {
  top: [560, 70],
  right: [1000, 330],
  bottom: [560, 600],
  left: [120, 330],
} as const;

type Point = readonly [number, number];

const lerp = (a: Point, b: Point, t: number): Point => [
  a[0] + (b[0] - a[0]) * t,
  a[1] + (b[1] - a[1]) * t,
];

function buildLines() {
  const lines: { from: Point; to: Point; kind: "edge" | "axis" | "line" }[] = [];
  for (let i = 0; i <= DIVISIONS; i++) {
    const t = i / DIVISIONS;
    const kind = i === 0 || i === DIVISIONS ? "edge" : i === DIVISIONS / 2 ? "axis" : "line";
    // Lines parallel to left→bottom edge, and to left→top edge.
    lines.push({
      from: lerp(CORNERS.left, CORNERS.top, t),
      to: lerp(CORNERS.bottom, CORNERS.right, t),
      kind,
    });
    lines.push({
      from: lerp(CORNERS.left, CORNERS.bottom, t),
      to: lerp(CORNERS.top, CORNERS.right, t),
      kind,
    });
  }
  return lines;
}

const LINES = buildLines();

const strokes = {
  edge: { stroke: "var(--grid-edge)", width: 1 },
  axis: { stroke: "var(--grid-axis)", width: 1.4 },
  line: { stroke: "var(--grid-line)", width: 1 },
} as const;

const LABELS = [
  { text: "LEFT", x: 326, y: 186, angle: -30.6 },
  { text: "BACK", x: 794, y: 186, angle: 30.6 },
  { text: "FRONT", x: 326, y: 483, angle: 31.5 },
  { text: "RIGHT", x: 794, y: 483, angle: -31.5 },
];

export function ViewportGrid() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1120 680"
      className="absolute top-1/2 left-1/2 h-auto w-[min(1120px,92%)] -translate-x-1/2 -translate-y-1/2"
    >
      <path d="M560 70 1000 330 560 600 120 330Z" fill="var(--grid-plane)" />
      {LINES.map(({ from, to, kind }, index) => (
        <path
          key={index}
          d={`M${from[0]} ${from[1]}L${to[0]} ${to[1]}`}
          stroke={strokes[kind].stroke}
          strokeWidth={strokes[kind].width}
          vectorEffect="non-scaling-stroke"
        />
      ))}
      {LABELS.map((label) => (
        <text
          key={label.text}
          x={label.x}
          y={label.y}
          textAnchor="middle"
          fontSize="13"
          fontWeight="600"
          letterSpacing="2"
          fill="var(--grid-axis)"
          transform={`rotate(${label.angle} ${label.x} ${label.y})`}
        >
          {label.text}
        </text>
      ))}
    </svg>
  );
}
