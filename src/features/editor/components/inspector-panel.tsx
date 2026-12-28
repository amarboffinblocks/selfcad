"use client";

import { EDITOR_LAYOUT } from "../constants";
import { useEditorStore } from "../store/use-editor-store";
import { ObjectsSection } from "./objects-section";
import { SelectionSection } from "./selection-section";

/** Right-hand panel: selection options on top, the object list below. Can be hidden. */
export function InspectorPanel() {
  const isPanelOpen = useEditorStore((state) => state.isPanelOpen);
  if (!isPanelOpen) return null;

  return (
    <aside
      aria-label="Selection and objects"
      className="hidden shrink-0 flex-col overflow-y-auto border-l border-border bg-card md:flex"
      style={{ width: EDITOR_LAYOUT.panelWidth }}
    >
      <SelectionSection />
      <ObjectsSection />
    </aside>
  );
}
