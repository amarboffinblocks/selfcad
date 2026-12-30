/** Small isometric cube in brand blues, the model shown in marketing illustrations. */
export function Cube({
  x,
  y,
  size,
  height = size,
}: {
  x: number;
  y: number;
  size: number;
  /** Side height; defaults to a cube, larger values draw a taller box. */
  height?: number;
}) {
  const h = size / 2;
  const top = `${x},${y - h} ${x + size},${y} ${x},${y + h} ${x - size},${y}`;
  const left = `${x - size},${y} ${x},${y + h} ${x},${y + h + height} ${x - size},${y + height}`;
  const right = `${x + size},${y} ${x},${y + h} ${x},${y + h + height} ${x + size},${y + height}`;
  return (
    <g>
      <polygon points={top} className="fill-brand-300" />
      <polygon points={left} className="fill-brand-500" />
      <polygon points={right} className="fill-brand-700" />
    </g>
  );
}

/** Perspective floor grid under the cube, like the editor viewport. */
export function Floor({
  cx,
  y,
  width,
}: {
  cx: number;
  y: number;
  width: number;
}) {
  const lines = [-3, -2, -1, 0, 1, 2, 3];
  return (
    <g className="stroke-brand-200" strokeWidth={1}>
      {lines.map((i) => (
        <line
          key={`v${i}`}
          x1={cx + i * 14}
          y1={y}
          x2={cx + i * (width / 6)}
          y2={y + 34}
        />
      ))}
      {[0, 11, 22, 34].map((d) => (
        <line
          key={`h${d}`}
          x1={cx - width / 2}
          y1={y + d}
          x2={cx + width / 2}
          y2={y + d}
        />
      ))}
    </g>
  );
}
