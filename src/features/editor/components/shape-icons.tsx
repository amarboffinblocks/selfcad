import {
  BoxIcon,
  ConeIcon,
  CylinderIcon,
  DiamondIcon,
  GlobeIcon,
  HexagonIcon,
  InfinityIcon,
  PillIcon,
  SquareIcon,
  StarIcon,
  TorusIcon,
  type LucideIcon,
  type LucideProps,
} from "lucide-react";

import type { ShapeId } from "../types";

/** Lucide has no L-shape, so this one is drawn in the same outline style. */
function LShapeIcon(props: LucideProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M6 4h4v12h8v4H6z" />
    </svg>
  );
}

const icons: Record<ShapeId, LucideIcon | typeof LShapeIcon> = {
  cube: BoxIcon,
  sphere: GlobeIcon,
  cylinder: CylinderIcon,
  icosahedron: HexagonIcon,
  plane: SquareIcon,
  "l-shape": LShapeIcon,
  torus: TorusIcon,
  cone: ConeIcon,
  "torus-knot": InfinityIcon,
  octahedron: DiamondIcon,
  capsule: PillIcon,
  star: StarIcon,
};

/** Outline icon for a basic shape, matching the rest of the editor's icons. */
export function ShapeIcon({ shape, ...props }: { shape: ShapeId } & LucideProps) {
  const Icon = icons[shape];
  return <Icon aria-hidden="true" {...props} />;
}
