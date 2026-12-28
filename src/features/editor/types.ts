import type { LucideIcon } from "lucide-react";

/** A menu in the editor's top bar (File, Edit, ...). Items arrive in Step 10. */
export interface TopMenu {
  id: string;
  label: string;
}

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

export type DisplayModeId = "solid" | "wireframe" | "mesh" | "edges" | "shaded" | "xray";

export interface DisplayMode {
  id: DisplayModeId;
  label: string;
  icon: LucideIcon;
}

export type CameraView = "front" | "back" | "left" | "right" | "top" | "bottom" | "home";

/** View cube rotation in degrees. */
export interface CubeRotation {
  x: number;
  y: number;
}

export type SaveStatus = "saved" | "saving" | "unsaved";
