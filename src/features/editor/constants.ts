import {
  Box,
  Brush,
  Circle,
  Contrast,
  FlipHorizontal,
  GraduationCap,
  Grid2x2,
  Grid3x3,
  Hammer,
  ImageUp,
  Lasso,
  Move,
  Paintbrush,
  Pentagon,
  PenTool,
  Printer,
  Puzzle,
  Rotate3d,
  Scaling,
  Shapes,
  Sparkles,
  Spline,
  Square,
  SquaresIntersect,
  Waves,
  WandSparkles,
  Wrench,
} from "lucide-react";

import type {
  CameraView,
  CubeRotation,
  DisplayMode,
  RibbonGroup,
  SelectionMode,
  GeneratorOption,
  SelectionTool,
  ShapeOption,
} from "./types";

export const RIBBON_GROUPS: RibbonGroup[] = [
  [
    { id: "ai-modeling", label: "AI modeling", icon: Sparkles, featured: true },
    { id: "3d-shapes", label: "3D Shapes", icon: Box, hasMenu: true },
    { id: "generators", label: "Generators", icon: Shapes, hasMenu: true },
    { id: "drawing", label: "Drawing", icon: PenTool, hasMenu: true },
  ],
  [
    { id: "move", label: "Move", icon: Move },
    { id: "rotate", label: "Rotate", icon: Rotate3d },
    { id: "scale", label: "Scale", icon: Scaling },
  ],
  [
    { id: "deform", label: "Deform", icon: Waves, hasMenu: true },
    { id: "modify", label: "Modify", icon: Wrench, hasMenu: true },
    { id: "boolean", label: "Boolean", icon: SquaresIntersect },
    { id: "tools", label: "Tools", icon: Hammer, hasMenu: true },
    { id: "utilities", label: "Utilities", icon: Puzzle, hasMenu: true },
  ],
  [
    { id: "sculpting", label: "Sculpting", icon: Brush },
    { id: "image-to-3d", label: "Image To 3D", icon: ImageUp },
  ],
  [
    { id: "tutorials", label: "Tutorials", icon: GraduationCap, hasMenu: true },
    {
      id: "post-modeling",
      label: "Post Modeling",
      icon: Printer,
      hasMenu: true,
    },
  ],
];

/** Tools that stay "pressed" while active (transform tools). */
export const TOGGLE_TOOLS = new Set(["move", "rotate", "scale"]);

export const SELECTION_MODES: {
  id: SelectionMode;
  label: string;
  icon: typeof Square;
}[] = [
  { id: "face", label: "Face", icon: Square },
  { id: "edge", label: "Edge", icon: Spline },
  { id: "vertex", label: "Vertex", icon: Circle },
];

export const SELECTION_TOOLS: SelectionTool[] = [
  { id: "lasso", label: "Lasso select", icon: Lasso, shortcut: "L" },
  { id: "paint", label: "Paint select", icon: Paintbrush, shortcut: "P" },
  { id: "polygon", label: "Polygon select", icon: Pentagon },
  { id: "magic", label: "Magic select", icon: WandSparkles },
];

export const DISPLAY_MODES: DisplayMode[] = [
  { id: "solid", label: "Solid", icon: Box },
  { id: "wireframe", label: "Wireframe", icon: Grid3x3 },
  { id: "mesh", label: "Mesh", icon: Grid2x2 },
  { id: "edges", label: "Edges", icon: Shapes },
  { id: "shaded", label: "Shaded", icon: Contrast },
  { id: "xray", label: "X-ray", icon: FlipHorizontal },
];

export const OBJECT_SORT_OPTIONS = [
  { value: "newest", label: "Newest" },
  { value: "oldest", label: "Oldest" },
  { value: "name", label: "Name" },
] as const;

/** View cube angles for each named camera view. */
export const CAMERA_VIEWS: Record<CameraView, CubeRotation> = {
  home: { x: -28, y: -38 },
  front: { x: 0, y: 0 },
  right: { x: 0, y: -90 },
  back: { x: 0, y: 180 },
  left: { x: 0, y: 90 },
  top: { x: -90, y: 0 },
  bottom: { x: 90, y: 0 },
};

export const EDITOR_LAYOUT = {
  topBarHeight: 52,
  ribbonHeight: 76,
  panelWidth: 300,
} as const;

/** Shapes in the ribbon's 3D Shapes menu: the everyday ones first, then the rest. */
export const SHAPE_OPTIONS: ShapeOption[] = [
  { id: "cube", label: "Cube", key: "C", group: "basic" },
  { id: "sphere", label: "Sphere", key: "S", group: "basic" },
  { id: "cylinder", label: "Cylinder", key: "Y", group: "basic" },
  { id: "cone", label: "Cone", key: "N", group: "basic" },
  { id: "plane", label: "Plane", key: "A", group: "basic" },
  { id: "torus", label: "Torus", key: "T", group: "basic" },
  { id: "capsule", label: "Capsule", key: "E", group: "more" },
  { id: "icosahedron", label: "Icosahedron", key: "I", group: "more" },
  { id: "octahedron", label: "Octahedron", key: "O", group: "more" },
  { id: "torus-knot", label: "Torus Knot", key: "K", group: "more" },
  { id: "star", label: "Star", key: "R", group: "more" },
  { id: "l-shape", label: "L-Shape", key: "L", group: "more" },
];

/** Parametric generators in the ribbon's Generators menu. */
export const GENERATOR_OPTIONS: GeneratorOption[] = [
  {
    id: "shape",
    label: "Shape",
    key: "S",
  },
  {
    id: "superelliptic-tube",
    label: "Superelliptic tube",
    key: "U",
  },
  {
    id: "screw-nut",
    label: "Screw & nut",
    key: "C",
  },
  {
    id: "spiral",
    label: "Spiral",
    key: "P",
  },
  {
    id: "gear",
    label: "Gear",
    key: "R",
  },
  {
    id: "text",
    label: "Text",
    key: "T",
  },
];
