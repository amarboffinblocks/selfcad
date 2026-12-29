import type { LucideIcon } from "lucide-react";

/** One tool on the ribbon. `hasMenu` tools open a dropdown (built in Step 10). */
export interface RibbonTool {
  id: string;
  label: string;
  icon: LucideIcon;
  hasMenu?: boolean;
  /** Highlighted as a featured tool (Ai modeling). */
  featured?: boolean;
}

/** Ribbon tools are split into groups by a divider. */
export type RibbonGroup = RibbonTool[];

export type SelectionMode = "face" | "edge" | "vertex";

export type SelectionToolId = "lasso" | "paint" | "polygon" | "magic";

export interface SelectionTool {
  id: SelectionToolId;
  label: string;
  icon: LucideIcon;
  shortcut?: string;
}

export type DisplayModeId =
  "solid" | "wireframe" | "mesh" | "edges" | "shaded" | "xray";

export interface DisplayMode {
  id: DisplayModeId;
  label: string;
  icon: LucideIcon;
}

export type CameraView =
  "front" | "back" | "left" | "right" | "top" | "bottom" | "home";

/** View cube rotation in degrees. */
export interface CubeRotation {
  x: number;
  y: number;
}

export type SaveStatus = "saved" | "saving" | "unsaved";

/** A basic shape in the ribbon's 3D Shapes menu. */
export type ShapeId =
  | "cube"
  | "sphere"
  | "cylinder"
  | "icosahedron"
  | "plane"
  | "l-shape"
  | "torus"
  | "cone"
  | "torus-knot"
  | "octahedron"
  | "capsule"
  | "star";

export interface ShapeOption {
  id: ShapeId;
  label: string;
  /** Second key of the "P then key" shortcut. */
  key: string;
  group: "basic" | "more";
}

/** A parametric generator in the ribbon's Generators menu. */
export type GeneratorId =
  "shape" | "superelliptic-tube" | "screw-nut" | "spiral" | "gear" | "text";

export interface GeneratorOption {
  id: GeneratorId;
  label: string;
  /** Second key of the "G then key" shortcut. */
  key: string;
}
