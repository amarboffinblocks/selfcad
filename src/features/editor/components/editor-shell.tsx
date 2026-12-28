"use client";

import { EditorRibbon } from "./editor-ribbon";
import { EditorTopBar } from "./editor-top-bar";
import { EditorViewport } from "./editor-viewport";
import { InspectorPanel } from "./inspector-panel";

/** Full-screen editor layout: top bar, ribbon, viewport + panel. */
export function EditorShell({ projectId }: { projectId: string }) {
  return (
    <div className="flex h-dvh flex-col overflow-hidden bg-card">
      <EditorTopBar projectId={projectId} />
      <EditorRibbon />
      <div className="flex min-h-0 flex-1">
        <EditorViewport />
        <InspectorPanel />
      </div>
    </div>
  );
}
