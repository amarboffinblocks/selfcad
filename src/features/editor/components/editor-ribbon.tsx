"use client";

import { Fragment } from "react";

import { EDITOR_LAYOUT, RIBBON_GROUPS, TOGGLE_TOOLS } from "../constants";
import { useEditorStore } from "../store/use-editor-store";
import { FindTool } from "./find-tool";
import { GeneratorsMenu } from "./generators-menu";
import { RibbonButton } from "./ribbon-button";
import { ShapesMenu } from "./shapes-menu";

/** Modeling tools ribbon. Scrolls sideways on narrow screens; tool search stays pinned right. */
export function EditorRibbon() {
  const activeTool = useEditorStore((state) => state.activeTool);
  const toggleTool = useEditorStore((state) => state.toggleTool);

  return (
    <div
      className="flex shrink-0 items-center gap-3 border-b border-border bg-card px-3"
      style={{ height: EDITOR_LAYOUT.ribbonHeight }}
    >
      <div
        role="toolbar"
        aria-label="Modeling tools"
        className="flex min-w-0 flex-1 [scrollbar-width:none] items-center overflow-x-auto"
      >
        {RIBBON_GROUPS.map((group, index) => (
          <Fragment key={group[0].id}>
            {index > 0 && (
              <span
                aria-hidden="true"
                className="mx-1 h-10 w-px shrink-0 bg-border"
              />
            )}
            {group.map((tool) =>
              tool.id === "3d-shapes" ? (
                <ShapesMenu
                  key={tool.id}
                  trigger={<RibbonButton tool={tool} />}
                />
              ) : tool.id === "generators" ? (
                <GeneratorsMenu
                  key={tool.id}
                  trigger={<RibbonButton tool={tool} />}
                />
              ) : (
                <RibbonButton
                  key={tool.id}
                  tool={tool}
                  active={activeTool === tool.id}
                  onClick={
                    TOGGLE_TOOLS.has(tool.id)
                      ? () => toggleTool(tool.id)
                      : undefined
                  }
                />
              ),
            )}
          </Fragment>
        ))}
      </div>
      <div className="hidden md:block">
        <FindTool />
      </div>
    </div>
  );
}
