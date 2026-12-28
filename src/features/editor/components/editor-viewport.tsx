"use client";

import { PanelRightOpenIcon } from "lucide-react";

import { IconButton } from "@/components/common/icon-button";

import { useEditorStore } from "../store/use-editor-store";
import { AxesGizmo } from "./axes-gizmo";
import { CreditsCard } from "./credits-card";
import { ViewCube } from "./view-cube";
import { ViewportGrid } from "./viewport-grid";

/** The 3D workspace area: grid, view cube, axes and credits. */
export function EditorViewport() {
  const isPanelOpen = useEditorStore((state) => state.isPanelOpen);
  const setPanelOpen = useEditorStore((state) => state.setPanelOpen);

  return (
    <main
      aria-label="3D workspace"
      className="relative min-w-0 flex-1 overflow-hidden bg-[radial-gradient(ellipse_70%_60%_at_50%_45%,var(--viewport-center)_0%,var(--viewport-edge)_100%)]"
    >
      <ViewportGrid />
      <ViewCube />
      <AxesGizmo />
      <CreditsCard />

      {!isPanelOpen && (
        <IconButton
          label="Show panel"
          icon={<PanelRightOpenIcon />}
          variant="secondary"
          tooltipSide="left"
          onClick={() => setPanelOpen(true)}
          className="absolute top-3 right-3 size-9 rounded-[8px] shadow-xs"
        />
      )}
    </main>
  );
}
